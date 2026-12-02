import type * as THREE from 'three';

export type Language = 'en' | 'ar';

export type AccuracyLevel = 'documented' | 'illustrative' | 'approximate';

export type CameraPresetId =
  | 'threeQuarter'
  | 'front'
  | 'rear'
  | 'left'
  | 'right'
  | 'top'
  | 'bottom'
  | 'interior';

export type CategoryId =
  | 'cat-hull'
  | 'cat-turret'
  | 'cat-crew'
  | 'cat-autoloader'
  | 'cat-powerpack'
  | 'cat-running-gear';

export interface TechnicalSpec {
  labelEn: string;
  labelAr: string;
  valueEn: string;
  valueAr: string;
  isDocumented: boolean;
}

export interface MechanicalRelation {
  targetId: string;
  relationEn: string;
  relationAr: string;
}

export interface AssemblyMetadata {
  id: string;
  parentId: string | null;
  categoryId: CategoryId;
  nameEn: string;
  nameAr: string;
  overviewEn: string;
  overviewAr: string;
  functionEn: string;
  functionAr: string;
  accuracy: AccuracyLevel;
  accuracyNoteEn: string;
  accuracyNoteAr: string;
  specs: TechnicalSpec[];
  relations: MechanicalRelation[];
  explodeVec: [number, number, number];
  calloutOffset: [number, number, number];
  isExteriorShell?: boolean;
  hideInCutaway?: boolean;
}

export interface AssemblyRecord extends AssemblyMetadata {
  group: THREE.Group;
  originPos: THREE.Vector3;
  originQuat: THREE.Quaternion;
  originScale: THREE.Vector3;
  currentExplode: number;
  visible: boolean;
  isolated: boolean;
  selected: boolean;
  xray: boolean;
  meshes: THREE.Object3D[];
}

export interface SubsystemCategory {
  id: CategoryId;
  nameEn: string;
  nameAr: string;
  assemblyIds: string[];
}

export interface LearningChapter {
  id: string;
  number: string;
  titleEn: string;
  titleAr: string;
  introEn: string;
  introAr: string;
  keyTakeawayEn: string;
  keyTakeawayAr: string;
  focusAssemblyIds: string[];
  primaryAssemblyId: string;
  cameraPreset?: CameraPresetId;
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
  explodeTarget: number;
  xrayExterior?: boolean;
  cutawayMode?: boolean;
  isolateIds?: string[] | null;
  relationshipMode?: boolean;
}

export interface CalloutScreenPin {
  id: string;
  label: string;
  x: number;
  y: number;
  anchorX: number;
  anchorY: number;
  visible: boolean;
  selected: boolean;
  related: boolean;
}

export interface AudioSettings {
  narrationEnabled: boolean;
  sfxEnabled: boolean;
  volume: number;
  isSpeaking: boolean;
}
