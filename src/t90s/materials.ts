import * as THREE from 'three';

export interface MaterialPalette {
  armorOlive: THREE.MeshStandardMaterial;
  armorDark: THREE.MeshStandardMaterial;
  eraBlock: THREE.MeshStandardMaterial;
  rubber: THREE.MeshStandardMaterial;
  trackSteel: THREE.MeshStandardMaterial;
  machinedSteel: THREE.MeshStandardMaterial;
  brass: THREE.MeshStandardMaterial;
  engineCast: THREE.MeshStandardMaterial;
  copper: THREE.MeshStandardMaterial;
  interior: THREE.MeshStandardMaterial;
  seat: THREE.MeshStandardMaterial;
  wood: THREE.MeshStandardMaterial;
  opticalGlass: THREE.MeshPhysicalMaterial;
  irLens: THREE.MeshPhysicalMaterial;
  accentOrange: THREE.MeshStandardMaterial;
}

/**
 * Generates a subtle procedural rolled-steel micro-roughness / grain texture on an HTML5 Canvas.
 * Zero external image dependencies.
 */
function createProceduralMetalTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, size, size);
    // Subtle deterministic mottled industrial finish
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 3600; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const w = 1 + rand() * 3;
      const v = Math.floor(110 + rand() * 45);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(x, y, w, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.colorSpace = THREE.NoColorSpace;
  return tex;
}

let sharedNoiseMap: THREE.CanvasTexture | null = null;

export function getSharedNoiseMap(maxAnisotropy = 4): THREE.CanvasTexture {
  if (!sharedNoiseMap) {
    sharedNoiseMap = createProceduralMetalTexture();
  }
  sharedNoiseMap.anisotropy = maxAnisotropy;
  return sharedNoiseMap;
}

export function createAssemblyPalette(
  clippingPlanes: THREE.Plane[],
  isExterior: boolean,
  maxAnisotropy = 4
): MaterialPalette {
  const noiseMap = getSharedNoiseMap(maxAnisotropy);
  const clip = isExterior ? clippingPlanes : [];

  const mkStd = (
    color: number,
    roughness: number,
    metalness: number,
    useMap = false
  ): THREE.MeshStandardMaterial =>
    new THREE.MeshStandardMaterial({
      color,
      roughness,
      metalness,
      roughnessMap: useMap ? noiseMap : null,
      clippingPlanes: clip,
      clipShadows: isExterior,
      side: isExterior ? THREE.DoubleSide : THREE.FrontSide,
    });

  return {
    armorOlive: mkStd(0x4f5845, 0.64, 0.26, true),
    armorDark: mkStd(0x2b2e2a, 0.46, 0.62, true),
    eraBlock: mkStd(0x464f3d, 0.56, 0.34, true),
    rubber: mkStd(0x222427, 0.90, 0.04, false),
    trackSteel: mkStd(0x37393d, 0.42, 0.78, true),
    machinedSteel: mkStd(0x949ba3, 0.24, 0.88, false),
    brass: mkStd(0xbe9647, 0.26, 0.86, false),
    engineCast: mkStd(0x636a6e, 0.44, 0.72, true),
    copper: mkStd(0x88674b, 0.34, 0.78, false),
    interior: mkStd(0xb8bfb4, 0.70, 0.10, false),
    seat: mkStd(0x2e3330, 0.86, 0.05, false),
    wood: mkStd(0x7c6144, 0.88, 0.02, true),
    opticalGlass: new THREE.MeshPhysicalMaterial({
      color: 0x16524e,
      roughness: 0.08,
      metalness: 0.15,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      clippingPlanes: clip,
    }),
    irLens: new THREE.MeshPhysicalMaterial({
      color: 0x5c141d,
      roughness: 0.12,
      metalness: 0.2,
      clearcoat: 0.9,
      clippingPlanes: clip,
    }),
    accentOrange: mkStd(0xd9481f, 0.45, 0.25, false),
  };
}
