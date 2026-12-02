import type { AccuracyLevel, CameraPresetId, Language } from './types';

export interface TranslationDictionary {
  appTitle: string;
  vehicleTag: string;
  variantNotice: string;
  languageToggle: string;
  settings: string;
  assemblyTree: string;
  searchAssemblies: string;
  noMatches: string;
  inspector: string;
  selectPromptTitle: string;
  selectPromptBody: string;
  identification: string;
  componentId: string;
  parentSubsystem: string;
  category: string;
  rootAssembly: string;
  overview: string;
  mechanicalFunction: string;
  technicalSpecs: string;
  relationships: string;
  noRelationships: string;
  accuracyClassification: string;
  accuracyLabels: Record<AccuracyLevel, string>;
  actions: string;
  focusCamera: string;
  inspect: string;
  isolate: string;
  exitIsolate: string;
  xrayToggle: string;
  showRelationships: string;
  hideRelationships: string;
  returnComplete: string;
  globalExplosion: string;
  subsystemExplosion: string;
  playExplosion: string;
  pauseExplosion: string;
  resetExplosion: string;
  resetAll: string;
  xrayMode: string;
  cutawayMode: string;
  isolateMode: string;
  relationshipMode: string;
  calloutsToggle: string;
  autoFocusToggle: string;
  cameraViews: string;
  resetCamera: string;
  presets: Record<CameraPresetId, string>;
  learningTimeline: string;
  guidedTour: string;
  freeExplore: string;
  resumeTour: string;
  previous: string;
  next: string;
  playTour: string;
  pauseTour: string;
  chapterLabel: string;
  audioSettings: string;
  narration: string;
  sfx: string;
  volume: string;
  playNarration: string;
  stopNarration: string;
  speechUnavailable: string;
  close: string;
  hudHideSidebars: string;
  hudShowSidebars: string;
  webglFallbackTitle: string;
  webglFallbackBody: string;
  cutawayPlaneLabel: string;
  notDocumented: string;
  partsCount: string;
  activeModeLabel: string;
  exportOfflineHtml: string;
  navSimulator: string;
  navAcademy: string;
  academyModuleBadge: string;
  academyTitle: string;
  academyModuleTitle: string;
  academyLessonsLabel: string;
  academyProgressLabel: string;
  academyCompletedBadge: string;
  academyMarkComplete: string;
  academyCompletedAction: string;
  academyPrevLesson: string;
  academyNextLesson: string;
  academyBackToAcademy: string;
  academyContextBanner: string;
  academyObjectives: string;
  academyVisualDemo: string;
  academyExplanation: string;
  academyComponents3D: string;
  academyInspectIn3D: string;
  academyIsolateIn3D: string;
  academyXrayHullIn3D: string;
  academyModeled3D: string;
  academySchematicOnly: string;
  academyTerminology: string;
  academyKnowledgeCheck: string;
  academyCheckAnswer: string;
  academyRetryQuiz: string;
  academyCorrect: string;
  academyIncorrect: string;
  academyQuizScore: string;
  academyPlay: string;
  academyPause: string;
  academyRestart: string;
  academyNextStage: string;
  academyConceptualNotice: string;
  academyPhase1Label: string;
  academyPhase2Label: string;
  academyPhase2ModuleTitle: string;
  academyPhase2ModuleBadge: string;
  academyOverallProgress: string;
  academyLessonSummary: string;
  academyReferences: string;
  academyExplode3D: string;
  academyCutaway3D: string;
  academySafetyBoundaryNote: string;
}

export const I18N: Record<Language, TranslationDictionary> = {
  en: {
    appTitle: 'T-90S 3D Teardown Simulator',
    vehicleTag: 'T-90S Export Configuration',
    variantNotice: 'Educational CAD Representation · T-90S Export Baseline',
    languageToggle: 'عربي',
    settings: 'Settings',
    assemblyTree: 'Assembly Hierarchy',
    searchAssemblies: 'Filter assemblies...',
    noMatches: 'No matching assemblies',
    inspector: 'Component Inspector',
    selectPromptTitle: 'Select a Vehicle Assembly',
    selectPromptBody:
      'Click any 3D component in the viewport or pick an assembly from the hierarchy tree to inspect its engineering overview, specifications, and mechanical relationships.',
    identification: 'Identification',
    componentId: 'Assembly ID',
    parentSubsystem: 'Parent Assembly',
    category: 'Category',
    rootAssembly: 'T-90S Vehicle Root',
    overview: 'Overview',
    mechanicalFunction: 'Mechanical Function',
    technicalSpecs: 'Technical Specifications',
    relationships: 'Mechanical Relationships',
    noRelationships: 'No external subsystem links mapped.',
    accuracyClassification: 'Accuracy Classification',
    accuracyLabels: {
      documented: 'DOCUMENTED',
      illustrative: 'ILLUSTRATIVE',
      approximate: 'APPROXIMATE',
      'variant-dependent': 'VARIANT-DEPENDENT',
      'not-documented': 'NOT DOCUMENTED',
    },
    actions: 'Inspection Actions',
    focusCamera: 'Focus Camera',
    inspect: 'Inspect',
    isolate: 'Isolate',
    exitIsolate: 'Restore All',
    xrayToggle: 'X-Ray Assembly',
    showRelationships: 'Show Relationships',
    hideRelationships: 'Hide Relationships',
    returnComplete: 'Return to Complete Vehicle',
    globalExplosion: 'Global Explosion',
    subsystemExplosion: 'Selected Subsystem',
    playExplosion: 'Play Explode',
    pauseExplosion: 'Pause',
    resetExplosion: 'Reset Explode',
    resetAll: 'Reset All',
    xrayMode: 'X-Ray',
    cutawayMode: 'Cutaway',
    isolateMode: 'Isolate',
    relationshipMode: 'Relationships',
    calloutsToggle: 'Callout Pins',
    autoFocusToggle: 'Auto-Focus on Select',
    cameraViews: 'Camera Views',
    resetCamera: 'Reset View',
    presets: {
      threeQuarter: '3/4 View',
      front: 'Front',
      rear: 'Rear',
      left: 'Left',
      right: 'Right',
      top: 'Top',
      bottom: 'Bottom',
      interior: 'Interior',
    },
    learningTimeline: 'Guided Learning Timeline',
    guidedTour: 'Guided Tour',
    freeExplore: 'Free Exploration',
    resumeTour: 'Resume Chapter',
    previous: 'Previous',
    next: 'Next',
    playTour: 'Auto Advance',
    pauseTour: 'Pause Tour',
    chapterLabel: 'Chapter',
    audioSettings: 'Audio & Narration',
    narration: 'Voice Narration',
    sfx: 'Interface SFX',
    volume: 'Volume',
    playNarration: 'Narrate',
    stopNarration: 'Stop',
    speechUnavailable: 'Browser speech synthesis unavailable or no matching voice pack installed.',
    close: 'Close',
    hudHideSidebars: 'Expand Viewport',
    hudShowSidebars: 'Show Panels',
    webglFallbackTitle: 'WebGL Viewport Unavailable',
    webglFallbackBody: 'A WebGL context could not be initialized on this browser.',
    cutawayPlaneLabel: 'Section Cut',
    notDocumented: 'Not documented',
    partsCount: 'sub-assemblies',
    activeModeLabel: 'Active Modes',
    exportOfflineHtml: 'Offline Ready',
    navSimulator: '3D Teardown Simulator',
    navAcademy: 'Technical Academy',
    academyModuleBadge: 'TECHNICAL ACADEMY → ENGINE & POWERTRAIN',
    academyTitle: 'Technical Academy',
    academyModuleTitle: 'Engine & Powertrain',
    academyLessonsLabel: 'Curriculum Lessons',
    academyProgressLabel: 'Module Progress',
    academyCompletedBadge: 'Completed',
    academyMarkComplete: 'Mark Lesson Complete',
    academyCompletedAction: 'Lesson Completed',
    academyPrevLesson: 'Previous Lesson',
    academyNextLesson: 'Next Lesson',
    academyBackToAcademy: 'Return to Technical Academy',
    academyContextBanner: 'Inspecting from Technical Academy',
    academyObjectives: 'Learning Objectives',
    academyVisualDemo: 'Interactive Technical Demonstration',
    academyExplanation: 'Engineering Explanation',
    academyComponents3D: 'Related 3D Vehicle Assemblies',
    academyInspectIn3D: 'Inspect in 3D',
    academyIsolateIn3D: 'Isolate in 3D',
    academyXrayHullIn3D: 'Open with Hull X-Ray',
    academyModeled3D: 'Modeled in 3D Tank',
    academySchematicOnly: 'Conceptual Schematic Only',
    academyTerminology: 'Key Bilingual Terminology',
    academyKnowledgeCheck: 'Knowledge Check',
    academyCheckAnswer: 'Verify Selection',
    academyRetryQuiz: 'Retry Question',
    academyCorrect: 'Correct',
    academyIncorrect: 'Review Concept',
    academyQuizScore: 'Lesson Quiz Score',
    academyPlay: 'Play',
    academyPause: 'Pause',
    academyRestart: 'Restart',
    academyNextStage: 'Next Stage',
    academyConceptualNotice: 'Conceptual educational visualization — undocumented internal pressures, clearances, and timing parameters are omitted.',
    academyPhase1Label: 'Phase 1 · Engine & Powertrain',
    academyPhase2Label: 'Phase 2 · Turret & Weapon Systems',
    academyPhase2ModuleTitle: 'Turret & Weapon Systems',
    academyPhase2ModuleBadge: 'TECHNICAL ACADEMY → TURRET & WEAPON SYSTEMS',
    academyOverallProgress: 'Academy Total',
    academyLessonSummary: 'Lesson Summary',
    academyReferences: 'Technical References & Verification Scope',
    academyExplode3D: 'Open Exploded 3D',
    academyCutaway3D: 'Open 3D Cutaway',
    academySafetyBoundaryNote: 'Educational architectural overview only — operational procedures, ballistic calculations, and handling instructions are intentionally omitted.',
  },
  ar: {
    appTitle: 'محاكي التفكيك ثلاثي الأبعاد T-90S',
    vehicleTag: 'نسخة التصدير T-90S',
    variantNotice: 'تمثيل هندسي تعليمي · التكوين القياسي لنسخة التصدير T-90S',
    languageToggle: 'EN',
    settings: 'الإعدادات',
    assemblyTree: 'شجرة المجموعات الهندسية',
    searchAssemblies: 'تصفية المكونات...',
    noMatches: 'لا توجد مكونات مطابقة',
    inspector: 'فاحص المكونات',
    selectPromptTitle: 'اختر مجموعة أو مكوناً',
    selectPromptBody:
      'انقر على أي مكون ثلاثي الأبعاد في ساحة العرض أو اختر مجموعة من القائمة الجانبية لعرض الوصف الهندسي، المواصفات الفنية، والعلاقات الميكانيكية.',
    identification: 'التعريف الهندسي',
    componentId: 'المعرف البرمجي',
    parentSubsystem: 'المجموعة الأم',
    category: 'التصنيف الفرعي',
    rootAssembly: 'الهيكل الكامل للمركبة T-90S',
    overview: 'نظرة عامة',
    mechanicalFunction: 'الوظيفة الميكانيكية',
    technicalSpecs: 'المواصفات الفنية',
    relationships: 'العلاقات الميكانيكية',
    noRelationships: 'لا توجد روابط مسجلة مع مجموعات أخرى.',
    accuracyClassification: 'تصنيف الدقة التوثيقية',
    accuracyLabels: {
      documented: 'موثق',
      illustrative: 'توضيحي',
      approximate: 'تقريبي',
      'variant-dependent': 'حسب التكوين',
      'not-documented': 'غير موثق',
    },
    actions: 'إجراءات الفحص',
    focusCamera: 'تركيز الكاميرا',
    inspect: 'فحص تفصيلي',
    isolate: 'عزل المجموعة',
    exitIsolate: 'استعادة الكل',
    xrayToggle: 'أشعة سينية للمجموعة',
    showRelationships: 'إظهار العلاقات',
    hideRelationships: 'إخفاء العلاقات',
    returnComplete: 'العودة إلى المركبة الكاملة',
    globalExplosion: 'التفكيك الشامل',
    subsystemExplosion: 'تفكيك المجموعة المحددة',
    playExplosion: 'تشغيل التفكيك',
    pauseExplosion: 'إيقاف مؤقت',
    resetExplosion: 'تصفير التفكيك',
    resetAll: 'إعادة ضبط الكل',
    xrayMode: 'الأشعة السينية',
    cutawayMode: 'القطع المقطعي',
    isolateMode: 'العزل',
    relationshipMode: 'العلاقات',
    calloutsToggle: 'دبابيس التسمية',
    autoFocusToggle: 'تركيز تلقائي عند التحديد',
    cameraViews: 'زوايا الكاميرا',
    resetCamera: 'إعادة ضبط المنظور',
    presets: {
      threeQuarter: 'منظور ثلاثي',
      front: 'أمام',
      rear: 'خلف',
      left: 'يسار',
      right: 'يمين',
      top: 'أعلى',
      bottom: 'أسفل',
      interior: 'الداخل',
    },
    learningTimeline: 'الخط الزمني للتعلم الموجه',
    guidedTour: 'جولة تعليمية',
    freeExplore: 'استكشاف حر',
    resumeTour: 'استئناف الفصل',
    previous: 'السابق',
    next: 'التالي',
    playTour: 'تشغيل تلقائي',
    pauseTour: 'إيقاف الجولة',
    chapterLabel: 'الفصل',
    audioSettings: 'إعدادات الصوت والسرد',
    narration: 'السرد الصوتي',
    sfx: 'المؤثرات الصوتية',
    volume: 'مستوى الصوت',
    playNarration: 'سرد صوتي',
    stopNarration: 'إيقاف',
    speechUnavailable: 'ميزة النطق الصوتي غير متوفرة أو لا توجد حزمة لغة عربية مثبتة.',
    close: 'إغلاق',
    hudHideSidebars: 'توسيع ساحة العرض',
    hudShowSidebars: 'إظهار اللوحات',
    webglFallbackTitle: 'تعذر تشغيل العرض ثلاثي الأبعاد',
    webglFallbackBody: 'لم يتمكن المتصفح من تهيئة سياق WebGL.',
    cutawayPlaneLabel: 'مستوى القطع',
    notDocumented: 'غير موثق',
    partsCount: 'مكونات فرعية',
    activeModeLabel: 'الأوضاع النشطة',
    exportOfflineHtml: 'جاهز دون اتصال',
    navSimulator: 'محاكي التفكيك ثلاثي الأبعاد',
    navAcademy: 'الأكاديمية التقنية',
    academyModuleBadge: 'الأكاديمية التقنية ← المحرك ومجموعة نقل الحركة',
    academyTitle: 'الأكاديمية التقنية',
    academyModuleTitle: 'المحرك ومجموعة نقل الحركة',
    academyLessonsLabel: 'دروس المنهج',
    academyProgressLabel: 'تقدم الوحدة',
    academyCompletedBadge: 'مكتمل',
    academyMarkComplete: 'تحديد الدرس كمكتمل',
    academyCompletedAction: 'تم إكمال الدرس',
    academyPrevLesson: 'الدرس السابق',
    academyNextLesson: 'الدرس التالي',
    academyBackToAcademy: 'العودة إلى الأكاديمية التقنية',
    academyContextBanner: 'معاينة مرتبطة بالأكاديمية التقنية',
    academyObjectives: 'أهداف التعلم',
    academyVisualDemo: 'العرض التقني التفاعلي',
    academyExplanation: 'الشرح الهندسي',
    academyComponents3D: 'المجموعات المرتبطة في النموذج ثلاثي الأبعاد',
    academyInspectIn3D: 'فحص في العرض ثلاثي الأبعاد',
    academyIsolateIn3D: 'عزل في العرض ثلاثي الأبعاد',
    academyXrayHullIn3D: 'عرض مع شفافية البدن',
    academyModeled3D: 'منمذج ثلاثي الأبعاد',
    academySchematicOnly: 'مخطط مفاهيمي توضيحي',
    academyTerminology: 'المصطلحات الفنية ثنائية اللغة',
    academyKnowledgeCheck: 'اختبار الفهم السريع',
    academyCheckAnswer: 'تحقق من الإجابة',
    academyRetryQuiz: 'إعادة المحاولة',
    academyCorrect: 'إجابة صحيحة',
    academyIncorrect: 'مراجعة المفهوم',
    academyQuizScore: 'نتيجة الاختبار',
    academyPlay: 'تشغيل',
    academyPause: 'إيقاف مؤقت',
    academyRestart: 'إعادة البدء',
    academyNextStage: 'المرحلة التالية',
    academyConceptualNotice: 'تمثيل تعليمي مفاهيمي — القيم الداخلية غير الموثقة مثل الضغوط والخلوصات وتوقيت الحقن غير مدرجة.',
    academyPhase1Label: 'المرحلة 1 · المحرك ونقل الحركة',
    academyPhase2Label: 'المرحلة 2 · البرج ومنظومات السلاح',
    academyPhase2ModuleTitle: 'البرج ومنظومات السلاح',
    academyPhase2ModuleBadge: 'الأكاديمية التقنية ← البرج ومنظومات السلاح',
    academyOverallProgress: 'إجمالي الأكاديمية',
    academyLessonSummary: 'ملخص الدرس',
    academyReferences: 'المراجع الفنية ونطاق التوثيق',
    academyExplode3D: 'فتح التفكيك ثلاثي الأبعاد',
    academyCutaway3D: 'فتح القطع ثلاثي الأبعاد',
    academySafetyBoundaryNote: 'عرض معماري تعليمي فقط — يتم استبعاد إجراءات التشغيل أو الحسابات الباليستية أو تعليمات التجهيز عمداً.',
  },
};
