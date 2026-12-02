import type { LearningChapter } from './types';

export const LEARNING_CHAPTERS: LearningChapter[] = [
  {
    id: 'ch-01',
    number: '01',
    titleEn: 'Exterior Overview',
    titleAr: 'النظرة العامة الخارجية',
    introEn:
      'Examine the complete T-90S export configuration silhouette: low-slung welded hull, sloped front glacis, low-profile welded turret, and 125 mm 2A46M series smoothbore main gun.',
    introAr:
      'استعرض المظهر الكامل لنسخة التصدير T-90S: بدن منخفض، صفيحة مقدمة شديدة الميل، برج ملحوم منخفض الارتفاع، ومدفع رئيسي أملس السبطانة عيار 125 ملم من سلسلة 2A46M.',
    keyTakeawayEn:
      'The welded-turret T-90S prioritizes a compact frontal silhouette (~2.23 m turret roof height) within an approx. 46.5-tonne combat weight envelope.',
    keyTakeawayAr:
      'تركز نسخة التصدير T-90S ذات البرج الملحوم على انخفاض البصمة الأمامية (ارتفاع سقف البرج ~2.23 م) ضمن وزن قتالي يقارب 46.5 طن.',
    focusAssemblyIds: ['hull', 'turret', 'main-gun'],
    primaryAssemblyId: 'turret',
    cameraPreset: 'threeQuarter',
    cameraPos: [5.4, 2.9, 6.2],
    cameraTarget: [0, 1.15, 0.4],
    explodeTarget: 0,
    xrayExterior: false,
    cutawayMode: false,
    isolateIds: null,
    relationshipMode: false,
  },
  {
    id: 'ch-02',
    number: '02',
    titleEn: 'Hull & Protection',
    titleAr: 'الهيكل والحماية الخارجية',
    introEn:
      'Inspect the welded steel chassis, sloped front glacis, modular Kontakt-5 ERA bricks, and side skirts protecting the upper track runs.',
    introAr:
      'افحص البدن الفولاذي الملحوم، وصفيحة المقدمة المائلة، ووحدات الحماية التفاعلية Kontakt-5، والتنانير الجانبية التي تغطي مسار الجنزير العلوي.',
    keyTakeawayEn:
      'External Kontakt-5 cassettes are bolted to modular hull brackets; exact internal composite layer schedules remain undocumented.',
    keyTakeawayAr:
      'تُثبت وحدات Kontakt-5 خارجياً على حوامل معيارية؛ بينما تبقى تفاصيل الطبقات المركبة الداخلية غير موثقة.',
    focusAssemblyIds: ['hull', 'hull-glacis', 'external-protection', 'hull-side-skirts'],
    primaryAssemblyId: 'external-protection',
    cameraPos: [3.6, 2.2, 5.2],
    cameraTarget: [0, 1.0, 1.7],
    explodeTarget: 0.35,
    xrayExterior: false,
    cutawayMode: false,
    isolateIds: null,
    relationshipMode: false,
  },
  {
    id: 'ch-03',
    number: '03',
    titleEn: 'Turret & External Equipment',
    titleAr: 'البرج والمعدات الخارجية',
    introEn:
      'Explore the welded polygonal turret shell, arrowhead Kontakt-5 wedges, 125 mm thermal-sleeved barrel, commander cupola, ESSA sight, and 902B smoke tubes.',
    introAr:
      'استكشف هيكل البرج الملحوم، والإسفينين الأماميين Kontakt-5، وسبطانة 125 ملم بالغلاف الحراري، وقبة القائد، ومنظار ESSA، وقواذف الدخان 902B.',
    keyTakeawayEn:
      'The export T-90S uses a welded turret shell rather than earlier cast turrets, mounting external observation and countermeasure pods.',
    keyTakeawayAr:
      'تعتمد نسخة التصدير T-90S على برج فولاذي ملحوم بدلاً من الأبراج المصبوبة الأقدم، مع حوامل خارجية للرصد والحماية.',
    focusAssemblyIds: ['turret', 'turret-shell', 'turret-era', 'main-gun', 'observation-equipment', 'commander-cupola', 'smoke-launchers'],
    primaryAssemblyId: 'turret',
    cameraPos: [3.4, 2.8, 3.8],
    cameraTarget: [0, 1.85, 0.5],
    explodeTarget: 0.25,
    xrayExterior: false,
    cutawayMode: false,
    isolateIds: null,
    relationshipMode: false,
  },
  {
    id: 'ch-04',
    number: '04',
    titleEn: 'Internal Crew Architecture',
    titleAr: 'مقصورة الطاقم الداخلية',
    introEn:
      'Switch into cutaway visualization to observe how the 3-person crew fits inside the compact envelope: driver forward centerline, gunner left, and commander right.',
    introAr:
      'انتقل إلى العرض المقطعي لملاحظة توزيع الطاقم المكون من 3 أفراد داخل الحيز المدمج: السائق في المقدمة الوسطى، والرامي يساراً، والقائد يميناً.',
    keyTakeawayEn:
      'Eliminating a dedicated human loader allows a smaller turret ring and lower silhouette, separated from the engine bay by an armored firewall.',
    keyTakeawayAr:
      'إلغاء فرد الملقم البشري يتيح تصغير حلقة البرج وخفض الارتفاع الكلي، مع عزل حجرة الطاقم عن المحرك بحاجز فاصل.',
    focusAssemblyIds: ['internal-crew', 'driver-station', 'gunner-station', 'commander-station', 'crew-bulkheads'],
    primaryAssemblyId: 'internal-crew',
    cameraPos: [3.6, 2.5, 3.2],
    cameraTarget: [0, 1.05, 0.65],
    explodeTarget: 0,
    xrayExterior: false,
    cutawayMode: true,
    isolateIds: null,
    relationshipMode: false,
  },
  {
    id: 'ch-05',
    number: '05',
    titleEn: 'Autoloader Representation',
    titleAr: 'تمثيل الملقم الآلي',
    introEn:
      'Inspect the floor-mounted 22-round AZ-184 carousel autoloader, vertical cassette hoist, and horizontal breech alignment beneath the turret basket.',
    introAr:
      'افحص صينية الملقم الآلي الدائرية AZ-184 المثبتة بالأرضية بسعة 22 طلقة، وذراع الرفع العمودي، ومحاذاتها مع مؤخرة المدفع أسفل سلة البرج.',
    keyTakeawayEn:
      'Two-piece 125 mm rounds sit horizontally around the hull floor ring, keeping ammunition weight centered and low inside the hull.',
    keyTakeawayAr:
      'تتموضع الذخيرة المجزأة أفقياً في حلقة أرضية البدن، مما يبقي مركز الكتلة منخفضاً ومتمركزاً داخل المركبة.',
    focusAssemblyIds: ['autoloader', 'autoloader-carousel', 'autoloader-hoist', 'gun-breech'],
    primaryAssemblyId: 'autoloader',
    cameraPos: [2.8, 2.3, 2.3],
    cameraTarget: [0, 0.95, 0.15],
    explodeTarget: 0.18,
    xrayExterior: true,
    cutawayMode: false,
    isolateIds: null,
    relationshipMode: false,
  },
  {
    id: 'ch-06',
    number: '06',
    titleEn: 'Engine & Powerpack',
    titleAr: 'المحرك ومجموعة القدرة',
    introEn:
      'Examine the transverse V-92S2 1,000 hp diesel engine, overhead centrifugal cooling fan & radiator, and rear planetary transmission driving the sprockets.',
    introAr:
      'افحص محرك الديزل العرضي V-92S2 بقدرة 1,000 حصان، والمروحة الطاردة والمشع العلويين، وناقل الحركة الكوكبي الخلفي الذي يدير عجلات الدفع.',
    keyTakeawayEn:
      'Mounting the V-12 engine transversely saves longitudinal hull length, leaving room for the compact planetary gearbox and rear final drives.',
    keyTakeawayAr:
      'يوفر التركيب العرضي للمحرك V-12 طولاً ثميناً في البدن، مما يفسح المجال لعلبة التروس الكوكبية والنقل النهائي في الخلف.',
    focusAssemblyIds: ['engine', 'transmission', 'cooling'],
    primaryAssemblyId: 'engine',
    cameraPos: [3.6, 2.6, -4.4],
    cameraTarget: [0, 1.0, -2.35],
    explodeTarget: 0.45,
    xrayExterior: false,
    cutawayMode: true,
    isolateIds: null,
    relationshipMode: false,
  },
  {
    id: 'ch-07',
    number: '07',
    titleEn: 'Running Gear & Suspension',
    titleAr: 'مجموعة الحركة والتعليق',
    introEn:
      'Study the 6 dual road wheels per side, front idlers, rear toothed drive sprockets, 3 return rollers, transverse torsion bars, and continuous articulated track belt.',
    introAr:
      'ادرس عجلات السير الست المزدوجة على كل جانب، وعجلات التوجيه الأمامية، وعجلات الدفع المسننة الخلفية، وبكرات الدعم، وقضبان الالتواء، وحزام الجنزير المتصل.',
    keyTakeawayEn:
      'Transverse torsion bars span the lower hull floor while hydraulic shock absorbers at stations 1, 2, and 6 damp vertical suspension motion.',
    keyTakeawayAr:
      'تمتد قضبان الالتواء عرضياً عبر أرضية البدن مع وجود مخمدات صدمات هيدروليكية في المحطات 1 و 2 و 6 لتخفيف الاهتزازات.',
    focusAssemblyIds: [
      'running-gear-left',
      'road-wheels',
      'suspension-left',
      'track-assemblies',
      'running-gear-right',
      'road-wheels-right',
      'suspension-right',
      'track-assemblies-right',
      'torsion-bars',
    ],
    primaryAssemblyId: 'running-gear-left',
    cameraPos: [4.6, 1.25, 0.8],
    cameraTarget: [0.8, 0.52, 0.2],
    explodeTarget: 0.3,
    xrayExterior: false,
    cutawayMode: false,
    isolateIds: null,
    relationshipMode: false,
  },
  {
    id: 'ch-08',
    number: '08',
    titleEn: 'Component Relationships',
    titleAr: 'العلاقات الميكانيكية بين المكونات',
    introEn:
      'Visualize active mechanical linkages between assemblies: how the V-92S2 engine drives the planetary transmission, cooling deck, and rear track sprockets.',
    introAr:
      'شاهد الروابط الميكانيكية النشطة بين المجموعات: كيف ينقل المحرك V-92S2 القدرة إلى ناقل الحركة الكوكبي ومنظومة التبريد وعجلات الدفع الخلفية.',
    keyTakeawayEn:
      'Every subsystem depends on adjacent structural and mechanical interfaces—selecting any component highlights its live dependency graph.',
    keyTakeawayAr:
      'يعتمد كل نظام فرعي على الواجهات الهيكلية والميكانيكية المجاورة؛ اختيار أي مكون يبرز شبكة علاقاته الفورية.',
    focusAssemblyIds: ['transmission', 'engine', 'cooling', 'running-gear-left', 'running-gear-right'],
    primaryAssemblyId: 'transmission',
    cameraPos: [4.9, 3.0, -4.6],
    cameraTarget: [0, 0.9, -1.7],
    explodeTarget: 0.4,
    xrayExterior: true,
    cutawayMode: false,
    isolateIds: null,
    relationshipMode: true,
  },
  {
    id: 'ch-09',
    number: '09',
    titleEn: 'Complete Vehicle Inspection',
    titleAr: 'الفحص الشامل للمركبة الكاملة',
    introEn:
      'Observe the full exploded assembly of the T-90S export configuration. Drag the explosion slider, toggle X-Ray or Cutaway, and inspect any assembly freely.',
    introAr:
      'شاهد التفكيك الهندسي الشامل لنسخة التصدير T-90S. حرّك شريط التفكيك، بدّل بين الأشعة السينية والقطع المقطعي، وافحص أي مجموعة بحرية.',
    keyTakeawayEn:
      'You can exit or resume the guided timeline at any moment without losing your inspection focus, explosion progress, or language mode.',
    keyTakeawayAr:
      'يمكنك الخروج من الجولة أو استئنافها في أي وقت دون فقدان زاوية الفحص أو نسبة التفكيك أو اللغة المختارة.',
    focusAssemblyIds: ['hull', 'turret', 'autoloader', 'engine', 'running-gear-left', 'running-gear-right'],
    primaryAssemblyId: 'hull',
    cameraPos: [7.8, 4.1, 8.2],
    cameraTarget: [0, 1.45, 0.2],
    explodeTarget: 0.85,
    xrayExterior: false,
    cutawayMode: false,
    isolateIds: null,
    relationshipMode: false,
  },
];
