import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { buildT90SModel } from './geometryModel';
import { METADATA_BY_ID } from './registryData';
import type {
  AssemblyMetadata,
  AssemblyRecord,
  CalloutScreenPin,
  CameraPresetId,
  Language,
} from './types';

export interface EngineCallbacks {
  onSelect: (assemblyId: string | null) => void;
  onHover: (assemblyId: string | null) => void;
  onCalloutsUpdate: (pins: CalloutScreenPin[]) => void;
  onContextLost: (lost: boolean) => void;
}

const CAMERA_PRESETS: Record<CameraPresetId, { pos: [number, number, number]; target: [number, number, number] }> = {
  threeQuarter: { pos: [5.4, 2.9, 6.2], target: [0, 1.15, 0.35] },
  front: { pos: [0, 1.8, 8.2], target: [0, 1.15, 0.5] },
  rear: { pos: [0, 2.1, -7.8], target: [0, 1.15, -0.5] },
  left: { pos: [7.6, 1.75, 0.2], target: [0, 1.05, 0.2] },
  right: { pos: [-7.6, 1.75, 0.2], target: [0, 1.05, 0.2] },
  top: { pos: [0.01, 9.2, 0.2], target: [0, 1.0, 0.2] },
  bottom: { pos: [2.8, -3.4, 2.2], target: [0, 0.6, 0.0] },
  interior: { pos: [2.5, 2.4, 2.4], target: [0, 0.95, 0.1] },
};

// Reusable math objects (zero GC in loop)
const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _box = new THREE.Box3();
const _size = new THREE.Vector3();
const _center = new THREE.Vector3();

export class T90SEngine {
  private container: HTMLElement;
  private callbacks: EngineCallbacks;
  private isSoftwareGl: boolean;
  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private controls!: OrbitControls;
  private resizeObserver!: ResizeObserver;

  private rootGroup!: THREE.Group;
  private records = new Map<string, AssemblyRecord>();
  private cutawayPlane = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0.08);
  private cutawayHelper!: THREE.LineSegments;
  private relationGroup!: THREE.Group;

  // Interactive & Visualization state
  private globalExplodeTarget = 0;
  private subsystemExplodeId: string | null = null;
  private subsystemExplodeTarget = 0;
  private selectedId: string | null = null;
  private hoveredId: string | null = null;
  private isolatedId: string | null = null;
  private xrayExterior = false;
  private xrayIds = new Set<string>();
  private cutawayActive = false;
  private relationshipMode = false;
  private calloutsEnabled = true;
  private language: Language = 'en';

  // Camera smooth transition state
  private camAnimating = false;
  private camTargetPos = new THREE.Vector3(5.4, 2.9, 6.2);
  private camTargetLook = new THREE.Vector3(0, 1.15, 0.35);

  // Raycasting
  private raycaster = new THREE.Raycaster();
  private pointer = new THREE.Vector2();
  private pointerDownPos = { x: 0, y: 0 };
  private lastHoverRaycast = 0;

  // Render loop scheduling
  private lastTickTime = performance.now();
  private frameId = 0;
  private renderBusy = false;
  private renderDirty = false;
  private disposed = false;

  constructor(container: HTMLElement, callbacks: EngineCallbacks) {
    this.container = container;
    this.callbacks = callbacks;
    this.isSoftwareGl = this.detectSoftwareWebGL();
    this.initScene();
    this.bindEvents();
    this.requestRender();
  }

  private detectSoftwareWebGL(): boolean {
    try {
      const probe = document.createElement('canvas');
      const gl = probe.getContext('webgl2') || probe.getContext('webgl');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    } catch {
      return true;
    }
  }

  private initScene(): void {
    const width = Math.max(1, this.container.clientWidth);
    const height = Math.max(1, this.container.clientHeight);

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: true,
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.setPixelRatio(this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(width, height);
    this.renderer.shadowMap.enabled = !this.isSoftwareGl;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.localClippingEnabled = true;

    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    this.container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xf4f3ef);
    this.scene.fog = new THREE.FogExp2(0xf4f3ef, 0.016);

    // Studio environment reflection via RoomEnvironment
    const pmremGenerator = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    this.camera = new THREE.PerspectiveCamera(40, width / height, 0.15, 120);
    this.camera.position.set(5.4, 2.9, 6.2);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = !this.isSoftwareGl;
    this.controls.dampingFactor = 0.07;
    this.controls.minDistance = 2.0;
    this.controls.maxDistance = 22.0;
    this.controls.maxPolarAngle = Math.PI * 0.495;
    this.controls.target.set(0, 1.15, 0.35);
    this.controls.update();

    this.raycaster.layers.set(1);

    // 3-Point Laboratory Studio Lighting
    const hemi = new THREE.HemisphereLight(0xf6f8fc, 0x8b867d, 0.85);
    this.scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff7eb, 2.1);
    keyLight.position.set(8, 12, 9);
    keyLight.castShadow = !this.isSoftwareGl;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 35;
    const d = 6.5;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xdce8f7, 0.85);
    rimLight.position.set(-7, 6, -8);
    this.scene.add(rimLight);

    // CAD Laboratory floor plane, hairline grid, and radial contact shadow
    this.buildStudioFloor();

    // Build Procedural T-90S Model
    const maxAniso = this.renderer.capabilities.getMaxAnisotropy();
    const built = buildT90SModel([this.cutawayPlane], maxAniso);
    this.rootGroup = built.rootGroup;
    this.records = built.records;
    this.scene.add(this.rootGroup);
    this.refreshVisibility();
    this.refreshMaterials();

    // Cutaway section frame outline
    const frameGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(0.01, 2.7, 9.6));
    this.cutawayHelper = new THREE.LineSegments(
      frameGeo,
      new THREE.LineBasicMaterial({ color: 0xff4d1c, transparent: true, opacity: 0.75 })
    );
    this.cutawayHelper.position.set(0.08, 1.35, 0.6);
    this.cutawayHelper.visible = false;
    this.scene.add(this.cutawayHelper);

    // Relationship lines group
    this.relationGroup = new THREE.Group();
    this.scene.add(this.relationGroup);

    if (!this.isSoftwareGl) {
      this.renderer.compile(this.scene, this.camera);
    }
  }

  private buildStudioFloor(): void {
    // Shadow-receiving matte laboratory floor
    const floorGeo = new THREE.PlaneGeometry(60, 60);
    floorGeo.rotateX(-Math.PI / 2);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0xf4f3ef,
      roughness: 0.95,
      metalness: 0.0,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.position.y = -0.004;
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Technical millimeter/meter grid
    const grid = new THREE.GridHelper(24, 24, 0xbab6aa, 0xdcd9cf);
    grid.position.y = 0.001;
    (grid.material as THREE.Material).polygonOffset = true;
    (grid.material as THREE.Material).polygonOffsetFactor = -1;
    (grid.material as THREE.Material).polygonOffsetUnits = -1;
    this.scene.add(grid);

    // Radial contact shadow under tank tracks
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const ctx = shadowCanvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(128, 128, 22, 128, 128, 126);
      grad.addColorStop(0, 'rgba(20, 22, 24, 0.42)');
      grad.addColorStop(0.6, 'rgba(20, 22, 24, 0.16)');
      grad.addColorStop(1, 'rgba(20, 22, 24, 0.0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 256, 256);
    }
    const tex = new THREE.CanvasTexture(shadowCanvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    const contactPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, 8.8).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })
    );
    contactPlane.position.set(0, 0.003, 0.05);
    this.scene.add(contactPlane);
  }

  private bindEvents(): void {
    const canvas = this.renderer.domElement;

    this.controls.addEventListener('change', () => {
      this.requestRender();
    });
    this.controls.addEventListener('start', () => {
      this.camAnimating = false;
    });

    canvas.addEventListener('pointerdown', this.onPointerDown);
    canvas.addEventListener('pointerup', this.onPointerUp);
    canvas.addEventListener('pointermove', this.onPointerMove);
    canvas.addEventListener('webglcontextlost', this.onContextLost);
    canvas.addEventListener('webglcontextrestored', this.onContextRestored);

    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(this.container);
  }

  private onContextLost = (e: Event): void => {
    e.preventDefault();
    this.callbacks.onContextLost(true);
  };

  private onContextRestored = (): void => {
    this.callbacks.onContextLost(false);
    this.requestRender();
  };

  public resizeAndRender(): void {
    this.handleResize();
  }

  private handleResize(): void {
    if (this.disposed) return;
    const rawW = this.container.clientWidth;
    const rawH = this.container.clientHeight;
    if (rawW < 2 || rawH < 2) return;
    this.camera.aspect = rawW / rawH;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(rawW, rawH);
    this.requestRender();
  }

  private updatePointer(e: PointerEvent): void {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }

  private pickAssemblyAtPointer(): string | null {
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const visibleTargets: THREE.Object3D[] = [];
    for (const rec of this.records.values()) {
      if (!this.isRecordEffectivelyVisible(rec)) continue;
      for (const m of rec.meshes) {
        visibleTargets.push(m);
      }
    }
    const hits = this.raycaster.intersectObjects(visibleTargets, false);
    for (const hit of hits) {
      let obj: THREE.Object3D | null = hit.object;
      while (obj) {
        if (obj.userData.assemblyId) {
          return obj.userData.assemblyId as string;
        }
        obj = obj.parent;
      }
    }
    return null;
  }

  private onPointerDown = (e: PointerEvent): void => {
    this.pointerDownPos = { x: e.clientX, y: e.clientY };
  };

  private onPointerUp = (e: PointerEvent): void => {
    const dx = e.clientX - this.pointerDownPos.x;
    const dy = e.clientY - this.pointerDownPos.y;
    if (Math.hypot(dx, dy) > 5) return; // Ignore orbit/pan drags
    if (e.button !== 0) return;

    this.updatePointer(e);
    const hitId = this.pickAssemblyAtPointer();
    this.callbacks.onSelect(hitId);
  };

  private onPointerMove = (e: PointerEvent): void => {
    const now = performance.now();
    if (now - this.lastHoverRaycast < 50) return;
    this.lastHoverRaycast = now;

    this.updatePointer(e);
    const hitId = this.pickAssemblyAtPointer();
    if (hitId !== this.hoveredId) {
      this.hoveredId = hitId;
      this.renderer.domElement.style.cursor = hitId ? 'pointer' : 'grab';
      this.callbacks.onHover(hitId);
      this.refreshMaterials();
      this.requestRender();
    }
  };

  // =========================================================================
  // PUBLIC STATE MUTATORS
  // =========================================================================

  public setLanguage(lang: Language): void {
    this.language = lang;
    this.requestRender();
  }

  public setCalloutsEnabled(enabled: boolean): void {
    this.calloutsEnabled = enabled;
    this.requestRender();
  }

  public setSelected(id: string | null, autoFocus = false): void {
    this.selectedId = id;
    if (this.subsystemExplodeId && this.subsystemExplodeId !== id) {
      this.subsystemExplodeId = id;
    }
    this.refreshMaterials();
    this.rebuildRelationshipLines();
    if (id && autoFocus) {
      this.focusAssembly(id);
    }
    this.requestRender();
  }

  public setGlobalExplode(value: number): void {
    this.globalExplodeTarget = THREE.MathUtils.clamp(value, 0, 1);
    this.requestRender();
  }

  public setSubsystemExplode(id: string | null, value: number): void {
    this.subsystemExplodeId = id;
    this.subsystemExplodeTarget = THREE.MathUtils.clamp(value, 0, 1);
    this.requestRender();
  }

  public resetExplosion(): void {
    this.globalExplodeTarget = 0;
    this.subsystemExplodeTarget = 0;
    this.subsystemExplodeId = null;
    for (const rec of this.records.values()) {
      rec.currentExplode = 0;
      rec.group.position.copy(rec.originPos);
      rec.group.quaternion.copy(rec.originQuat);
      rec.group.scale.copy(rec.originScale);
    }
    this.rebuildRelationshipLines();
    this.requestRender();
  }

  public setXrayExterior(enabled: boolean): void {
    this.xrayExterior = enabled;
    this.refreshMaterials();
    this.requestRender();
  }

  public toggleAssemblyXray(id: string): boolean {
    if (this.xrayIds.has(id)) {
      this.xrayIds.delete(id);
    } else {
      this.xrayIds.add(id);
    }
    this.refreshMaterials();
    this.requestRender();
    return this.xrayIds.has(id);
  }

  public clearAllXray(): void {
    this.xrayExterior = false;
    this.xrayIds.clear();
    this.refreshMaterials();
    this.requestRender();
  }

  public setCutaway(enabled: boolean, offset = 0.08): void {
    this.cutawayActive = enabled;
    this.cutawayPlane.constant = offset;
    this.cutawayHelper.position.x = offset;
    this.cutawayHelper.visible = enabled;
    this.refreshVisibility();
    this.refreshMaterials();
    this.requestRender();
  }

  public setIsolated(id: string | null): void {
    this.isolatedId = id;
    this.refreshVisibility();
    this.rebuildRelationshipLines();
    this.requestRender();
  }

  public setRelationshipMode(enabled: boolean): void {
    this.relationshipMode = enabled;
    this.refreshMaterials();
    this.rebuildRelationshipLines();
    this.requestRender();
  }

  public setCameraPreset(preset: CameraPresetId): void {
    const cfg = CAMERA_PRESETS[preset];
    this.controls.maxPolarAngle = preset === 'bottom' ? Math.PI * 0.96 : Math.PI * 0.495;
    this.camTargetPos.set(...cfg.pos);
    this.camTargetLook.set(...cfg.target);
    this.camAnimating = true;
    this.requestRender();
  }

  public setCameraView(pos: [number, number, number], target: [number, number, number]): void {
    this.controls.maxPolarAngle = Math.PI * 0.495;
    this.camTargetPos.set(...pos);
    this.camTargetLook.set(...target);
    this.camAnimating = true;
    this.requestRender();
  }

  public focusAssembly(id: string): void {
    const rec = this.records.get(id);
    if (!rec) return;
    rec.group.updateWorldMatrix(true, true);
    _box.setFromObject(rec.group);
    if (_box.isEmpty()) return;

    _box.getCenter(_center);
    _box.getSize(_size);
    const maxDim = Math.max(_size.x, _size.y, _size.z, 0.8);
    const dist = Math.min(12.5, Math.max(2.3, maxDim * 2.15));

    // Keep current viewing direction while smoothly framing the assembly
    _v1.subVectors(this.camera.position, this.controls.target);
    if (_v1.lengthSq() < 0.001) {
      _v1.set(1, 0.5, 1);
    }
    _v1.normalize();
    this.camTargetLook.copy(_center);
    this.camTargetPos.copy(_center).addScaledVector(_v1, dist);
    if (this.camTargetPos.y < 0.45) {
      this.camTargetPos.y = Math.max(0.45, _center.y + 0.6);
    }
    this.controls.maxPolarAngle = Math.PI * 0.495;
    this.camAnimating = true;
    this.requestRender();
  }

  public resetAll(): void {
    this.selectedId = null;
    this.hoveredId = null;
    this.isolatedId = null;
    this.xrayExterior = false;
    this.xrayIds.clear();
    this.cutawayActive = false;
    this.cutawayHelper.visible = false;
    this.relationshipMode = false;
    this.resetExplosion();
    this.refreshVisibility();
    this.refreshMaterials();
    this.rebuildRelationshipLines();
    this.setCameraPreset('threeQuarter');
  }

  // =========================================================================
  // INTERNAL HIERARCHY, VISIBILITY, MATERIAL & RELATIONSHIP SYNCHRONIZATION
  // =========================================================================

  private isAncestorOf(ancestorId: string, nodeId: string): boolean {
    let curr: string | null = nodeId;
    while (curr) {
      const m: AssemblyMetadata | undefined = METADATA_BY_ID[curr];
      if (!m) break;
      if (m.parentId === ancestorId) return true;
      curr = m.parentId;
    }
    return false;
  }

  private isRecordEffectivelyVisible(rec: AssemblyRecord): boolean {
    if (this.cutawayActive && rec.hideInCutaway) return false;
    if (!this.isolatedId) return true;
    if (rec.id === this.isolatedId) return true;
    if (this.isAncestorOf(this.isolatedId, rec.id)) return true;
    return false;
  }

  private refreshVisibility(): void {
    // First compute which groups need to stay enabled as containers for visible descendants
    const neededAsContainer = new Set<string>();
    for (const rec of this.records.values()) {
      if (this.isRecordEffectivelyVisible(rec)) {
        let p = rec.parentId;
        while (p) {
          neededAsContainer.add(p);
          p = METADATA_BY_ID[p]?.parentId ?? null;
        }
      }
    }

    for (const rec of this.records.values()) {
      const showSelf = this.isRecordEffectivelyVisible(rec);
      const showContainer = neededAsContainer.has(rec.id);
      rec.group.visible = showSelf || showContainer;
      for (const m of rec.meshes) {
        m.visible = showSelf;
      }
    }
  }

  private refreshMaterials(): void {
    const relatedSet = new Set<string>();
    if (this.relationshipMode && this.selectedId) {
      const selMeta = METADATA_BY_ID[this.selectedId];
      if (selMeta) {
        if (selMeta.parentId) relatedSet.add(selMeta.parentId);
        for (const r of selMeta.relations) {
          relatedSet.add(r.targetId);
        }
      }
    }

    for (const rec of this.records.values()) {
      const isSelected =
        this.selectedId === rec.id ||
        (this.selectedId !== null && this.isAncestorOf(this.selectedId, rec.id));
      const isHovered = this.hoveredId === rec.id && !isSelected;
      const isRelated = relatedSet.has(rec.id) && !isSelected;

      // X-ray applies if individual toggle OR global exterior xray (except if selected in xray mode)
      const isXray =
        this.xrayIds.has(rec.id) ||
        (this.xrayExterior && Boolean(rec.isExteriorShell) && !isSelected);

      const seenMats = new Set<THREE.Material>();
      for (const obj of rec.meshes) {
        const mesh = obj as THREE.Mesh;
        const mat = mesh.material as THREE.MeshStandardMaterial;
        if (!mat || seenMats.has(mat)) continue;
        seenMats.add(mat);

        // Cutaway clipping plane applies only when cutawayActive and exterior shell
        if (rec.isExteriorShell) {
          mat.clippingPlanes = this.cutawayActive ? [this.cutawayPlane] : [];
        }

        // Transparency & Depth
        if (isXray) {
          mat.transparent = true;
          mat.opacity = 0.16;
          mat.depthWrite = false;
          mesh.renderOrder = 2;
        } else {
          mat.transparent = false;
          mat.opacity = 1.0;
          mat.depthWrite = true;
          mesh.renderOrder = 0;
        }

        // Emissive Highlighting
        if (mat.emissive) {
          if (isSelected) {
            mat.emissive.setHex(0xff4d1c);
            mat.emissiveIntensity = 0.42;
          } else if (isRelated) {
            mat.emissive.setHex(0x0284c7);
            mat.emissiveIntensity = 0.34;
          } else if (isHovered) {
            mat.emissive.setHex(0xff8a65);
            mat.emissiveIntensity = 0.22;
          } else {
            mat.emissive.setHex(0x000000);
            mat.emissiveIntensity = 0.0;
          }
        }
        mat.needsUpdate = true;
      }
    }
  }

  private getAssemblyWorldCenter(id: string, out: THREE.Vector3): boolean {
    const rec = this.records.get(id);
    if (!rec) return false;
    rec.group.updateWorldMatrix(true, true);
    const off = rec.calloutOffset;
    out.set(off[0], off[1], off[2]);
    // Add displacement from current group transforms along parent chain
    let curr: AssemblyRecord | undefined = rec;
    while (curr) {
      out.add(curr.group.position);
      curr = curr.parentId ? this.records.get(curr.parentId) : undefined;
    }
    return true;
  }

  private rebuildRelationshipLines(): void {
    // Dispose old lines cleanly
    while (this.relationGroup.children.length > 0) {
      const child = this.relationGroup.children[0] as THREE.Object3D & {
        geometry?: THREE.BufferGeometry;
        material?: THREE.Material;
      };
      this.relationGroup.remove(child);
      child.geometry?.dispose();
      child.material?.dispose();
    }

    if (!this.relationshipMode || !this.selectedId) return;
    const selMeta = METADATA_BY_ID[this.selectedId];
    if (!selMeta) return;

    const targets = new Set<string>();
    if (selMeta.parentId) targets.add(selMeta.parentId);
    for (const r of selMeta.relations) targets.add(r.targetId);
    for (const rec of this.records.values()) {
      if (rec.parentId === this.selectedId) targets.add(rec.id);
    }

    if (!this.getAssemblyWorldCenter(this.selectedId, _v1)) return;

    const lineMat = new THREE.LineBasicMaterial({ color: 0x0284c7, depthTest: false });
    const nodeMat = new THREE.MeshBasicMaterial({ color: 0xff4d1c, depthTest: false });
    const targetNodeMat = new THREE.MeshBasicMaterial({ color: 0x0284c7, depthTest: false });

    const originPin = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 12), nodeMat);
    originPin.position.copy(_v1);
    originPin.renderOrder = 20;
    this.relationGroup.add(originPin);

    for (const tid of targets) {
      const targetRec = this.records.get(tid);
      if (!targetRec || !this.isRecordEffectivelyVisible(targetRec)) continue;
      if (!this.getAssemblyWorldCenter(tid, _v2)) continue;

      const mid = new THREE.Vector3().addVectors(_v1, _v2).multiplyScalar(0.5);
      mid.y += 0.45;
      const curve = new THREE.QuadraticBezierCurve3(_v1.clone(), mid, _v2.clone());
      const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(20));
      const line = new THREE.Line(geo, lineMat);
      line.renderOrder = 19;
      this.relationGroup.add(line);

      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12), targetNodeMat);
      dot.position.copy(_v2);
      dot.renderOrder = 20;
      this.relationGroup.add(dot);
    }
  }

  private updateCallouts(): void {
    if (!this.calloutsEnabled) {
      this.callbacks.onCalloutsUpdate([]);
      return;
    }

    const width = this.container.clientWidth;
    const height = this.container.clientHeight;
    if (width <= 0 || height <= 0) return;

    const showIds = new Set<string>();
    if (this.selectedId) {
      showIds.add(this.selectedId);
      const selMeta = METADATA_BY_ID[this.selectedId];
      if (selMeta) {
        if (selMeta.parentId) showIds.add(selMeta.parentId);
        for (const r of selMeta.relations) showIds.add(r.targetId);
        if (this.relationshipMode) {
          for (const rec of this.records.values()) {
            if (rec.parentId === this.selectedId) showIds.add(rec.id);
          }
        }
      }
    } else {
      // Top-level iconic anchors when nothing is selected
      showIds.add('hull-glacis');
      showIds.add('turret');
      showIds.add('main-gun');
      showIds.add('observation-equipment');
      showIds.add('engine');
      showIds.add('running-gear-left');
    }

    const pins: CalloutScreenPin[] = [];
    for (const id of showIds) {
      const rec = this.records.get(id);
      if (!rec || !this.isRecordEffectivelyVisible(rec)) continue;
      if (!this.getAssemblyWorldCenter(id, _v1)) continue;

      _v2.copy(_v1).project(this.camera);
      if (_v2.z < -1 || _v2.z > 1) continue;

      const anchorX = ((_v2.x + 1) / 2) * width;
      const anchorY = ((-_v2.y + 1) / 2) * height;
      if (anchorX < 10 || anchorX > width - 10 || anchorY < 10 || anchorY > height - 10) continue;

      // Offset callout label cleanly radially outward from screen center
      const dx = anchorX >= width * 0.5 ? 28 : -28;
      const dy = anchorY >= height * 0.5 ? 20 : -24;
      const isSelected = id === this.selectedId;
      const isRelated = Boolean(this.selectedId && !isSelected);

      pins.push({
        id,
        label: this.language === 'ar' ? rec.nameAr : rec.nameEn,
        anchorX,
        anchorY,
        x: THREE.MathUtils.clamp(anchorX + dx, 84, width - 84),
        y: THREE.MathUtils.clamp(anchorY + dy, 86, height - 86),
        visible: true,
        selected: isSelected,
        related: isRelated,
      });
    }

    this.callbacks.onCalloutsUpdate(pins);
  }

  // =========================================================================
  // RENDER LOOP & SOFTWARE WEBGL PACING
  // =========================================================================

  private afterDraw(cb: () => void): void {
    const gl = this.renderer.getContext() as WebGL2RenderingContext;
    if (!gl || !gl.fenceSync) {
      this.frameId = window.setTimeout(cb, 80);
      return;
    }
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (this.disposed) {
        if (sync) gl.deleteSync(sync);
        return;
      }
      const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (state === gl.UNSIGNALED) {
        this.frameId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        this.frameId = window.setTimeout(cb, 80);
      }
    };
    this.frameId = window.setTimeout(poll, 5);
  }

  public requestRender(): void {
    if (this.disposed) return;
    if (this.container.clientWidth < 2 || this.container.clientHeight < 2) return;
    if (this.renderBusy) {
      this.renderDirty = true;
      return;
    }
    this.renderBusy = true;
    this.frameId = requestAnimationFrame(() => {
      if (this.disposed) return;
      this.renderDirty = false;
      const now = performance.now();
      const delta = Math.min((now - this.lastTickTime) / 1000, 0.08);
      this.lastTickTime = now;
      const needsAnotherFrame = this.stepSimulation(delta);

      this.renderer.render(this.scene, this.camera);
      this.updateCallouts();

      const done = () => {
        this.renderBusy = false;
        if ((this.renderDirty || needsAnotherFrame) && !this.disposed) {
          this.requestRender();
        }
      };

      if (this.isSoftwareGl) {
        this.afterDraw(done);
      } else {
        done();
      }
    });
  }

  private stepSimulation(delta: number): boolean {
    let activeMotion = false;
    const dampSpeed = this.isSoftwareGl ? 14 : 8.5;

    // 1. Exploded view smooth damping (non-cumulative, derived from originPos + explodeVec)
    let explodedMoved = false;
    for (const rec of this.records.values()) {
      const subTarget =
        this.subsystemExplodeId === rec.id ? this.subsystemExplodeTarget : 0;
      const targetFactor = Math.min(1.35, this.globalExplodeTarget + subTarget);
      const diff = Math.abs(rec.currentExplode - targetFactor);
      if (diff > 0.0005) {
        rec.currentExplode = THREE.MathUtils.damp(
          rec.currentExplode,
          targetFactor,
          dampSpeed,
          delta
        );
        activeMotion = true;
        explodedMoved = true;
      } else if (rec.currentExplode !== targetFactor) {
        rec.currentExplode = targetFactor;
        explodedMoved = true;
      }
      rec.group.position.set(
        rec.originPos.x + rec.explodeVec[0] * rec.currentExplode,
        rec.originPos.y + rec.explodeVec[1] * rec.currentExplode,
        rec.originPos.z + rec.explodeVec[2] * rec.currentExplode
      );
    }

    if (explodedMoved && this.relationshipMode) {
      this.rebuildRelationshipLines();
    }

    // 2. Smooth camera preset / focus transitions
    if (this.camAnimating) {
      const posDist = this.camera.position.distanceTo(this.camTargetPos);
      const lookDist = this.controls.target.distanceTo(this.camTargetLook);
      if (posDist > 0.015 || lookDist > 0.015) {
        this.camera.position.x = THREE.MathUtils.damp(this.camera.position.x, this.camTargetPos.x, 7.5, delta);
        this.camera.position.y = THREE.MathUtils.damp(this.camera.position.y, this.camTargetPos.y, 7.5, delta);
        this.camera.position.z = THREE.MathUtils.damp(this.camera.position.z, this.camTargetPos.z, 7.5, delta);
        this.controls.target.x = THREE.MathUtils.damp(this.controls.target.x, this.camTargetLook.x, 7.5, delta);
        this.controls.target.y = THREE.MathUtils.damp(this.controls.target.y, this.camTargetLook.y, 7.5, delta);
        this.controls.target.z = THREE.MathUtils.damp(this.controls.target.z, this.camTargetLook.z, 7.5, delta);
        activeMotion = true;
      } else {
        this.camera.position.copy(this.camTargetPos);
        this.controls.target.copy(this.camTargetLook);
        this.camAnimating = false;
      }
    }

    const controlsMoving = this.controls.update();
    return activeMotion || Boolean(controlsMoving);
  }

  public dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.frameId);
    clearTimeout(this.frameId);
    this.resizeObserver?.disconnect();
    const canvas = this.renderer?.domElement;
    if (canvas) {
      canvas.removeEventListener('pointerdown', this.onPointerDown);
      canvas.removeEventListener('pointerup', this.onPointerUp);
      canvas.removeEventListener('pointermove', this.onPointerMove);
      canvas.removeEventListener('webglcontextlost', this.onContextLost);
      canvas.removeEventListener('webglcontextrestored', this.onContextRestored);
    }
    this.controls?.dispose();
    this.scene?.traverse((obj) => {
      const m = obj as THREE.Mesh;
      if (m.geometry) m.geometry.dispose();
      if (m.material) {
        if (Array.isArray(m.material)) {
          m.material.forEach((mat) => mat.dispose());
        } else {
          m.material.dispose();
        }
      }
    });
    this.renderer?.dispose();
    if (canvas && canvas.parentElement === this.container) {
      this.container.removeChild(canvas);
    }
  }
}
