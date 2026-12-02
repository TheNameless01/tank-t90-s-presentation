import * as THREE from 'three';
import { METADATA_BY_ID } from './registryData';
import { createAssemblyPalette, type MaterialPalette } from './materials';
import type { AssemblyRecord } from './types';

function tagAssemblyMesh(obj: THREE.Object3D, assemblyId: string, meshes: THREE.Object3D[]): void {
  obj.userData.assemblyId = assemblyId;
  if ((obj as THREE.Mesh).isMesh) {
    obj.castShadow = true;
    obj.receiveShadow = true;
    obj.layers.enable(1); // Clickable raycast layer
    meshes.push(obj);
  }
}

function registerTreeMeshes(group: THREE.Group, assemblyId: string, meshes: THREE.Object3D[]): void {
  group.traverse((child) => {
    if (!child.userData.assemblyId) {
      tagAssemblyMesh(child, assemblyId, meshes);
    } else if ((child as THREE.Mesh).isMesh && child.userData.assemblyId === assemblyId) {
      tagAssemblyMesh(child, assemblyId, meshes);
    }
  });
}

function createExtrudedProfile(
  points: [number, number][],
  depth: number,
  bevel = 0.02
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) {
    shape.lineTo(points[i][0], points[i][1]);
  }
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    steps: 1,
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

/**
 * Generates closed coherent track path points & tangents wrapping around:
 * Front idler, 6 road wheels, rear sprocket, and 3 upper return rollers.
 */
function buildTrackLoopSamples(numLinks = 86): Array<{ z: number; y: number; angle: number }> {
  const pts: THREE.Vector2[] = [];

  // 1. Top span from front idler top to rear sprocket top (Z from +3.18 to -3.12)
  const topControl = [
    new THREE.Vector2(3.18, 0.99),
    new THREE.Vector2(1.70, 0.995),
    new THREE.Vector2(0.10, 0.995),
    new THREE.Vector2(-1.50, 0.995),
    new THREE.Vector2(-3.12, 0.95),
  ];
  for (let i = 0; i < topControl.length - 1; i++) {
    const a = topControl[i];
    const b = topControl[i + 1];
    const steps = 6;
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      pts.push(new THREE.Vector2(THREE.MathUtils.lerp(a.x, b.x, t), THREE.MathUtils.lerp(a.y, b.y, t)));
    }
  }

  // 2. Rear sprocket wrap (center (-3.12, 0.62), radius 0.33)
  const sprZ = -3.12;
  const sprY = 0.62;
  const sprR = 0.335;
  for (let i = 0; i <= 10; i++) {
    const theta = THREE.MathUtils.lerp(Math.PI / 2, (Math.PI * 5) / 4, i / 10);
    pts.push(new THREE.Vector2(sprZ + Math.cos(theta) * sprR, sprY + Math.sin(theta) * sprR));
  }

  // 3. Rear lower approach to wheel 6 (-2.22, 0.04)
  pts.push(new THREE.Vector2(-2.90, 0.34));
  pts.push(new THREE.Vector2(-2.60, 0.16));

  // 4. Ground contact span across 6 road wheels (-2.22 to +2.38, y = 0.032)
  const groundSteps = 16;
  for (let i = 0; i <= groundSteps; i++) {
    pts.push(new THREE.Vector2(THREE.MathUtils.lerp(-2.22, 2.38, i / groundSteps), 0.032));
  }

  // 5. Front lower rise from wheel 1 (+2.38, 0.032) to front idler (+3.18, 0.68, r=0.31)
  pts.push(new THREE.Vector2(2.74, 0.18));
  pts.push(new THREE.Vector2(3.04, 0.38));
  const idlZ = 3.18;
  const idlY = 0.68;
  const idlR = 0.315;
  for (let i = 0; i <= 10; i++) {
    const theta = THREE.MathUtils.lerp(-Math.PI / 4, Math.PI / 2, i / 10);
    pts.push(new THREE.Vector2(idlZ + Math.cos(theta) * idlR, idlY + Math.sin(theta) * idlR));
  }

  // Compute cumulative arc length
  const cumLen: number[] = [0];
  let totalLen = 0;
  for (let i = 1; i <= pts.length; i++) {
    const p0 = pts[i - 1];
    const p1 = pts[i % pts.length];
    totalLen += p0.distanceTo(p1);
    cumLen.push(totalLen);
  }

  const samples: Array<{ z: number; y: number; angle: number }> = [];
  for (let k = 0; k < numLinks; k++) {
    const targetDist = (k / numLinks) * totalLen;
    let segIdx = 0;
    while (segIdx < cumLen.length - 2 && cumLen[segIdx + 1] < targetDist) {
      segIdx++;
    }
    const segStart = cumLen[segIdx];
    const segEnd = cumLen[segIdx + 1];
    const localT = segEnd > segStart ? (targetDist - segStart) / (segEnd - segStart) : 0;
    const p0 = pts[segIdx];
    const p1 = pts[(segIdx + 1) % pts.length];
    const z = THREE.MathUtils.lerp(p0.x, p1.x, localT);
    const y = THREE.MathUtils.lerp(p0.y, p1.y, localT);
    const angle = Math.atan2(p1.y - p0.y, p1.x - p0.x);
    samples.push({ z, y, angle });
  }
  return samples;
}

function buildRunningGearSide(
  side: 'left' | 'right',
  wheelMat: MaterialPalette,
  trackMat: MaterialPalette,
  wheelGroup: THREE.Group,
  trackGroup: THREE.Group
): void {
  const xCenter = side === 'left' ? 1.41 : -1.41;
  const sign = side === 'left' ? 1 : -1;

  // 6 Dual road wheels
  const wheelZs = [2.38, 1.46, 0.54, -0.38, -1.30, -2.22];
  const tireGeo = new THREE.CylinderGeometry(0.335, 0.335, 0.14, 24);
  tireGeo.rotateZ(Math.PI / 2);
  const rimGeo = new THREE.CylinderGeometry(0.245, 0.245, 0.15, 18);
  rimGeo.rotateZ(Math.PI / 2);
  const hubGeo = new THREE.CylinderGeometry(0.085, 0.095, 0.38, 12);
  hubGeo.rotateZ(Math.PI / 2);

  for (const wz of wheelZs) {
    const station = new THREE.Group();
    station.position.set(xCenter, 0.39, wz);

    // Inner + outer dual wheel disks
    for (const dx of [-0.14, 0.14]) {
      const tire = new THREE.Mesh(tireGeo, wheelMat.rubber);
      tire.position.x = dx;
      const rim = new THREE.Mesh(rimGeo, wheelMat.armorOlive);
      rim.position.x = dx;
      station.add(tire, rim);
    }
    const hub = new THREE.Mesh(hubGeo, wheelMat.armorDark);
    station.add(hub);
    wheelGroup.add(station);
  }

  // Front idler wheel (Z = +3.18, Y = 0.68)
  const idlerGroup = new THREE.Group();
  idlerGroup.position.set(xCenter, 0.68, 3.18);
  const idlerRingGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.12, 22);
  idlerRingGeo.rotateZ(Math.PI / 2);
  for (const dx of [-0.12, 0.12]) {
    const disk = new THREE.Mesh(idlerRingGeo, wheelMat.armorOlive);
    disk.position.x = dx;
    idlerGroup.add(disk);
  }
  const idlerHub = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.34, 14).rotateZ(Math.PI / 2), wheelMat.armorDark);
  idlerGroup.add(idlerHub);
  wheelGroup.add(idlerGroup);

  // Rear toothed drive sprocket (Z = -3.12, Y = 0.62)
  const sprocketGroup = new THREE.Group();
  sprocketGroup.position.set(xCenter, 0.62, -3.12);
  const sprBodyGeo = new THREE.CylinderGeometry(0.27, 0.27, 0.34, 18);
  sprBodyGeo.rotateZ(Math.PI / 2);
  const sprBody = new THREE.Mesh(sprBodyGeo, wheelMat.armorDark);
  sprocketGroup.add(sprBody);
  // 14 sprocket teeth rings (inner + outer)
  const toothGeo = new THREE.BoxGeometry(0.05, 0.08, 0.06);
  for (const dx of [-0.21, 0.21]) {
    const flange = new THREE.Mesh(
      new THREE.CylinderGeometry(0.29, 0.29, 0.04, 18).rotateZ(Math.PI / 2),
      wheelMat.trackSteel
    );
    flange.position.x = dx;
    sprocketGroup.add(flange);
    for (let t = 0; t < 14; t++) {
      const a = (t / 14) * Math.PI * 2;
      const tooth = new THREE.Mesh(toothGeo, wheelMat.machinedSteel);
      tooth.position.set(dx, Math.sin(a) * 0.305, Math.cos(a) * 0.305);
      tooth.rotation.x = -a;
      sprocketGroup.add(tooth);
    }
  }
  // Final drive collar connecting inboard to hull
  const finalDriveCollar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.19, 0.22, 0.35, 16).rotateZ(Math.PI / 2),
    wheelMat.armorOlive
  );
  finalDriveCollar.position.x = -sign * 0.28;
  sprocketGroup.add(finalDriveCollar);
  wheelGroup.add(sprocketGroup);

  // 3 Support rollers
  const rollerGeo = new THREE.CylinderGeometry(0.082, 0.082, 0.32, 12).rotateZ(Math.PI / 2);
  for (const rz of [1.70, 0.10, -1.50]) {
    const roller = new THREE.Mesh(rollerGeo, wheelMat.armorDark);
    roller.position.set(xCenter - sign * 0.05, 0.90, rz);
    wheelGroup.add(roller);
  }

  // Coherent articulated track loop using InstancedMesh (96 shoes)
  const samples = buildTrackLoopSamples(96);
  const shoeGeo = new THREE.BoxGeometry(0.58, 0.052, 0.138);
  const linkMesh = new THREE.InstancedMesh(shoeGeo, trackMat.trackSteel, samples.length);
  linkMesh.castShadow = true;
  linkMesh.receiveShadow = true;
  linkMesh.layers.enable(1);

  const hornGeo = new THREE.BoxGeometry(0.045, 0.065, 0.05);
  const hornMesh = new THREE.InstancedMesh(hornGeo, trackMat.armorDark, samples.length);
  hornMesh.castShadow = true;
  hornMesh.layers.enable(1);

  const dummy = new THREE.Object3D();
  for (let i = 0; i < samples.length; i++) {
    const s = samples[i];
    dummy.position.set(xCenter, s.y, s.z);
    dummy.rotation.set(-s.angle, 0, 0);
    dummy.updateMatrix();
    linkMesh.setMatrixAt(i, dummy.matrix);

    // Center guide horn projecting toward the wheel gap
    dummy.position.set(xCenter, s.y, s.z);
    dummy.translateY(0.045);
    dummy.updateMatrix();
    hornMesh.setMatrixAt(i, dummy.matrix);
  }
  linkMesh.instanceMatrix.needsUpdate = true;
  hornMesh.instanceMatrix.needsUpdate = true;
  linkMesh.computeBoundingSphere();
  hornMesh.computeBoundingSphere();

  trackGroup.add(linkMesh, hornMesh);
}

export interface BuiltTankModel {
  rootGroup: THREE.Group;
  records: Map<string, AssemblyRecord>;
}

export function buildT90SModel(
  clippingPlanes: THREE.Plane[],
  maxAnisotropy: number
): BuiltTankModel {
  const rootGroup = new THREE.Group();
  rootGroup.name = 'T90S_Vehicle_Root';
  const records = new Map<string, AssemblyRecord>();

  const palettes = new Map<string, MaterialPalette>();
  const getPalette = (id: string): MaterialPalette => {
    if (!palettes.has(id)) {
      const meta = METADATA_BY_ID[id];
      palettes.set(id, createAssemblyPalette(clippingPlanes, Boolean(meta?.isExteriorShell), maxAnisotropy));
    }
    return palettes.get(id)!;
  };

  const makeAssemblyGroup = (id: string, parentGroup: THREE.Group): THREE.Group => {
    const g = new THREE.Group();
    g.name = id;
    parentGroup.add(g);
    return g;
  };

  // =========================================================================
  // 1. HULL & PROTECTION
  // =========================================================================
  const hullGroup = makeAssemblyGroup('hull', rootGroup);
  {
    const p = getPalette('hull');
    // Main lower hull tub via longitudinal side-profile extrusion
    const hullProfile: [number, number][] = [
      [-3.38, 0.50],
      [2.85, 0.46],
      [3.46, 0.88],
      [2.12, 1.44],
      [-1.25, 1.44],
      [-1.30, 1.49],
      [-3.35, 1.49],
      [-3.40, 1.05],
    ];
    const tubGeo = createExtrudedProfile(hullProfile, 2.02, 0.02);
    // Extrude is along Z, profile in X-Y; rotate Y by -PI/2 so profile X becomes +Z!
    tubGeo.rotateY(-Math.PI / 2);
    const tubMesh = new THREE.Mesh(tubGeo, p.armorOlive);
    tubMesh.position.set(0, 0.98, 0.04);
    hullGroup.add(tubMesh);

    // Sponsons over tracks
    for (const sx of [-1.32, 1.32]) {
      const sponson = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.34, 5.55), p.armorOlive);
      sponson.position.set(sx, 1.24, -0.35);
      hullGroup.add(sponson);

      // Front sloped mudguard fenders
      const fender = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.06, 0.95), p.armorOlive);
      fender.position.set(sx, 1.24, 2.86);
      fender.rotation.x = 0.36;
      hullGroup.add(fender);

      // Tow shackles on lower nose
      const shackle = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.022, 8, 14), p.armorDark);
      shackle.position.set(sx * 0.56, 0.62, 3.22);
      hullGroup.add(shackle);
    }

    // Turret ring race collar
    const ringGeo = new THREE.TorusGeometry(1.06, 0.065, 10, 36);
    ringGeo.rotateX(Math.PI / 2);
    const turretRing = new THREE.Mesh(ringGeo, p.machinedSteel);
    turretRing.position.set(0, 1.47, 0.25);
    hullGroup.add(turretRing);
  }

  // Front glacis
  const glacisGroup = makeAssemblyGroup('hull-glacis', hullGroup);
  {
    const p = getPalette('hull-glacis');
    const glacisPlate = new THREE.Mesh(new THREE.BoxGeometry(2.08, 0.14, 1.48), p.armorOlive);
    glacisPlate.position.set(0, 1.18, 2.78);
    glacisPlate.rotation.x = 0.39; // ~22.5 deg from horizontal (67.5 from vertical)
    glacisGroup.add(glacisPlate);

    // V-shaped splash deflector bar
    for (const side of [-1, 1]) {
      const splash = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.08, 0.04), p.armorDark);
      splash.position.set(side * 0.46, 1.38, 2.38);
      splash.rotation.y = side * 0.28;
      glacisGroup.add(splash);
    }

    // Armored headlights with protective cages
    for (const side of [-1, 1]) {
      const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.12, 12).rotateX(Math.PI / 2), p.armorDark);
      lamp.position.set(side * 1.18, 1.28, 3.05);
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.06, 12), p.opticalGlass);
      lens.position.set(side * 1.18, 1.28, 3.112);
      glacisGroup.add(lamp, lens);
    }
  }

  // Hull roof & engine deck
  const hullRoofGroup = makeAssemblyGroup('hull-roof', hullGroup);
  {
    const p = getPalette('hull-roof');
    // Forward crew roof plate + driver hatch
    const fwdDeck = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.07, 1.15), p.armorOlive);
    fwdDeck.position.set(0, 1.45, 1.72);
    // Mid-hull roof deck surrounding turret ring
    const midDeckShape = new THREE.Shape();
    midDeckShape.moveTo(-1.02, -1.25);
    midDeckShape.lineTo(1.02, -1.25);
    midDeckShape.lineTo(1.02, 1.25);
    midDeckShape.lineTo(-1.02, 1.25);
    midDeckShape.closePath();
    const ringHole = new THREE.Path();
    ringHole.absarc(0, 0.25, 0.96, 0, Math.PI * 2, true);
    midDeckShape.holes.push(ringHole);
    const midDeckGeo = new THREE.ExtrudeGeometry(midDeckShape, {
      depth: 0.06,
      bevelEnabled: false,
    });
    midDeckGeo.rotateX(-Math.PI / 2);
    const midDeck = new THREE.Mesh(midDeckGeo, p.armorOlive);
    midDeck.position.set(0, 1.42, 0);

    const driverHatch = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.07, 18), p.armorOlive);
    driverHatch.position.set(0, 1.50, 1.78);
    hullRoofGroup.add(fwdDeck, midDeck, driverHatch);

    // 3 Driver periscope armored hoods
    for (const px of [-0.22, 0, 0.22]) {
      const hood = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.15), p.armorDark);
      hood.position.set(px, 1.52, 2.12);
      hullRoofGroup.add(hood);
    }

    // Rear engine deck plate + raised radiator louver frame
    const rearDeck = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.07, 2.10), p.armorOlive);
    rearDeck.position.set(0, 1.49, -2.30);
    hullRoofGroup.add(rearDeck);

    // Slatted louver bars over radiator bay
    for (let i = 0; i < 11; i++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.03, 0.045), p.armorDark);
      slat.position.set(0, 1.54, -2.02 - i * 0.082);
      slat.rotation.x = 0.25;
      hullRoofGroup.add(slat);
    }

    // Left-side (+X) exhaust louver manifold box
    const exhaustPort = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.24, 0.72), p.armorDark);
    exhaustPort.position.set(1.58, 1.28, -2.25);
    hullRoofGroup.add(exhaustPort);
  }

  // Side skirts
  const sideSkirtsGroup = makeAssemblyGroup('hull-side-skirts', hullGroup);
  {
    const p = getPalette('hull-side-skirts');
    for (const side of [-1, 1]) {
      const sx = side * 1.74;
      // 3 Forward armored ERA skirt panels
      for (let i = 0; i < 3; i++) {
        const panel = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.56, 0.68), p.eraBlock);
        panel.position.set(sx, 1.02, 2.38 - i * 0.72);
        sideSkirtsGroup.add(panel);
      }
      // 5 Rubber-fabric rear skirt segments
      for (let i = 0; i < 5; i++) {
        const rubberSkirt = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.54, 0.72), p.rubber);
        rubberSkirt.position.set(sx - side * 0.01, 1.00, 0.22 - i * 0.75);
        sideSkirtsGroup.add(rubberSkirt);
      }
    }
  }

  // External protection (Hull Kontakt-5 ERA bricks)
  const extProtGroup = makeAssemblyGroup('external-protection', hullGroup);
  {
    const p = getPalette('external-protection');
    // 2 rows x 6 modular Kontakt-5 cassettes across upper glacis
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 6; col++) {
        const xPos = -0.82 + col * 0.328;
        const zPos = 2.48 + row * 0.44;
        const yPos = 1.38 - row * 0.175;
        const eraBrick = new THREE.Mesh(new THREE.BoxGeometry(0.295, 0.11, 0.38), p.eraBlock);
        eraBrick.position.set(xPos, yPos, zPos);
        eraBrick.rotation.x = 0.40;
        extProtGroup.add(eraBrick);
      }
    }
  }

  // Rear auxiliary drums & unditching beam
  const rearEquipGroup = makeAssemblyGroup('hull-rear-equipment', hullGroup);
  {
    const p = getPalette('hull-rear-equipment');
    for (const side of [-1, 1]) {
      const drum = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.24, 0.84, 20).rotateZ(Math.PI / 2),
        p.armorOlive
      );
      drum.position.set(side * 0.66, 1.24, -3.62);
      const strap = new THREE.Mesh(new THREE.TorusGeometry(0.246, 0.016, 6, 18).rotateY(Math.PI / 2), p.armorDark);
      strap.position.set(side * 0.66, 1.24, -3.62);
      rearEquipGroup.add(drum, strap);
    }
    const log = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 2.75, 14).rotateZ(Math.PI / 2),
      p.wood
    );
    log.position.set(0, 0.88, -3.54);
    rearEquipGroup.add(log);
  }

  // =========================================================================
  // 2. TURRET & EXTERNAL SYSTEMS
  // =========================================================================
  const turretGroup = makeAssemblyGroup('turret', rootGroup);

  const turretShellGroup = makeAssemblyGroup('turret-shell', turretGroup);
  {
    const p = getPalette('turret-shell');
    // Welded polygonal T-90S turret planform extruded vertically
    const turretPlan: [number, number][] = [
      [-0.44, 1.15],
      [0.44, 1.15],
      [1.18, 0.62],
      [1.26, -0.25],
      [0.92, -1.02],
      [-0.92, -1.02],
      [-1.26, -0.25],
      [-1.18, 0.62],
    ];
    const shellGeo = createExtrudedProfile(turretPlan, 0.56, 0.045);
    shellGeo.rotateX(Math.PI / 2);
    const shellMesh = new THREE.Mesh(shellGeo, p.armorOlive);
    shellMesh.position.set(0, 1.80, 0.24);
    const turretCollar = new THREE.Mesh(new THREE.CylinderGeometry(1.03, 1.07, 0.12, 32), p.armorDark);
    turretCollar.position.set(0, 1.51, 0.24);
    turretShellGroup.add(shellMesh, turretCollar);

    // Gunner hatch on left roof (+X)
    const gunnerHatch = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.30, 0.07, 18), p.armorOlive);
    gunnerHatch.position.set(0.54, 2.13, -0.10);
    turretShellGroup.add(gunnerHatch);

    // Rear turret bustle stowage box + deep-wading snorkel tube
    const bustle = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.34, 0.44), p.armorOlive);
    bustle.position.set(0, 1.88, -0.98);
    const snorkel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.085, 0.085, 1.72, 14).rotateZ(Math.PI / 2),
      p.armorDark
    );
    snorkel.position.set(0, 1.98, -1.26);
    turretShellGroup.add(bustle, snorkel);

    // Radio antenna mast
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.022, 1.25, 8), p.armorDark);
    mast.position.set(-0.78, 2.68, -0.86);
    turretShellGroup.add(mast);
  }

  // Turret Kontakt-5 Arrowhead ERA Wedges
  const turretEraGroup = makeAssemblyGroup('turret-era', turretGroup);
  {
    const p = getPalette('turret-era');
    for (const side of [-1, 1]) {
      // Main arrowhead cheek wedge
      const wedge = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.44, 0.26), p.eraBlock);
      wedge.position.set(side * 0.72, 1.80, 1.26);
      wedge.rotation.y = side * -0.44;
      wedge.rotation.x = -0.14;
      turretEraGroup.add(wedge);

      // Upper cheek bevel ERA module
      const upperTile = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.16, 0.34), p.eraBlock);
      upperTile.position.set(side * 0.68, 2.08, 0.98);
      upperTile.rotation.y = side * -0.35;
      turretEraGroup.add(upperTile);

      // Roof crown ERA tiles
      for (let r = 0; r < 3; r++) {
        const roofTile = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.09, 0.30), p.eraBlock);
        roofTile.position.set(side * (0.28 + r * 0.26), 2.13, 0.56);
        turretEraGroup.add(roofTile);
      }
    }
  }

  // 125 mm 2A46M-5 Main Gun Assembly
  const mainGunGroup = makeAssemblyGroup('main-gun', turretGroup);
  {
    const p = getPalette('main-gun');
    // Armored mantlet cradle
    const mantlet = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.36, 0.42), p.armorDark);
    mantlet.position.set(0, 1.80, 1.38);
    mainGunGroup.add(mantlet);

    // Multi-step LatheGeometry barrel with thermal shroud segments & bore evacuator
    const barrelProfile: THREE.Vector2[] = [
      new THREE.Vector2(0.115, 0.0),
      new THREE.Vector2(0.115, 1.05),
      new THREE.Vector2(0.105, 1.08),
      new THREE.Vector2(0.105, 1.92),
      // Bore evacuator (fume extractor) bulge
      new THREE.Vector2(0.148, 1.96),
      new THREE.Vector2(0.148, 2.62),
      new THREE.Vector2(0.096, 2.66),
      new THREE.Vector2(0.096, 3.65),
      new THREE.Vector2(0.088, 3.68),
      new THREE.Vector2(0.088, 4.72),
      new THREE.Vector2(0.098, 4.74),
      new THREE.Vector2(0.098, 4.82),
      new THREE.Vector2(0.062, 4.82), // 125mm bore lip
      new THREE.Vector2(0.062, 4.55),
    ];
    const barrelGeo = new THREE.LatheGeometry(barrelProfile, 24);
    barrelGeo.rotateX(Math.PI / 2);
    const barrel = new THREE.Mesh(barrelGeo, p.armorOlive);
    barrel.position.set(0, 1.80, 1.36);
    mainGunGroup.add(barrel);

    // Thermal shroud clamping bands
    for (const bz of [2.15, 2.95, 4.35, 5.15]) {
      const band = new THREE.Mesh(
        new THREE.CylinderGeometry(0.104, 0.104, 0.04, 20).rotateX(Math.PI / 2),
        p.armorDark
      );
      band.position.set(0, 1.80, bz);
      mainGunGroup.add(band);
    }

    // Muzzle Reference Sensor (MRS) mast at tip
    const mrsBase = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.11, 0.06), p.armorDark);
    mrsBase.position.set(0, 1.93, 6.08);
    mainGunGroup.add(mrsBase);

    // Coaxial 7.62 mm PKMT aperture
    const coax = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.02, 0.24, 10).rotateX(Math.PI / 2),
      p.machinedSteel
    );
    coax.position.set(0.22, 1.80, 1.48);
    mainGunGroup.add(coax);
  }

  // Commander Cupola & 12.7 mm AA MG
  const cupolaGroup = makeAssemblyGroup('commander-cupola', turretGroup);
  {
    const p = getPalette('commander-cupola');
    const baseRing = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.38, 0.16, 20), p.armorOlive);
    baseRing.position.set(-0.52, 2.16, -0.06);
    const hatch = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.30, 0.06, 18), p.armorOlive);
    hatch.position.set(-0.52, 2.26, -0.06);
    cupolaGroup.add(baseRing, hatch);

    // Periscope vision blocks around rim
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const block = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.07, 0.08), p.opticalGlass);
      block.position.set(-0.52 + Math.cos(a) * 0.33, 2.21, -0.06 + Math.sin(a) * 0.33);
      block.rotation.y = -a;
      cupolaGroup.add(block);
    }

    // 12.7 mm NSVT/Kord pintle mount + barrel
    const pintle = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.24, 0.14), p.armorDark);
    pintle.position.set(-0.34, 2.38, 0.14);
    const receiver = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, 0.56), p.armorDark);
    receiver.position.set(-0.34, 2.50, 0.22);
    const hmgBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.026, 0.88, 12).rotateX(Math.PI / 2),
      p.machinedSteel
    );
    hmgBarrel.position.set(-0.34, 2.52, 0.90);
    const ammoBox = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 0.22), p.armorOlive);
    ammoBox.position.set(-0.20, 2.48, 0.22);
    cupolaGroup.add(pintle, receiver, hmgBarrel, ammoBox);
  }

  // Observation, Sights & Electro-Optical Suite
  const obsGroup = makeAssemblyGroup('observation-equipment', turretGroup);
  {
    const p = getPalette('observation-equipment');
    // ESSA Thermal Sight housing (left turret front roof)
    const essaBox = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, 0.34), p.armorOlive);
    essaBox.position.set(0.56, 2.20, 0.72);
    const essaLens = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 0.04), p.opticalGlass);
    essaLens.position.set(0.56, 2.21, 0.89);
    obsGroup.add(essaBox, essaLens);

    // 1G46 Day Sight hood
    const dayHood = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.18, 0.24), p.armorDark);
    dayHood.position.set(0.56, 2.18, 0.34);
    obsGroup.add(dayHood);

    // Baseline T-90S TShU-1-7 IR Dazzler projectors flanking the gun mantlet
    for (const side of [-1, 1]) {
      const pod = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, 0.32), p.armorOlive);
      pod.position.set(side * 0.88, 1.82, 1.24);
      pod.rotation.y = side * -0.12;
      const emitter = new THREE.Mesh(
        new THREE.CylinderGeometry(0.095, 0.095, 0.05, 16).rotateX(Math.PI / 2),
        p.irLens
      );
      emitter.position.set(side * 0.89, 1.82, 1.39);
      emitter.rotation.y = side * -0.12;
      obsGroup.add(pod, emitter);
    }

    // Laser Warning Receiver sensor masts on roof
    for (const [lx, lz] of [
      [-0.45, 0.82],
      [0.32, 0.88],
    ]) {
      const lwr = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.12, 10), p.armorDark);
      lwr.position.set(lx, 2.18, lz);
      obsGroup.add(lwr);
    }
  }

  // 902B Tucha Smoke Launchers (6 left + 6 right)
  const smokeGroup = makeAssemblyGroup('smoke-launchers', turretGroup);
  {
    const p = getPalette('smoke-launchers');
    const tubeGeo = new THREE.CylinderGeometry(0.044, 0.044, 0.34, 12).rotateX(Math.PI / 2);
    for (const side of [-1, 1]) {
      const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 0.32), p.armorDark);
      bracket.position.set(side * 1.26, 1.76, 0.22);
      smokeGroup.add(bracket);
      for (let row = 0; row < 2; row++) {
        for (let col = 0; col < 3; col++) {
          const tube = new THREE.Mesh(tubeGeo, p.armorOlive);
          tube.position.set(
            side * (1.28 + col * 0.04),
            1.72 + row * 0.10,
            0.14 + col * 0.12
          );
          tube.rotation.y = side * 0.26;
          tube.rotation.x = -0.32;
          smokeGroup.add(tube);
        }
      }
    }
  }

  // =========================================================================
  // 3. INTERNAL CREW ARCHITECTURE
  // =========================================================================
  const crewGroup = makeAssemblyGroup('internal-crew', rootGroup);

  const driverGroup = makeAssemblyGroup('driver-station', crewGroup);
  {
    const p = getPalette('driver-station');
    const seatBase = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.44), p.seat);
    seatBase.position.set(0, 0.62, 1.88);
    const seatBack = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.46, 0.08), p.seat);
    seatBack.position.set(0, 0.84, 1.66);
    seatBack.rotation.x = -0.25;
    const tillerBar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 0.06), p.machinedSteel);
    tillerBar.position.set(0, 0.82, 2.24);
    const dash = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.18, 0.16), p.interior);
    dash.position.set(-0.34, 0.86, 2.20);
    driverGroup.add(seatBase, seatBack, tillerBar, dash);
  }

  const gunnerGroup = makeAssemblyGroup('gunner-station', crewGroup);
  {
    const p = getPalette('gunner-station');
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.08, 0.38), p.seat);
    seat.position.set(0.56, 0.98, 0.28);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.42, 0.07), p.seat);
    back.position.set(0.56, 1.22, 0.08);
    const yoke = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.12), p.armorDark);
    yoke.position.set(0.52, 1.24, 0.62);
    const sightCol = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.56, 10), p.interior);
    sightCol.position.set(0.56, 1.66, 0.56);
    gunnerGroup.add(seat, back, yoke, sightCol);
  }

  const commanderGroup = makeAssemblyGroup('commander-station', crewGroup);
  {
    const p = getPalette('commander-station');
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.08, 0.38), p.seat);
    seat.position.set(-0.56, 1.00, 0.02);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.44, 0.07), p.seat);
    back.position.set(-0.56, 1.24, -0.18);
    const consoleBox = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.24, 0.24), p.interior);
    consoleBox.position.set(-0.62, 1.28, 0.42);
    commanderGroup.add(seat, back, consoleBox);
  }

  const bulkheadsGroup = makeAssemblyGroup('crew-bulkheads', crewGroup);
  {
    const p = getPalette('crew-bulkheads');
    // Turret basket floor ring
    const basketFloor = new THREE.Mesh(
      new THREE.RingGeometry(0.42, 0.92, 28).rotateX(-Math.PI / 2),
      p.interior
    );
    basketFloor.position.set(0, 0.88, 0.25);
    // Transverse engine bay firewall
    const firewall = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.94, 0.08), p.interior);
    firewall.position.set(0, 0.96, -1.24);
    bulkheadsGroup.add(basketFloor, firewall);
  }

  // =========================================================================
  // 4. AUTOLOADER & BREECH
  // =========================================================================
  const autoloaderGroup = makeAssemblyGroup('autoloader', rootGroup);

  const carouselGroup = makeAssemblyGroup('autoloader-carousel', autoloaderGroup);
  {
    const p = getPalette('autoloader-carousel');
    // Circular carousel tray base
    const tray = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.92, 0.06, 32), p.armorDark);
    tray.position.set(0, 0.56, 0.25);
    const centerHub = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.22, 20), p.machinedSteel);
    centerHub.position.set(0, 0.66, 0.25);
    carouselGroup.add(tray, centerHub);

    // 22 Radially arranged two-piece 125mm cassettes (InstancedMesh)
    const count = 22;
    const projGeo = new THREE.CylinderGeometry(0.042, 0.048, 0.52, 10).rotateZ(Math.PI / 2);
    const chargeGeo = new THREE.CylinderGeometry(0.048, 0.048, 0.38, 10).rotateZ(Math.PI / 2);
    const projInst = new THREE.InstancedMesh(projGeo, p.machinedSteel, count);
    const chargeInst = new THREE.InstancedMesh(chargeGeo, p.brass, count);
    projInst.layers.enable(1);
    chargeInst.layers.enable(1);

    const dummy = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const r = 0.58;
      dummy.position.set(Math.cos(a) * r, 0.64, 0.25 + Math.sin(a) * r);
      dummy.rotation.set(0, -a, 0);
      dummy.updateMatrix();
      projInst.setMatrixAt(i, dummy.matrix);

      dummy.position.set(Math.cos(a) * r, 0.75, 0.25 + Math.sin(a) * r);
      dummy.updateMatrix();
      chargeInst.setMatrixAt(i, dummy.matrix);
    }
    projInst.instanceMatrix.needsUpdate = true;
    chargeInst.instanceMatrix.needsUpdate = true;
    projInst.computeBoundingSphere();
    chargeInst.computeBoundingSphere();
    carouselGroup.add(projInst, chargeInst);
  }

  const hoistGroup = makeAssemblyGroup('autoloader-hoist', autoloaderGroup);
  {
    const p = getPalette('autoloader-hoist');
    for (const sx of [-0.14, 0.14]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.045, 1.18, 0.06), p.machinedSteel);
      rail.position.set(sx, 1.24, -0.58);
      hoistGroup.add(rail);
    }
    const cradle = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 0.44), p.accentOrange);
    cradle.position.set(0, 1.38, -0.44);
    const rammerBox = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.18, 0.36), p.armorDark);
    rammerBox.position.set(0, 1.78, -0.64);
    hoistGroup.add(cradle, rammerBox);
  }

  const breechGroup = makeAssemblyGroup('gun-breech', autoloaderGroup);
  {
    const p = getPalette('gun-breech');
    const breechBlock = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.32, 0.58), p.machinedSteel);
    breechBlock.position.set(0, 1.80, 0.32);
    const cradleSleeve = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.18, 0.65, 16).rotateX(Math.PI / 2),
      p.armorDark
    );
    cradleSleeve.position.set(0, 1.80, 0.92);
    breechGroup.add(breechBlock, cradleSleeve);

    // Twin hydraulic recoil cylinders
    for (const sx of [-0.18, 0.18]) {
      const rec = new THREE.Mesh(
        new THREE.CylinderGeometry(0.052, 0.052, 0.72, 12).rotateX(Math.PI / 2),
        p.machinedSteel
      );
      rec.position.set(sx, 1.78, 0.76);
      breechGroup.add(rec);
    }
  }

  // =========================================================================
  // 5. ENGINE & POWERPACK
  // =========================================================================
  const engineGroup = makeAssemblyGroup('engine', rootGroup);
  {
    const p = getPalette('engine');
    // Transverse crankcase block
    const crankcase = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.42, 0.56), p.engineCast);
    crankcase.position.set(0, 0.78, -2.02);
    engineGroup.add(crankcase);

    // Two 60-degree V-12 cylinder banks
    for (const bank of [-1, 1]) {
      const bankBlock = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.28, 0.28), p.engineCast);
      bankBlock.position.set(0, 1.04, -2.02 + bank * 0.20);
      bankBlock.rotation.x = bank * 0.52;
      engineGroup.add(bankBlock);

      // 6 individual cylinder head covers per bank
      for (let c = 0; c < 6; c++) {
        const cap = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.06, 0.22), p.armorDark);
        cap.position.set(-0.50 + c * 0.20, 1.15, -2.02 + bank * 0.26);
        cap.rotation.x = bank * 0.52;
        engineGroup.add(cap);
      }
    }

    // Centrifugal turbocharger & exhaust duct toward +X side
    const turbo = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.06, 10, 18), p.machinedSteel);
    turbo.position.set(0.76, 1.06, -2.06);
    const exhPipe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 0.74, 12).rotateZ(Math.PI / 2),
      p.armorDark
    );
    exhPipe.position.set(1.08, 1.16, -2.18);
    engineGroup.add(turbo, exhPipe);
  }

  const transmissionGroup = makeAssemblyGroup('transmission', rootGroup);
  {
    const p = getPalette('transmission');
    // Central transverse planetary gearbox + dual steering clutches
    const mainHousing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.24, 1.62, 18).rotateZ(Math.PI / 2),
      p.engineCast
    );
    mainHousing.position.set(0, 0.72, -2.86);
    transmissionGroup.add(mainHousing);

    for (const sx of [-0.62, 0.62]) {
      const drum = new THREE.Mesh(
        new THREE.CylinderGeometry(0.27, 0.27, 0.34, 18).rotateZ(Math.PI / 2),
        p.armorDark
      );
      drum.position.set(sx, 0.72, -2.86);
      transmissionGroup.add(drum);
    }

    // Final drive shafts coupling forward-aft to rear drive sprockets (Z = -3.12)
    for (const side of [-1, 1]) {
      const shaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.085, 0.085, 0.62, 14).rotateZ(Math.PI / 2),
        p.machinedSteel
      );
      shaft.position.set(side * 1.06, 0.66, -3.02);
      transmissionGroup.add(shaft);
    }
  }

  const coolingGroup = makeAssemblyGroup('cooling', rootGroup);
  {
    const p = getPalette('cooling');
    // Copper radiator heat exchanger core
    const radCore = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.12, 0.88), p.copper);
    radCore.position.set(0, 1.32, -2.42);
    // Centrifugal fan shroud ring
    const shroud = new THREE.Mesh(
      new THREE.CylinderGeometry(0.38, 0.42, 0.16, 22, 1, true),
      p.armorDark
    );
    shroud.position.set(0, 1.38, -2.42);
    const fanHub = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.14, 14), p.machinedSteel);
    fanHub.position.set(0, 1.38, -2.42);
    coolingGroup.add(radCore, shroud, fanHub);

    // 12 impeller blades
    for (let b = 0; b < 12; b++) {
      const a = (b / 12) * Math.PI * 2;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 0.025), p.machinedSteel);
      blade.position.set(Math.cos(a) * 0.22, 1.38, -2.42 + Math.sin(a) * 0.22);
      blade.rotation.y = -a;
      blade.rotation.x = 0.45;
      coolingGroup.add(blade);
    }
  }

  // =========================================================================
  // 6. RUNNING GEAR & SUSPENSION
  // =========================================================================
  const rgLeftGroup = makeAssemblyGroup('running-gear-left', rootGroup);
  const roadWheelsGroup = makeAssemblyGroup('road-wheels', rgLeftGroup);
  const suspensionLeftGroup = makeAssemblyGroup('suspension-left', rgLeftGroup);
  const tracksGroup = makeAssemblyGroup('track-assemblies', rgLeftGroup);
  buildRunningGearSide(
    'left',
    getPalette('road-wheels'),
    getPalette('track-assemblies'),
    roadWheelsGroup,
    tracksGroup
  );

  const rgRightGroup = makeAssemblyGroup('running-gear-right', rootGroup);
  const roadWheelsRightGroup = makeAssemblyGroup('road-wheels-right', rgRightGroup);
  const suspensionRightGroup = makeAssemblyGroup('suspension-right', rgRightGroup);
  const tracksRightGroup = makeAssemblyGroup('track-assemblies-right', rgRightGroup);
  buildRunningGearSide(
    'right',
    getPalette('road-wheels-right'),
    getPalette('track-assemblies-right'),
    roadWheelsRightGroup,
    tracksRightGroup
  );

  // Transverse torsion bars anchored to hull + symmetric left/right swing arms & hydraulic shock absorbers
  const torsionGroup = makeAssemblyGroup('torsion-bars', hullGroup);
  {
    const pTorsion = getPalette('torsion-bars');
    const pSuspLeft = getPalette('suspension-left');
    const pSuspRight = getPalette('suspension-right');
    const wheelZs = [2.38, 1.46, 0.54, -0.38, -1.30, -2.22];
    for (let i = 0; i < wheelZs.length; i++) {
      const wz = wheelZs[i];
      // Transverse torsion bar spanning hull floor
      const bar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.032, 0.032, 2.12, 10).rotateZ(Math.PI / 2),
        pTorsion.machinedSteel
      );
      bar.position.set(0, 0.50, wz + 0.22);
      torsionGroup.add(bar);

      // Left (+1) and Right (-1) swing arms and hydraulic shock absorbers (stations 1, 2, 6)
      for (const side of [-1, 1] as const) {
        const targetGroup = side === 1 ? suspensionLeftGroup : suspensionRightGroup;
        const pSide = side === 1 ? pSuspLeft : pSuspRight;

        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.09, 0.34), pSide.armorDark);
        arm.position.set(side * 1.12, 0.45, wz + 0.11);
        arm.rotation.x = 0.35;
        targetGroup.add(arm);

        if (i === 0 || i === 1 || i === 5) {
          const shock = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.048, 0.42, 10), pSide.accentOrange);
          shock.position.set(side * 1.14, 0.64, wz + 0.12);
          shock.rotation.x = -0.38;
          targetGroup.add(shock);
        }
      }
    }
  }

  // Register every assembly in the central registry and snapshot pristine initial transforms
  const orderedGroups: Array<[string, THREE.Group]> = [
    ['hull', hullGroup],
    ['hull-glacis', glacisGroup],
    ['hull-roof', hullRoofGroup],
    ['hull-side-skirts', sideSkirtsGroup],
    ['external-protection', extProtGroup],
    ['hull-rear-equipment', rearEquipGroup],
    ['turret', turretGroup],
    ['turret-shell', turretShellGroup],
    ['main-gun', mainGunGroup],
    ['turret-era', turretEraGroup],
    ['commander-cupola', cupolaGroup],
    ['observation-equipment', obsGroup],
    ['smoke-launchers', smokeGroup],
    ['internal-crew', crewGroup],
    ['driver-station', driverGroup],
    ['gunner-station', gunnerGroup],
    ['commander-station', commanderGroup],
    ['crew-bulkheads', bulkheadsGroup],
    ['autoloader', autoloaderGroup],
    ['autoloader-carousel', carouselGroup],
    ['autoloader-hoist', hoistGroup],
    ['gun-breech', breechGroup],
    ['engine', engineGroup],
    ['transmission', transmissionGroup],
    ['cooling', coolingGroup],
    ['running-gear-left', rgLeftGroup],
    ['road-wheels', roadWheelsGroup],
    ['suspension-left', suspensionLeftGroup],
    ['track-assemblies', tracksGroup],
    ['running-gear-right', rgRightGroup],
    ['road-wheels-right', roadWheelsRightGroup],
    ['suspension-right', suspensionRightGroup],
    ['track-assemblies-right', tracksRightGroup],
    ['torsion-bars', torsionGroup],
  ];

  for (const [id, group] of orderedGroups) {
    const meta = METADATA_BY_ID[id];
    const meshes: THREE.Object3D[] = [];
    // Tag only direct or sub-meshes belonging to this specific assembly
    for (const child of group.children) {
      if (child.name && METADATA_BY_ID[child.name]) continue;
      registerTreeMeshes(child as THREE.Group, id, meshes);
    }

    records.set(id, {
      ...meta,
      group,
      originPos: group.position.clone(),
      originQuat: group.quaternion.clone(),
      originScale: group.scale.clone(),
      currentExplode: 0,
      visible: true,
      isolated: false,
      selected: false,
      xray: false,
      meshes,
    });
  }

  return { rootGroup, records };
}
