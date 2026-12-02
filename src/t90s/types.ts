import type * as THREE from 'three';

export type Language = 'en' | 'ar';

export type AccuracyLevel =
  | 'documented'
  | 'illustrative'
  | 'approximate'
  | 'variant-dependent'
  | 'not-documented';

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

export type AppSection = 'simulator' | 'academy';

export type AcademyCategoryId = 'engine-powertrain' | 'turret-weapons';

export type AcademyVisualMode =
  | 'powerpack-overview'
  | 'v12-architecture'
  | 'four-stroke'
  | 'air-turbo'
  | 'cooling-flow'
  | 'lubrication-flow'
  | 'exhaust-path'
  | 'transmission-planetary'
  | 'track-engagement'
  | 'complete-power-flow'
  | 'turret-architecture'
  | 'main-gun-cutaway'
  | 'recoil-system'
  | 'autoloader-carousel'
  | 'ammunition-storage'
  | 'turret-drive-stab'
  | 'fire-control-arch'
  | 'observation-sights'
  | 'turret-integration'
  | 'turret-complete-overview';

export interface AcademyExplanationBlock {
  headingEn: string;
  headingAr: string;
  bodyEn: string;
  bodyAr: string;
  classification: AccuracyLevel;
}

export interface AcademyLinkedAssembly {
  assemblyId: string;
  modeledIn3D: boolean;
  classification?: AccuracyLevel;
  roleEn: string;
  roleAr: string;
  limitationEn?: string;
  limitationAr?: string;
}

export interface AcademyTerm {
  termEn: string;
  termAr: string;
  definitionEn: string;
  definitionAr: string;
}

export interface AcademyQuizQuestion {
  id: string;
  questionEn: string;
  questionAr: string;
  optionsEn: string[];
  optionsAr: string[];
  correctIndex: number;
  feedbackCorrectEn: string;
  feedbackCorrectAr: string;
  feedbackWrongEn: string;
  feedbackWrongAr: string;
}

export interface AcademyReference {
  sourceEn: string;
  sourceAr: string;
  scopeEn: string;
  scopeAr: string;
}

export interface AcademyLesson {
  id: string;
  number: string;
  titleEn: string;
  titleAr: string;
  subtitleEn: string;
  subtitleAr: string;
  visualMode: AcademyVisualMode;
  objectivesEn: string[];
  objectivesAr: string[];
  explanations: AcademyExplanationBlock[];
  summaryEn?: string;
  summaryAr?: string;
  linkedAssemblies: AcademyLinkedAssembly[];
  terminology: AcademyTerm[];
  quiz: AcademyQuizQuestion[];
  references?: AcademyReference[];
}


