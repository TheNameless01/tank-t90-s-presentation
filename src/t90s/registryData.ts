import type { AssemblyMetadata, SubsystemCategory } from './types';

export const SUBSYSTEM_CATEGORIES: SubsystemCategory[] = [
  {
    id: 'cat-hull',
    nameEn: '01. Hull & Protection',
    nameAr: '01. الهيكل والحماية الخارجية',
    assemblyIds: [
      'hull',
      'hull-glacis',
      'hull-roof',
      'hull-side-skirts',
      'external-protection',
      'hull-rear-equipment',
    ],
  },
  {
    id: 'cat-turret',
    nameEn: '02. Turret & External Systems',
    nameAr: '02. البرج والمعدات الخارجية',
    assemblyIds: [
      'turret',
      'turret-shell',
      'main-gun',
      'turret-era',
      'commander-cupola',
      'observation-equipment',
      'smoke-launchers',
    ],
  },
  {
    id: 'cat-crew',
    nameEn: '03. Internal Crew Architecture',
    nameAr: '03. مقصورة الطاقم الداخلية',
    assemblyIds: [
      'internal-crew',
      'driver-station',
      'gunner-station',
      'commander-station',
      'crew-bulkheads',
    ],
  },
  {
    id: 'cat-autoloader',
    nameEn: '04. Autoloader & Breech',
    nameAr: '04. الملقم الآلي ومؤخرة المدفع',
    assemblyIds: [
      'autoloader',
      'autoloader-carousel',
      'autoloader-hoist',
      'gun-breech',
    ],
  },
  {
    id: 'cat-powerpack',
    nameEn: '05. Engine & Powerpack',
    nameAr: '05. المحرك ومجموعة القدرة',
    assemblyIds: ['engine', 'transmission', 'cooling'],
  },
  {
    id: 'cat-running-gear',
    nameEn: '06. Running Gear & Suspension',
    nameAr: '06. مجموعة الحركة والتعليق',
    assemblyIds: [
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
  },
];

export const ASSEMBLY_METADATA: AssemblyMetadata[] = [
  // =========================================================================
  // 01. HULL & PROTECTION
  // =========================================================================
  {
    id: 'hull',
    parentId: null,
    categoryId: 'cat-hull',
    nameEn: 'Lower & Main Hull Chassis',
    nameAr: 'الهيكل الرئيسي والبدن السفلي',
    overviewEn:
      'The welded steel hull tub forms the structural spine of the T-90S, housing the driver forward, the fighting compartment amidships, and the transverse powerpack aft.',
    overviewAr:
      'يشكّل بدن الفولاذ الملحوم العمود الفقري الهيكلي للدبابة T-90S، حيث يضم مقصورة السائق في المقدمة، ومقصورة القتال في المنتصف، ومجموعة القدرة العرضية في المؤخرة.',
    functionEn:
      'Supports the turret ring bearing, anchors torsion-bar suspension housings along the lower sides, and isolates crew spaces from the rear engine bay via an armored firewall bulkhead.',
    functionAr:
      'يحمل حلقة ارتكاز البرج، ويثبت أذرع التعليق الالتوائية على الجانبين السفليين، ويفصل حيز الطاقم عن حجرة المحرك الخلفية عبر حاجز مدرع.',
    accuracy: 'documented',
    accuracyNoteEn: 'Overall hull layout and external proportions are documented; internal plate alloys and layer schedules are not documented.',
    accuracyNoteAr: 'التصميم العام للبدن وأبعاده الخارجية موثقة؛ أما السبائك الداخلية وتفاصيل الطبقات فغير موثقة.',
    specs: [
      { labelEn: 'Hull Length', labelAr: 'طول البدن', valueEn: 'approx. 6.86 m', valueAr: 'نحو 6.86 م', isDocumented: true },
      { labelEn: 'Combat Weight (Total Vehicle)', labelAr: 'الوزن القتالي الإجمالي', valueEn: 'approx. 46.5 tonnes (fitment dependent)', valueAr: 'نحو 46.5 طن (حسب التجهيز)', isDocumented: true },
      { labelEn: 'Ground Clearance', labelAr: 'الخلوص الأرضي', valueEn: 'approx. 0.47 m', valueAr: 'نحو 0.47 م', isDocumented: true },
      { labelEn: 'Internal Alloy Composition', labelAr: 'تركيب السبائك الداخلية', valueEn: 'Not documented', valueAr: 'غير موثق', isDocumented: false },
    ],
    relations: [
      { targetId: 'turret', relationEn: 'Supports turret ring rotation bearing', relationAr: 'يدعم حلقة دوران البرج' },
      { targetId: 'running-gear-left', relationEn: 'Anchors left suspension & final drive', relationAr: 'يثبت نظام التعليق الأيسر والنقل النهائي' },
      { targetId: 'running-gear-right', relationEn: 'Anchors right suspension & final drive', relationAr: 'يثبت نظام التعليق الأيمن والنقل النهائي' },
      { targetId: 'engine', relationEn: 'Encloses transverse rear engine bay', relationAr: 'يحتوي حجرة المحرك الخلفية العرضية' },
    ],
    explodeVec: [0, -0.35, 0],
    calloutOffset: [0, 0.85, 0.4],
    isExteriorShell: true,
  },
  {
    id: 'hull-glacis',
    parentId: 'hull',
    categoryId: 'cat-hull',
    nameEn: 'Sloped Front Glacis Assembly',
    nameAr: 'صفيحة المقدمة المائلة (الغلاسيس)',
    overviewEn:
      'Steeply sloped upper and lower front hull plates shaped to form the characteristic low-profile T-90S bow.',
    overviewAr:
      'ألواح المقدمة العلوية والسفلية شديدة الميل التي تمنح مقدمة الدبابة T-90S مظهرها المنخفض المميز.',
    functionEn:
      'Provides primary frontal structural enclosure, houses the driver periscope recess, and serves as the mounting substrate for frontal ERA modules and tow shackles.',
    functionAr:
      'يوفر الإغلاق الهيكلي الأمامي، ويضم تجويف مناظير السائق، ويعمل كقاعدة تثبيت لوحدات الحماية التفاعلية الأمامية وخطافات السحب.',
    accuracy: 'illustrative',
    accuracyNoteEn: 'Exterior slope geometry is documented; simplified single-solid representation does not depict classified composite cavity layers.',
    accuracyNoteAr: 'الميل الخارجي موثق؛ التمثيل الهندسي المبسط لا يعكس طبقات التدريع المركب غير الموثقة.',
    specs: [
      { labelEn: 'Configuration', labelAr: 'التكوين', valueEn: 'Composite glacis + ERA mountings', valueAr: 'مقدمة مركبة + قواعد تثبيت ERA', isDocumented: true },
      { labelEn: 'Exact Composite Layer Thickness', labelAr: 'سماكة الطبقات المركبة الدقيقة', valueEn: 'Not documented', valueAr: 'غير موثق', isDocumented: false },
    ],
    relations: [
      { targetId: 'external-protection', relationEn: 'Carries frontal Kontakt-5 ERA bricks', relationAr: 'يحمل وحدات الحماية التفاعلية Kontakt-5 الأمامية' },
      { targetId: 'driver-station', relationEn: 'Protects forward driver compartment', relationAr: 'يحمي مقصورة السائق الأمامية' },
    ],
    explodeVec: [0, 0.25, 1.45],
    calloutOffset: [0, 1.15, 2.75],
    isExteriorShell: true,
  },
  {
    id: 'hull-roof',
    parentId: 'hull',
    categoryId: 'cat-hull',
    nameEn: 'Hull Roof & Engine Deck Panels',
    nameAr: 'سقف البدن وأغطية حجرة المحرك',
    overviewEn:
      'Upper horizontal hull deck spanning the driver hatch forward and the removable louvered cooling/engine access panels aft.',
    overviewAr:
      'السطح العلوي الأفقي للبدن الذي يمتد من كوة السائق في المقدمة إلى أغطية التهوية والمحرك القابلة للفتح في المؤخرة.',
    functionEn:
      'Seals the fighting and powerpack compartments, allows air intake and radiator exhaust through louvered grilles, and provides crew/maintenance entry.',
    functionAr:
      'يغلق حجرتي القتال والمحرك، ويسمح بسحب الهواء وطرد حرارة المبرد عبر فتحات التهوية الشبكية، ويوفر مداخل للطاقم والصيانة.',
    accuracy: 'documented',
    accuracyNoteEn: 'External hatch placement and rear radiator louver layout reflect documented T-90S configuration.',
    accuracyNoteAr: 'مواضع الكوات وفتحات تبريد المحرك الخلفية تعكس التكوين الموثق للدبابة T-90S.',
    specs: [
      { labelEn: 'Forward Access', labelAr: 'المدخل الأمامي', valueEn: 'Sliding/pivoting driver hatch', valueAr: 'كوة سائق منزلقة/محورية', isDocumented: true },
      { labelEn: 'Rear Access', labelAr: 'المدخل الخلفي', valueEn: 'Hinged louvered radiator deck', valueAr: 'غطاء مبرد خلفي مفصلي بشبكة تهوية', isDocumented: true },
      { labelEn: 'Plate Hardness Grade', labelAr: 'درجة صلابة اللوح', valueEn: 'Not documented', valueAr: 'غير موثق', isDocumented: false },
    ],
    relations: [
      { targetId: 'cooling', relationEn: 'Houses radiator airflow louvers above cooling fan', relationAr: 'يضم فتحات تدفق الهواء فوق مروحة التبريد' },
      { targetId: 'driver-station', relationEn: 'Provides driver entry hatch and periscope bezel', relationAr: 'يوفر كوة دخول السائق وإطار المناظير' },
    ],
    explodeVec: [0, 1.85, 0],
    calloutOffset: [0, 1.58, -1.9],
    isExteriorShell: true,
    hideInCutaway: true,
  },
  {
    id: 'hull-side-skirts',
    parentId: 'hull',
    categoryId: 'cat-hull',
    nameEn: 'Side Skirts & Fender Assemblies',
    nameAr: 'التنانير الجانبية والرفارف',
    overviewEn:
      'Full-length rubber-fabric and armored forward skirt panels flanking the upper track runs on both sides.',
    overviewAr:
      'ألواح الحماية الجانبية المطاطية والمدرعة التي تغطي الجزء العلوي من الجنزير على كلا الجانبين.',
    functionEn:
      'Reduces dust signature from the upper track run and integrates forward armored ERA side modules covering the crew compartment flanks.',
    functionAr:
      'تقلل من إثارة الغبار عن المسار العلوي للجنزير وتندمج مع وحدات الحماية الجانبية الأمامية لحماية أجناب مقصورة الطاقم.',
    accuracy: 'documented',
    accuracyNoteEn: 'External segmented skirt silhouette is documented for T-90S; exact elastomer compound is not documented.',
    accuracyNoteAr: 'التصميم الخارجي المجزأ للتنانير الجانبية موثق؛ أما التركيب المطاطي الدقيق فغير موثق.',
    specs: [
      { labelEn: 'Width Across Skirts', labelAr: 'العرض مع التنانير', valueEn: 'approx. 3.78 m', valueAr: 'نحو 3.78 م', isDocumented: true },
      { labelEn: 'Forward Panels', labelAr: 'الألواح الأمامية', valueEn: '3 ERA-equipped armored panels/side (typical)', valueAr: '3 ألواح أمامية مزودة بـ ERA لكل جانب (قياسي)', isDocumented: true },
      { labelEn: 'Elastomer Spec', labelAr: 'مواصفة المطاط', valueEn: 'Not documented', valueAr: 'غير موثق', isDocumented: false },
    ],
    relations: [
      { targetId: 'running-gear-left', relationEn: 'Shields upper left track run', relationAr: 'يغطي المسار العلوي للجنزير الأيسر' },
      { targetId: 'running-gear-right', relationEn: 'Shields upper right track run', relationAr: 'يغطي المسار العلوي للجنزير الأيمن' },
    ],
    explodeVec: [0, 0.25, 0],
    calloutOffset: [1.85, 0.95, 0.2],
    isExteriorShell: true,
    hideInCutaway: true,
  },
  {
    id: 'external-protection',
    parentId: 'hull',
    categoryId: 'cat-hull',
    nameEn: 'Hull Glacis Kontakt-5 ERA Array',
    nameAr: 'مصفوفة الحماية التفاعلية الأمامية Kontakt-5',
    overviewEn:
      'Segmented external Explosive Reactive Armor (ERA) blocks mounted across the upper glacis and forward side panels.',
    overviewAr:
      'وحدات الحماية التفاعلية المتفجرة الخارجية المثبتة بشكل مجزأ على الصفيحة الأمامية المائلة والألواح الجانبية الأمامية.',
    functionEn:
      'External modular protection tiles bolted to hull mounting brackets. Visual geometry is simplified and does not depict internal energetic elements.',
    functionAr:
      'بلاطات حماية خارجية معيارية مثبتة على حوامل البدن. الهندسة المعروضة توضيحية ولا تمثل التكوين الداخلي للمكونات.',
    accuracy: 'illustrative',
    accuracyNoteEn: 'External block count and stepped arrangement reflect documented T-90S glacis ERA layout; internal construction is not documented.',
    accuracyNoteAr: 'توزيع الوحدات الخارجي المتدرج يعكس تكوين T-90S الموثق؛ أما التركيب الداخلي فغير موثق.',
    specs: [
      { labelEn: 'System Designation', labelAr: 'تسمية المنظومة', valueEn: 'Kontakt-5 (Export)', valueAr: 'كونتاكت-5 (نسخة التصدير)', isDocumented: true },
      { labelEn: 'Mounting', labelAr: 'التثبيت', valueEn: 'Modular bolted external cassettes', valueAr: 'وحدات خارجية مثبتة بمسامير', isDocumented: true },
      { labelEn: 'Internal Energetic Spec', labelAr: 'المواصفات الداخلية', valueEn: 'Not documented', valueAr: 'غير موثق', isDocumented: false },
    ],
    relations: [
      { targetId: 'hull-glacis', relationEn: 'Mounted onto front glacis structural brackets', relationAr: 'مثبتة على حوامل الصفيحة الأمامية' },
      { targetId: 'turret-era', relationEn: 'Complements turret wedge ERA coverage', relationAr: 'تكمل تغطية الحماية التفاعلية على البرج' },
    ],
    explodeVec: [0, 0.65, 1.95],
    calloutOffset: [-0.6, 1.32, 2.85],
    isExteriorShell: true,
  },
  {
    id: 'hull-rear-equipment',
    parentId: 'hull',
    categoryId: 'cat-hull',
    nameEn: 'Rear Fuel Drums & Unditching Beam',
    nameAr: 'براميل الوقود الخلفية وعارضة الانتشال',
    overviewEn:
      'Twin external 200-liter cylindrical auxiliary fuel drums and a heavy wooden/steel unditching log mounted across the stern plate.',
    overviewAr:
      'برميلا وقود إضافيان أسطوانيان سعة 200 لتر وعارضة انتشال خشبية/فولاذية ثقيلة مثبتة على اللوح الخلفي.',
    functionEn:
      'Extends road-march operational range via jettisonable external drums and provides self-recovery traction under soft-ground tracks.',
    functionAr:
      'تزيد البراميل من مدى السير ويمكن التخلص منها عند الحاجة، بينما تستخدم العارضة للمساعدة في استخراج المركبة من التربة اللينة.',
    accuracy: 'documented',
    accuracyNoteEn: 'Standard external T-90S stern stowage configuration.',
    accuracyNoteAr: 'التكوين القياسي الموثق للمعدات الخلفية في T-90S.',
    specs: [
      { labelEn: 'External Drums', labelAr: 'براميل الوقود الخارجية', valueEn: '2 × 200 L auxiliary drums', valueAr: '2 × 200 لتر وقود إضافي', isDocumented: true },
      { labelEn: 'Recovery Beam', labelAr: 'عارضة الانتشال', valueEn: '1 × rear-mounted unditching beam', valueAr: 'عارضة انتشال خلفية', isDocumented: true },
    ],
    relations: [
      { targetId: 'hull', relationEn: 'Attached to rear hull towing & bracket frame', relationAr: 'مثبتة على الإطار الخلفي للبدن' },
      { targetId: 'engine', relationEn: 'Supplies external auxiliary fuel feed lines', relationAr: 'تغذي خطوط الوقود الإضافية للمحرك' },
    ],
    explodeVec: [0, 0.35, -1.6],
    calloutOffset: [0.85, 1.25, -3.55],
    isExteriorShell: false,
  },

  // =========================================================================
  // 02. TURRET & EXTERNAL SYSTEMS
  // =========================================================================
  {
    id: 'turret',
    parentId: null,
    categoryId: 'cat-turret',
    nameEn: 'Welded Turret Assembly',
    nameAr: 'مجموعة البرج الملحوم',
    overviewEn:
      'Complete rotating turret assembly representing the welded-turret T-90S export production configuration (later batches switched from the earliest cast turrets to an angular welded structure).',
    overviewAr:
      'مجموعة البرج الدوار الكاملة الممثلة لنسخة التصدير T-90S ذات البرج الملحوم (اعتمدت الدفعات اللاحقة هيكلاً فولاذياً ملحوم الزوايا بدلاً من الأبراج المصبوبة الأقدم).',
    functionEn:
      'Houses the main 125 mm gun mount, commander and gunner optical stations, external ERA wedges, and smoke countermeasures on a 360° ball-bearing race.',
    functionAr:
      'يحتضن المدفع الرئيسي عيار 125 ملم، ومحطتي القائد والرامي البصريتين، ووحدات الحماية التفاعلية، وقواذف الدخان على مسار دوران 360 درجة.',
    accuracy: 'documented',
    accuracyNoteEn: 'Welded T-90S turret exterior silhouette and equipment placement are documented for welded-turret export builds; internal cavity armor layering is not documented.',
    accuracyNoteAr: 'الشكل الخارجي للبرج الملحوم وتوزيع المعدات موثقان لنسخ التصدير ذات البرج الملحوم؛ أما طبقات التدريع الداخلية فغير موثقة.',
    specs: [
      { labelEn: 'Turret Construction', labelAr: 'تصنيع البرج', valueEn: 'Welded rolled steel with composite cavities (welded-turret T-90S)', valueAr: 'فولاذ مدلفن ملحوم مع تجاويف مركبة (نسخة البرج الملحوم)', isDocumented: true },
      { labelEn: 'Vehicle Height (Turret Roof)', labelAr: 'ارتفاع المركبة (سقف البرج)', valueEn: 'approx. 2.23 m', valueAr: 'نحو 2.23 م', isDocumented: true },
      { labelEn: 'Traverse Range', labelAr: 'نطاق الدوران', valueEn: '360° continuous', valueAr: '360 درجة مستمر', isDocumented: true },
      { labelEn: 'Internal Cavity Spec', labelAr: 'مواصفة التجويف الداخلي', valueEn: 'Not documented', valueAr: 'غير موثق', isDocumented: false },
    ],
    relations: [
      { targetId: 'hull', relationEn: 'Mounts onto hull turret ring bearing', relationAr: 'يرتكز على حلقة البرج في البدن' },
      { targetId: 'main-gun', relationEn: 'Supports trunnion cradle for 125 mm cannon', relationAr: 'يحمل مرتكزات المدفع عيار 125 ملم' },
      { targetId: 'autoloader', relationEn: 'Aligns breech with hull autoloader hoist', relationAr: 'يحاذي المؤخرة مع رافعة الملقم الآلي' },
    ],
    explodeVec: [0, 1.75, 0],
    calloutOffset: [0, 2.35, 0.2],
  },
  {
    id: 'turret-shell',
    parentId: 'turret',
    categoryId: 'cat-turret',
    nameEn: 'Welded Turret Armor Shell',
    nameAr: 'الهيكل المدرع الملحوم للبرج',
    overviewEn:
      'Main welded polygonal turret body with angled frontal armor cheeks, rear stowage bustle, and deep-wading snorkel tube strapped aft.',
    overviewAr:
      'جسم البرج المضلع الملحوم مع الخدود الأمامية المائلة، وصندوق التخزين الخلفي، وأنبوب الغوص العميق المثبت في الخلف.',
    functionEn:
      'Provides structural enclosure for the upper crew stations and gun trunnions while supporting roof-mounted sighting and hatch assemblies.',
    functionAr:
      'يوفر الإغلاق الهيكلي لمحطتي الطاقم العلويتين ومرتكزات المدفع، مع حمل أنظمة الرصد والكوات العلوية.',
    accuracy: 'illustrative',
    accuracyNoteEn: 'Outer welded profile reflects T-90S geometry; internal wall thicknesses are not documented.',
    accuracyNoteAr: 'المحيط الخارجي يعكس هندسة T-90S الملحومة؛ سماكات الجدران الداخلية غير موثقة.',
    specs: [
      { labelEn: 'Structure Type', labelAr: 'نوع البنية', valueEn: 'Welded polygonal turret', valueAr: 'برج مضلع ملحوم', isDocumented: true },
      { labelEn: 'Rear Stowage', labelAr: 'التخزين الخلفي', valueEn: 'Bustle rack & wading snorkel tube', valueAr: 'سلة خلفية وأنبوب غوص عميق', isDocumented: true },
      { labelEn: 'Armor Cavity Composition', labelAr: 'تكوين تجويف الدرع', valueEn: 'Not documented', valueAr: 'غير موثق', isDocumented: false },
    ],
    relations: [
      { targetId: 'turret-era', relationEn: 'Supports arrowhead Kontakt-5 cheek wedges', relationAr: 'يحمل إسفيني Kontakt-5 الأماميين' },
      { targetId: 'gunner-station', relationEn: 'Encloses gunner seat and sight linkage', relationAr: 'يحتوي مقعد الرامي ووصلات التسديد' },
    ],
    explodeVec: [0, 0.35, 0],
    calloutOffset: [1.1, 2.05, -0.4],
    isExteriorShell: true,
  },
  {
    id: 'main-gun',
    parentId: 'turret',
    categoryId: 'cat-turret',
    nameEn: '125 mm 2A46M Series Main Gun Assembly',
    nameAr: 'مدفع 125 ملم أملس السبطانة (سلسلة 2A46M)',
    overviewEn:
      'External barrel assembly of the 125 mm smoothbore main gun (baseline 2A46M on standard T-90S, or 2A46M-5 on later upgraded batches) featuring armored mantlet, multi-section thermal shroud, central bore evacuator, and muzzle reference mast.',
    overviewAr:
      'مجموعة السبطانة الخارجية للمدفع أملس السبطانة عيار 125 ملم (طراز 2A46M القياسي في T-90S أو 2A46M-5 في الدفعات المحدثة اللاحقة)، وتشمل الدرع الواقي، والغلاف الحراري المجزأ، ومفرغ الغازات الوسطي، ومرجع الفوهة.',
    functionEn:
      'Thermal shroud minimizes barrel droop from uneven solar/wind heating; the central bore evacuator clears residual propellant gases after cycling.',
    functionAr:
      'يقلل الغلاف الحراري من انحناء السبطانة نتيجة التمدد الحراري غير المتساوي، بينما يطرد مفرغ الغازات الوسطي نواتج الاحتراق المتبقية.',
    accuracy: 'documented',
    accuracyNoteEn: 'External barrel sections, bore evacuator position, and muzzle reference sensor match documented 2A46M series layout. No firing behavior is modeled.',
    accuracyNoteAr: 'أقسام السبطانة ومفرغ الغازات ومستشعر الفوهة تطابق التصميم الموثق لسلسلة 2A46M. لا يتم نمذجة أي إطلاق.',
    specs: [
      { labelEn: 'Caliber / Model', labelAr: 'العيار والطراز', valueEn: '125 mm 2A46M (2A46M-5 on later upgrades)', valueAr: '125 ملم 2A46M (أو 2A46M-5 بالترقيات اللاحقة)', isDocumented: true },
      { labelEn: 'Overall Vehicle Length (Gun Fwd)', labelAr: 'الطول الكلي مع المدفع للأمام', valueEn: 'approx. 9.53 m', valueAr: 'نحو 9.53 م', isDocumented: true },
      { labelEn: 'Thermal Sleeve', labelAr: 'الغلاف الحراري', valueEn: 'Multi-section insulated shroud (4 segments)', valueAr: 'غلاف عازل مجزأ (4 مقاطع)', isDocumented: true },
      { labelEn: 'Barrel Alloy / Metallurgy', labelAr: 'تفاصيل السبائك المعدنية', valueEn: 'Not documented', valueAr: 'غير موثق', isDocumented: false },
    ],
    relations: [
      { targetId: 'gun-breech', relationEn: 'Connects externally to trunnion cradle & breech', relationAr: 'يتصل ميكانيكياً بمؤخرة المدفع والمرتكز' },
      { targetId: 'turret-shell', relationEn: 'Pivots in elevation at turret mantlet', relationAr: 'يتمحور عمودياً عند فتحة الدرع الأمامي للبرج' },
    ],
    explodeVec: [0, 0.25, 2.1],
    calloutOffset: [0, 1.95, 3.85],
  },
  {
    id: 'turret-era',
    parentId: 'turret',
    categoryId: 'cat-turret',
    nameEn: 'Turret Arrowhead Kontakt-5 ERA',
    nameAr: 'إسفين الحماية التفاعلية على البرج Kontakt-5',
    overviewEn:
      'Distinctive clamshell-angled Kontakt-5 ERA wedges flanking the main gun mantlet, paired with roof ERA blocks.',
    overviewAr:
      'الوحدات الإسفينية المائلة المميزة لمنظومة Kontakt-5 على جانبي المدفع، إلى جانب وحدات السقف الأمامية.',
    functionEn:
      'Forms the signature arrowhead frontal profile of the T-90S turret via bolted external protective cassettes.',
    functionAr:
      'تشكّل المظهر الإسفيني الأمامي المميز لبرج T-90S عبر حزم حماية خارجية مثبتة ميكانيكياً.',
    accuracy: 'illustrative',
    accuracyNoteEn: 'External wedge geometry is documented; internal reactive element design is not documented.',
    accuracyNoteAr: 'الشكل الإسفيني الخارجي موثق؛ التصميم الداخلي للعناصر التفاعلية غير موثق.',
    specs: [
      { labelEn: 'ERA Suite', labelAr: 'منظومة الحماية', valueEn: 'Kontakt-5 wedge array', valueAr: 'مصفوفة إسفينية Kontakt-5', isDocumented: true },
      { labelEn: 'Internal Casing Thickness', labelAr: 'سماكة الغلاف الداخلي', valueEn: 'Not documented', valueAr: 'غير موثق', isDocumented: false },
    ],
    relations: [
      { targetId: 'turret-shell', relationEn: 'Bolted onto forward turret cheek brackets', relationAr: 'مثبتة على حوامل خدي البرج الأماميين' },
      { targetId: 'external-protection', relationEn: 'Shares modular Kontakt-5 family with hull glacis', relationAr: 'تشترك في نفس العائلة التفاعلية مع مقدمة البدن' },
    ],
    explodeVec: [0, 0.45, 1.35],
    calloutOffset: [-0.95, 1.95, 1.35],
    isExteriorShell: true,
  },
  {
    id: 'commander-cupola',
    parentId: 'turret',
    categoryId: 'cat-turret',
    nameEn: 'Commander Cupola & 12.7 mm Mount',
    nameAr: 'قبة القائد ومنصة الرشاش 12.7 ملم',
    overviewEn:
      'Rotating commander cupola on the right side of the turret roof featuring periscopic vision blocks, hatch, and roof-mounted 12.7 mm NSVT/Kord machine gun cradle.',
    overviewAr:
      'قبة القائد الدوارة على الجانب الأيمن من سقف البرج، وتضم مناظير الرؤية المحيطية والكوة ومنصة الرشاش الثقيل 12.7 ملم.',
    functionEn:
      'Provides 360° direct optical observation for the commander and mounts the stabilized/pintle roof 12.7 mm secondary weapon.',
    functionAr:
      'توفر مراقبة بصرية محيطية 360 درجة للقائد وتحمل منصة السلاح الثانوي عيار 12.7 ملم على السقف.',
    accuracy: 'documented',
    accuracyNoteEn: 'Cupola placement and 12.7 mm mount silhouette reflect documented T-90S configuration.',
    accuracyNoteAr: 'موضع القبة ومنصة الرشاش 12.7 ملم يعكسان التكوين الموثق لـ T-90S.',
    specs: [
      { labelEn: 'Secondary Roof Armament', labelAr: 'تسليح السقف الثانوي', valueEn: '12.7 mm NSVT / Kord HMG (batch dependent)', valueAr: 'رشاش ثقيل 12.7 ملم NSVT / Kord (حسب الدفعة)', isDocumented: true },
      { labelEn: 'Traverse', labelAr: 'الدوران', valueEn: 'Independent cupola ring', valueAr: 'حلقة قبة مستقلة الدوران', isDocumented: true },
    ],
    relations: [
      { targetId: 'commander-station', relationEn: 'Provides direct overhead hatch and vision blocks', relationAr: 'توفر فتحة الخروج والمناظير المباشرة للقائد' },
      { targetId: 'observation-equipment', relationEn: 'Integrates with commander day/night sight', relationAr: 'تتكامل مع منظار القائد النهاري/الليلي' },
    ],
    explodeVec: [-0.55, 1.35, -0.15],
    calloutOffset: [-0.55, 2.55, -0.1],
  },
  {
    id: 'observation-equipment',
    parentId: 'turret',
    categoryId: 'cat-turret',
    nameEn: 'Observation, Sights & Electro-Optical Suite',
    nameAr: 'أنظمة الرصد والمناظير والمنظومة الكهروبصرية',
    overviewEn:
      'Includes the gunner Essa thermal sight housing, 1G46 periscopic day sight, commander TKN-4S sight, laser warning receivers, and baseline T-90S TShU-1-7 IR dazzler housings.',
    overviewAr:
      'تشمل حاضنة المنظار الحراري للرامي (Essa)، والمنظار النهاري البيريسكوبي 1G46، ومنظار القائد TKN-4S، ومستشعرات الليزر، وحاضنات التضليل الحراري TShU-1-7 في النسخة القياسية.',
    functionEn:
      'Provides day/thermal observation and range measurement for commander and gunner. Note: later export sub-batches (e.g. upgraded Bhishma) replaced the IR dazzler pods with additional ERA blocks.',
    functionAr:
      'توفر الرصد النهاري والحراري وقياس المدى للقائد والرامي. ملاحظة: بعض الدفعات التصديرية اللاحقة استبدلت حاضنات الأشعة تحت الحمراء بوحدات ERA إضافية.',
    accuracy: 'documented',
    accuracyNoteEn: 'External optical housings reflect documented T-90S export configuration; internal optical/laser electronics are not documented.',
    accuracyNoteAr: 'الأغلفة البصرية الخارجية تعكس تكوين T-90S التصديري الموثق؛ الإلكترونيات الداخلية غير موثقة.',
    specs: [
      { labelEn: 'Gunner Thermal Sight', labelAr: 'منظار الرامي الحراري', valueEn: 'ESSA thermal sight (Catherine-FC/XP on export)', valueAr: 'منظار ESSA الحراري (Catherine-FC/XP للتصدير)', isDocumented: true },
      { labelEn: 'Primary Day Sight', labelAr: 'المنظار النهاري الرئيسي', valueEn: '1G46 stabilized sight', valueAr: 'منظار 1G46 المستقر', isDocumented: true },
      { labelEn: 'Electro-Optical Variant Note', labelAr: 'ملاحظة المنظومة الكهروبصرية', valueEn: 'TShU-1-7 pods on baseline T-90S (customer dependent)', valueAr: 'حاضنات TShU-1-7 بالنسخة القياسية (حسب العميل)', isDocumented: true },
      { labelEn: 'Sensor Wavelength / Electronics', labelAr: 'المواصفات الإلكترونية الدقيقة', valueEn: 'Not documented', valueAr: 'غير موثق', isDocumented: false },
    ],
    relations: [
      { targetId: 'gunner-station', relationEn: 'Links optically to gunner control console', relationAr: 'يرتبط بصرياً بوحدة تحكم الرامي' },
      { targetId: 'commander-cupola', relationEn: 'Shares roof warning & observation integration', relationAr: 'يتكامل مع مستشعرات ورصد القبة' },
    ],
    explodeVec: [0.65, 1.05, 0.85],
    calloutOffset: [0.62, 2.38, 0.72],
  },
  {
    id: 'smoke-launchers',
    parentId: 'turret',
    categoryId: 'cat-turret',
    nameEn: '902B Tucha 81 mm Smoke Dischargers',
    nameAr: 'قواذف الدخان عيار 81 ملم 902B Tucha',
    overviewEn:
      'Banks of angled 81 mm aerosol/smoke grenade launcher tubes mounted on the left and right flanks of the turret.',
    overviewAr:
      'مجموعتا أنابيب مائلة لإطلاق قنابل الدخان عيار 81 ملم على الجانبين الأيمن والأيسر من البرج.',
    functionEn:
      'Mounted externally in fixed angled clusters to project an obscurant screen around the vehicle envelope.',
    functionAr:
      'مثبتة خارجياً بزوايا ثابتة لتشكيل ستار دخاني حول محيط المركبة.',
    accuracy: 'documented',
    accuracyNoteEn: '12-tube (6 left, 6 right) 902B Tucha configuration matches documented T-90S layout.',
    accuracyNoteAr: 'تكوين 12 أنبوباً (6 يمين، 6 يسار) يطابق التصميم الموثق لـ T-90S.',
    specs: [
      { labelEn: 'Tube Count', labelAr: 'عدد الأنابيب', valueEn: '12 tubes (6 per turret side)', valueAr: '12 أنبوباً (6 لكل جانب)', isDocumented: true },
      { labelEn: 'Caliber', labelAr: 'العيار', valueEn: '81 mm', valueAr: '81 ملم', isDocumented: true },
    ],
    relations: [
      { targetId: 'turret-shell', relationEn: 'Bolted to lateral turret armor brackets', relationAr: 'مثبتة على الحوامل الجانبية للبرج' },
    ],
    explodeVec: [0, 0.45, 0.35],
    calloutOffset: [1.38, 1.88, 0.2],
  },

  // =========================================================================
  // 03. INTERNAL CREW ARCHITECTURE
  // =========================================================================
  {
    id: 'internal-crew',
    parentId: null,
    categoryId: 'cat-crew',
    nameEn: 'Internal Crew Compartment',
    nameAr: 'مقصورة الطاقم الداخلية (3 أفراد)',
    overviewEn:
      'Simplified educational representation of the three-person crew layout: driver forward on the centerline, gunner left of the breech, and commander right of the breech.',
    overviewAr:
      'تمثيل تعليمي مبسط لتوزيع طاقم الدبابة المكون من ثلاثة أفراد: السائق في المقدمة على خط المنتصف، والرامي يسار المدفع، والقائد يمين المدفع.',
    functionEn:
      'Demonstrates spatial crew ergonomics and separation between the forward driving station, central rotating turret basket, and rear engine firewall.',
    functionAr:
      'يوضح التوزيع المكاني للطاقم والفصل بين محطة القيادة الأمامية وسلة البرج الدوارة الوسطى وحاجز المحرك الخلفي.',
    accuracy: 'approximate',
    accuracyNoteEn: 'Positions reflect documented 3-crew layout; internal seat mechanisms and wiring harnesses are simplified educational geometry.',
    accuracyNoteAr: 'المواقع تعكس توزيع الطاقم الموثق (3 أفراد)؛ تفاصيل المقاعد والأسلاك الداخلية تمثيل تعليمي مبسط.',
    specs: [
      { labelEn: 'Crew Complement', labelAr: 'عدد أفراد الطاقم', valueEn: '3 (Driver, Gunner, Commander)', valueAr: '3 (سائق، رامٍ، قائد)', isDocumented: true },
      { labelEn: 'Internal Harness / Ergonomic Clearances', labelAr: 'الخلوصات الهندسية الدقيقة', valueEn: 'Not documented', valueAr: 'غير موثق', isDocumented: false },
    ],
    relations: [
      { targetId: 'hull', relationEn: 'Nested inside forward & central hull tub', relationAr: 'متموضعة داخل الجزء الأمامي والوسطي للبدن' },
      { targetId: 'autoloader', relationEn: 'Crew stations sit directly above carousel ring', relationAr: 'تقع محطات القتال فوق حلقة الملقم الآلي مباشرة' },
    ],
    explodeVec: [0, 0.55, 0],
    calloutOffset: [0, 1.15, 0.8],
  },
  {
    id: 'driver-station',
    parentId: 'internal-crew',
    categoryId: 'cat-crew',
    nameEn: 'Driver Station (Forward Centerline)',
    nameAr: 'محطة السائق (المقدمة المركزية)',
    overviewEn:
      'Central forward cockpit located beneath the glacis hatch, equipped with reclined seat, steering tillers, instrument console, and three wide-angle periscopes.',
    overviewAr:
      'مقصورة القيادة الأمامية المركزية أسفل كوة المقدمة، وتضم مقعداً مائلاً، ومقابض التوجيه، ولوحة العدادات، وثلاثة مناظير رؤية أمامية.',
    functionEn:
      'Controls vehicle propulsion, braking, and steering linkages connected to the rear planetary transmission and cooling instrumentation.',
    functionAr:
      'يتحكم السائق من خلالها في الدفع والكبح والتوجيه المرتبط بناقل الحركة الكوكبي الخلفي ومؤشرات المحرك.',
    accuracy: 'approximate',
    accuracyNoteEn: 'Centerline placement and 3-periscope layout are documented; exact dashboard gauges are illustrative.',
    accuracyNoteAr: 'الموضع المركزي وتوزيع المناظير الثلاثة موثق؛ تفاصيل العدادات الداخلية توضيحية.',
    specs: [
      { labelEn: 'Position', labelAr: 'الموقع', valueEn: 'Centerline forward hull', valueAr: 'منتصف مقدمة البدن', isDocumented: true },
      { labelEn: 'Day Periscopes', labelAr: 'مناظير القيادة النهارية', valueEn: '3 × TNPO-168 blocks (center swaps for TVN-5)', valueAr: '3 × مناظير TNPO-168 (الوسطى قابلة للاستبدال بـ TVN-5)', isDocumented: true },
    ],
    relations: [
      { targetId: 'hull-glacis', relationEn: 'Protected by sloped front glacis', relationAr: 'محمية بصفيحة المقدمة المائلة' },
      { targetId: 'transmission', relationEn: 'Actuates steering & gear control linkages', relationAr: 'ترتبط بوصلات التوجيه وتبديل السرعات' },
    ],
    explodeVec: [0, 0.45, 0.85],
    calloutOffset: [0, 0.92, 1.95],
  },
  {
    id: 'gunner-station',
    parentId: 'internal-crew',
    categoryId: 'cat-crew',
    nameEn: 'Gunner Station (Turret Left)',
    nameAr: 'محطة الرامي (يسار البرج)',
    overviewEn:
      'Positioned on the left side of the turret basket alongside the 125 mm gun breech, linked directly to the 1G46 and ESSA optical assemblies.',
    overviewAr:
      'تقع على الجانب الأيسر من سلة البرج بمحاذاة مؤخرة المدفع 125 ملم، وترتبط مباشرة بوحدتي الرصد 1G46 و ESSA.',
    functionEn:
      'Provides stabilized observation, optical sight controls, and autoloader cycle supervision within the rotating turret basket.',
    functionAr:
      'توفر المراقبة المستقرة والتحكم في أنظمة الرصد ومراقبة دورة الملقم الآلي داخل سلة البرج الدوارة.',
    accuracy: 'approximate',
    accuracyNoteEn: 'Left-of-breech placement is documented; internal seat and console shapes are illustrative.',
    accuracyNoteAr: 'الموضع يسار المدفع موثق؛ شكل المقعد ولوحة التحكم توضيحي.',
    specs: [
      { labelEn: 'Turret Position', labelAr: 'الموضع في البرج', valueEn: 'Left side of main gun', valueAr: 'الجانب الأيسر للمدفع الرئيسي', isDocumented: true },
      { labelEn: 'Console Dimensions', labelAr: 'أبعاد وحدة التحكم', valueEn: 'Not documented', valueAr: 'غير موثق', isDocumented: false },
    ],
    relations: [
      { targetId: 'observation-equipment', relationEn: 'Interfaces with ESSA & 1G46 sights', relationAr: 'ترتبط بمنظاري ESSA و 1G46' },
      { targetId: 'gun-breech', relationEn: 'Adjacent to main gun recoil guard', relationAr: 'مجاورة لحاجز ارتداد المدفع' },
    ],
    explodeVec: [0.65, 0.75, 0.2],
    calloutOffset: [0.55, 1.15, 0.4],
  },
  {
    id: 'commander-station',
    parentId: 'internal-crew',
    categoryId: 'cat-crew',
    nameEn: 'Commander Station (Turret Right)',
    nameAr: 'محطة القائد (يمين البرج)',
    overviewEn:
      'Positioned on the right side of the turret basket directly under the rotating commander cupola.',
    overviewAr:
      'تقع على الجانب الأيمن من سلة البرج أسفل قبة القائد الدوارة مباشرة.',
    functionEn:
      'Coordinates crew operation, panoramic observation via cupola periscopes, and communications equipment.',
    functionAr:
      'تتيح قيادة الطاقم والمراقبة البانورامية عبر مناظير القبة وإدارة أجهزة الاتصال.',
    accuracy: 'approximate',
    accuracyNoteEn: 'Right-of-breech placement is documented; internal console geometry is illustrative.',
    accuracyNoteAr: 'الموضع يمين المدفع موثق؛ هندسة لوحة التحكم توضيحية.',
    specs: [
      { labelEn: 'Turret Position', labelAr: 'الموضع في البرج', valueEn: 'Right side under cupola', valueAr: 'الجانب الأيمن أسفل القبة', isDocumented: true },
      { labelEn: 'Internal Radio Rack Detail', labelAr: 'تفاصيل أجهزة الاتصال', valueEn: 'Not documented', valueAr: 'غير موثق', isDocumented: false },
    ],
    relations: [
      { targetId: 'commander-cupola', relationEn: 'Positioned beneath cupola observation ring', relationAr: 'تقع أسفل حلقة مراقبة القبة' },
      { targetId: 'gunner-station', relationEn: 'Shares turret basket structural floor', relationAr: 'تشترك في أرضية سلة البرج' },
    ],
    explodeVec: [-0.65, 0.75, 0.1],
    calloutOffset: [-0.55, 1.18, 0.1],
  },
  {
    id: 'crew-bulkheads',
    parentId: 'internal-crew',
    categoryId: 'cat-crew',
    nameEn: 'Turret Basket & Engine Firewall',
    nameAr: 'سلة البرج وحاجز المحرك الفاصل',
    overviewEn:
      'Structural turret basket floor ring and the transverse armored partition separating the fighting compartment from the rear V-92S2 engine bay.',
    overviewAr:
      'الحلقة الهيكلية لسلة البرج والحاجز الفاصل العرضي الذي يعزل مقصورة القتال عن حجرة المحرك الخلفية.',
    functionEn:
      'Prevents crew contact with the rotating carousel below and blocks engine heat, fumes, and fluids from entering the crew compartment.',
    functionAr:
      'يفصل الطاقم عن حركة صينية الملقم الآلي بالأسفل ويمنع تسرب حرارة المحرك وغازاته إلى مقصورة الطاقم.',
    accuracy: 'illustrative',
    accuracyNoteEn: 'Structural firewall separation is documented; exact internal bracketry is simplified for clarity.',
    accuracyNoteAr: 'وجود الحاجز الفاصل موثق؛ التفاصيل الهيكلية مبسطة للوضوح التعليمي.',
    specs: [
      { labelEn: 'Partition Function', labelAr: 'وظيفة الحاجز', valueEn: 'Thermal & fluid isolation bulkhead', valueAr: 'حاجز عزل حراري وميكانيكي', isDocumented: true },
      { labelEn: 'Firewall Thickness', labelAr: 'سماكة الحاجز', valueEn: 'Not documented', valueAr: 'غير موثق', isDocumented: false },
    ],
    relations: [
      { targetId: 'engine', relationEn: 'Separates crew compartment from V-92S2 bay', relationAr: 'يفصل مقصورة الطاقم عن حيز المحرك' },
      { targetId: 'autoloader-carousel', relationEn: 'Sits immediately above carousel cassette ring', relationAr: 'يعلو حلقة صينية الملقم الآلي' },
    ],
    explodeVec: [0, 0.35, -0.35],
    calloutOffset: [0, 1.05, -1.15],
  },

  // =========================================================================
  // 04. AUTOLOADER & BREECH
  // =========================================================================
  {
    id: 'autoloader',
    parentId: null,
    categoryId: 'cat-autoloader',
    nameEn: 'AZ-184 Carousel Autoloader System',
    nameAr: 'منظومة الملقم الآلي الدائري AZ-184',
    overviewEn:
      'Electromechanical two-piece carousel autoloader positioned on the hull floor beneath the turret ring, enabling a 3-person crew configuration.',
    overviewAr:
      'ملقم آلي كهروميكانيكي دائري ثنائي القطع يقع في أرضية البدن أسفل حلقة البرج، وهو ما يتيح الاكتفاء بطاقم من ثلاثة أفراد.',
    functionEn:
      'Indexes the selected cassette to the rear of the turret, elevates the two-piece projectile and propellant charge via a vertical hoist arm, and aligns them with the 125 mm breech.',
    functionAr:
      'يدوّر الصينية إلى موضع الانتقاء خلف البرج، ثم يرفع المقذوف وحشوة الدفع عبر ذراع الرفع العمودي لمحاذاتهما مع مؤخرة المدفع.',
    accuracy: 'illustrative',
    accuracyNoteEn: '22-round horizontal carousel layout and vertical hoist principle are documented; simplified educational geometry omits wiring and safety interlocks.',
    accuracyNoteAr: 'تخطيط الصينية الأفقية لـ 22 طلقة ومبدأ الرفع العمودي موثقان؛ التمثيل مبسط للأغراض التعليمية.',
    specs: [
      { labelEn: 'Carousel Capacity', labelAr: 'سعة الصينية الدوارة', valueEn: '22 ready two-piece rounds', valueAr: '22 طلقة جاهزة (قطعتان)', isDocumented: true },
      { labelEn: 'Total Vehicle Stowage', labelAr: 'السعة الإجمالية بالمركبة', valueEn: 'approx. 42–43 rounds (variant dependent)', valueAr: 'نحو 42–43 طلقة (حسب التجهيز)', isDocumented: true },
      { labelEn: 'Motor Torque / Gear Ratios', labelAr: 'نسب التروس وعزم المحرك', valueEn: 'Not documented', valueAr: 'غير موثق', isDocumented: false },
    ],
    relations: [
      { targetId: 'gun-breech', relationEn: 'Feeds two-piece rounds into 2A46M series breech', relationAr: 'يغذي مؤخرة المدفع بالذخيرة المجزأة' },
      { targetId: 'internal-crew', relationEn: 'Occupies floor beneath gunner & commander seats', relationAr: 'يشغل الأرضية أسفل مقعدي الرامي والقائد' },
      { targetId: 'hull', relationEn: 'Anchored to lower hull floor ring', relationAr: 'مثبت في حلقة أرضية البدن السفلي' },
    ],
    explodeVec: [0, 0.85, 0],
    calloutOffset: [0, 0.78, 0.25],
  },
  {
    id: 'autoloader-carousel',
    parentId: 'autoloader',
    categoryId: 'cat-autoloader',
    nameEn: '22-Cassette Ammunition Carousel',
    nameAr: 'صينية الذخيرة الدوارة (22 حاوية)',
    overviewEn:
      'Circular rotating conveyor tray mounted horizontally on the hull floor holding 22 radially oriented two-piece canisters.',
    overviewAr:
      'حامل دائري دوار أفقي مثبت على أرضية البدن يضم 22 حاوية شعاعية للذخيرة المجزأة.',
    functionEn:
      'Rotates bi-directionally to bring a selected cassette under the rear hoist chute while keeping ammunition low inside the hull silhouette.',
    functionAr:
      'تدور الصينية في الاتجاهين لوضع الحاوية المطلوبة أسفل مجرى الرفع الخلفي مع إبقاء الذخيرة في مستوى منخفض داخل البدن.',
    accuracy: 'illustrative',
    accuracyNoteEn: '22-cassette radial arrangement is documented; canister geometry is an educational representation.',
    accuracyNoteAr: 'التوزيع الشعاعي لـ 22 حاوية موثق؛ الشكل الهندسي للحاويات توضيحي.',
    specs: [
      { labelEn: 'Cassette Count', labelAr: 'عدد الحاويات', valueEn: '22 cassettes (projectile + charge)', valueAr: '22 حاوية (مقذوف + حشوة)', isDocumented: true },
      { labelEn: 'Carousel Diameter', labelAr: 'قطر الصينية', valueEn: 'Not documented (approx. ~1.8 m)', valueAr: 'غير موثق (تقريبي ~1.8 م)', isDocumented: false },
    ],
    relations: [
      { targetId: 'autoloader-hoist', relationEn: 'Delivers cassette to hoist transfer cradle', relationAr: 'يسلم الحاوية إلى مهد ذراع الرفع' },
    ],
    explodeVec: [0, 0.25, 0],
    calloutOffset: [0.75, 0.72, 0.55],
  },
  {
    id: 'autoloader-hoist',
    parentId: 'autoloader',
    categoryId: 'cat-autoloader',
    nameEn: 'Vertical Lift & Chain Rammer Mechanism',
    nameAr: 'آلية الرفع العمودي والدافع السلسلي',
    overviewEn:
      'Rear vertical elevator guide rail and chain-driven rammer housing situated directly behind the main gun breech.',
    overviewAr:
      'سكة الرفع العمودية الخلفية وصندوق الدافع السلسلي المتموضعان خلف مؤخرة المدفع مباشرة.',
    functionEn:
      'Lifts each cassette up to the breech axis and illustrates the mechanical transfer path between the hull floor carousel and turret gun.',
    functionAr:
      'ترفع كل حاوية إلى محور مؤخرة المدفع وتوضح مسار النقل الميكانيكي بين الصينية السفلية والمدفع في البرج.',
    accuracy: 'approximate',
    accuracyNoteEn: 'Conceptual representation of lift arm and rammer; no operational loading steps are simulated.',
    accuracyNoteAr: 'تمثيل مفاهيمي لذراع الرفع والدافع؛ لا تتم محاكاة خطوات التلقيم التشغيلية.',
    specs: [
      { labelEn: 'Mechanism Type', labelAr: 'نوع الآلية', valueEn: 'Vertical cassette hoist & chain rammer', valueAr: 'رافعة حاويات عمودية ودافع سلسلي', isDocumented: true },
      { labelEn: 'Actuator Voltage / Timing', labelAr: 'المواصفات الكهربائية والتوقيت', valueEn: 'Not documented', valueAr: 'غير موثق', isDocumented: false },
    ],
    relations: [
      { targetId: 'autoloader-carousel', relationEn: 'Extracts cassette from rear carousel slot', relationAr: 'يسحب الحاوية من الموضع الخلفي للصينية' },
      { targetId: 'gun-breech', relationEn: 'Aligns transfer axis with breech ring', relationAr: 'يحاذي مسار النقل مع حلقة المؤخرة' },
    ],
    explodeVec: [0, 0.65, -0.55],
    calloutOffset: [0, 1.35, -0.55],
  },
  {
    id: 'gun-breech',
    parentId: 'autoloader',
    categoryId: 'cat-autoloader',
    nameEn: '2A46M Series Breech & Recoil Cradle',
    nameAr: 'مؤخرة المدفع ومجموعة الارتداد (سلسلة 2A46M)',
    overviewEn:
      'Internal breech block, hydraulic recoil cylinders, and elevation trunnion cradle linking the external 125 mm barrel inside the turret.',
    overviewAr:
      'كتلة المؤخرة الداخلية، وأسطوانات الارتداد الهيدروليكية، ومرتكز الارتفاع الذي يربط السبطانة الخارجية داخل البرج.',
    functionEn:
      'Absorbs mechanical recoil energy via hydraulic buffers and pivots the barrel on horizontal trunnions.',
    functionAr:
      'تمتص طاقة الارتداد الميكانيكية عبر المخمدات الهيدروليكية وتتيح حركة السبطانة عمودياً حول المرتكز.',
    accuracy: 'approximate',
    accuracyNoteEn: 'General placement of breech block and twin recoil cylinders is illustrative; internal hydraulic pressures are not documented.',
    accuracyNoteAr: 'التموضع العام للمؤخرة وأسطوانتي الارتداد توضيحي؛ الضغوط الهيدروليكية الداخلية غير موثقة.',
    specs: [
      { labelEn: 'Breech Type', labelAr: 'نوع المؤخرة', valueEn: 'Semi-automatic horizontal wedge', valueAr: 'مؤخرة إسفينية أفقية نصف آلية', isDocumented: true },
      { labelEn: 'Recoil Buffer Pressure', labelAr: 'ضغط مخمد الارتداد', valueEn: 'Not documented', valueAr: 'غير موثق', isDocumented: false },
    ],
    relations: [
      { targetId: 'main-gun', relationEn: 'Structural root of external 125 mm barrel', relationAr: 'القاعدة الهيكلية للسبطانة الخارجية 125 ملم' },
      { targetId: 'turret', relationEn: 'Anchored to turret trunnion bearings', relationAr: 'مثبتة على محامل المرتكز في البرج' },
    ],
    explodeVec: [0, 0.95, 0.55],
    calloutOffset: [0, 1.75, 0.35],
  },

  // =========================================================================
  // 05. ENGINE & POWERPACK
  // =========================================================================
  {
    id: 'engine',
    parentId: null,
    categoryId: 'cat-powerpack',
    nameEn: 'V-92S2 12-Cylinder Diesel Engine',
    nameAr: 'محرك الديزل V-92S2 ذو 12 أسطوانة',
    overviewEn:
      'Transversely mounted V-12 turbocharged four-stroke multi-fuel diesel engine occupying the compact rear engine compartment.',
    overviewAr:
      'محرك ديزل رباعي الأشواط متعدد الوقود من 12 أسطوانة بشكل V مزود بشاحن توربيني، ومثبت عرضياً في الحجرة الخلفية.',
    functionEn:
      'Generates mechanical shaft power delivered laterally into the planetary transmission, while routing exhaust gases out through the left hull exhaust port.',
    functionAr:
      'يولد القدرة الميكانيكية وينقلها جانبياً إلى ناقل الحركة الكوكبي، مع تصريف غازات العادم عبر منفذ العادم الأيسر في البدن.',
    accuracy: 'approximate',
    accuracyNoteEn: '1,000 hp output and transverse V-12 layout are documented; internal cylinder geometry and turbo ducting are simplified representations.',
    accuracyNoteAr: 'قدرة 1,000 حصان والتركيب العرضي V-12 موثقان؛ الهندسة الداخلية للأسطوانات والشاحن تمثيل مبسط.',
    specs: [
      { labelEn: 'Engine Model', labelAr: 'طراز المحرك', valueEn: 'V-92S2 V-12 Turbo Diesel (standard T-90S)', valueAr: 'محرك ديزل توربيني V-92S2 (القياسي في T-90S)', isDocumented: true },
      { labelEn: 'Rated Output', labelAr: 'القدرة القصوى', valueEn: 'approx. 1,000 hp (736 kW) @ 2,000 rpm', valueAr: 'نحو 1,000 حصان (736 كيلوواط) عند 2,000 د/د', isDocumented: true },
      { labelEn: 'Mounting', labelAr: 'وضعية التركيب', valueEn: 'Transverse rear powerpack', valueAr: 'تركيب عرضي في المؤخرة', isDocumented: true },
      { labelEn: 'Internal Crankcase Spec', labelAr: 'مواصفات علبة المرفق الدقيقة', valueEn: 'Not documented', valueAr: 'غير موثق', isDocumented: false },
    ],
    relations: [
      { targetId: 'transmission', relationEn: 'Drives planetary gearbox via transverse coupling', relationAr: 'يقود علبة التروس الكوكبية عبر القارن العرضي' },
      { targetId: 'cooling', relationEn: 'Rejects thermal load to overhead radiator & fan', relationAr: 'ينقل الحرارة إلى المبرد والمروحة العلويين' },
      { targetId: 'hull-rear-equipment', relationEn: 'Draws supplementary fuel from rear drums', relationAr: 'يستمد وقوداً إضافياً من البراميل الخلفية' },
    ],
    explodeVec: [0, 1.05, -0.9],
    calloutOffset: [0, 1.05, -2.1],
  },
  {
    id: 'transmission',
    parentId: null,
    categoryId: 'cat-powerpack',
    nameEn: 'Planetary Transmission & Final Drives',
    nameAr: 'ناقل الحركة الكوكبي والنقل النهائي',
    overviewEn:
      'Dual-side mechanical planetary gearbox assembly and final reduction drives positioned at the extreme rear of the hull.',
    overviewAr:
      'مجموعة علبة التروس الكوكبية الميكانيكية المزدوجة ومخفضات النقل النهائي في أقصى مؤخرة البدن.',
    functionEn:
      'Multiplies engine torque across 7 forward and 1 reverse gear ratios, performs differential steering, and turns the left and right rear drive sprockets.',
    functionAr:
      'يضاعف عزم المحرك عبر 7 سرعات أمامية وسرعة خلفية واحدة، وينفذ التوجيه التفاضلي، ويدير عجلات الدفع المسننة الخلفية.',
    accuracy: 'approximate',
    accuracyNoteEn: '7F/1R planetary layout and final-drive linkage to rear sprockets are documented; internal gear trains are illustrative.',
    accuracyNoteAr: 'نظام 7 سرعات أمامية / 1 خلفية والربط مع العجلات المسننة موثقان؛ التروس الداخلية توضيحية.',
    specs: [
      { labelEn: 'Type', labelAr: 'النوع', valueEn: 'Mechanical planetary transmission', valueAr: 'ناقل حركة كوكبي ميكانيكي', isDocumented: true },
      { labelEn: 'Gears', labelAr: 'السرعات', valueEn: '7 forward / 1 reverse', valueAr: '7 أمامية / 1 خلفية', isDocumented: true },
      { labelEn: 'Gear Ratio Table', labelAr: 'جدول نسب التروس الدقيق', valueEn: 'Not documented', valueAr: 'غير موثق', isDocumented: false },
    ],
    relations: [
      { targetId: 'engine', relationEn: 'Receives torque directly from V-92S2 output shaft', relationAr: 'يستقبل العزم مباشرة من عمود خرج المحرك' },
      { targetId: 'running-gear-left', relationEn: 'Drives left rear toothed sprocket', relationAr: 'يدير عجلة الدفع المسننة اليسرى' },
      { targetId: 'running-gear-right', relationEn: 'Drives right rear toothed sprocket', relationAr: 'يدير عجلة الدفع المسننة اليمنى' },
    ],
    explodeVec: [0, 0.55, -1.65],
    calloutOffset: [0, 0.85, -2.95],
  },
  {
    id: 'cooling',
    parentId: null,
    categoryId: 'cat-powerpack',
    nameEn: 'Cooling Radiators & Centrifugal Fan',
    nameAr: 'منظومة التبريد والمشع والمروحة الطاردة',
    overviewEn:
      'Overhead liquid-cooling radiator core and shrouded centrifugal blower situated beneath the hinged rear engine deck.',
    overviewAr:
      'قلب المبرد السائل العلوي ومروحة السحب الطاردة المركزية المتموضعان أسفل غطاء حجرة المحرك المفصلي.',
    functionEn:
      'Draws ambient air downward through the hull roof grilles, forces airflow across coolant and oil heat exchangers, and exhausts heated air aft.',
    functionAr:
      'تسحب الهواء الخارجي عبر فتحات السطح العلوي وتدفعه عبر مبادلات حرارة سائل التبريد والزيت لطرد الحرارة نحو الخلف.',
    accuracy: 'approximate',
    accuracyNoteEn: 'Top-deck radiator + fan architecture is documented for T-90S; exact core fin count is illustrative.',
    accuracyNoteAr: 'موضع المبرد العلوي والمروحة موثق في T-90S؛ تفاصيل الزعانف الداخلية توضيحية.',
    specs: [
      { labelEn: 'Architecture', labelAr: 'البنية الهندسية', valueEn: 'Liquid-cooled radiator + centrifugal fan', valueAr: 'مبرد سائل مع مروحة طاردة مركزية', isDocumented: true },
      { labelEn: 'Coolant Flow Rate', labelAr: 'معدل تدفق سائل التبريد', valueEn: 'Not documented', valueAr: 'غير موثق', isDocumented: false },
    ],
    relations: [
      { targetId: 'engine', relationEn: 'Dissipates heat from V-92S2 coolant circuit', relationAr: 'تبدد حرارة دائرة تبريد المحرك V-92S2' },
      { targetId: 'hull-roof', relationEn: 'Draws airflow through rear roof louvers', relationAr: 'تسحب الهواء عبر شبكات سقف المحرك' },
    ],
    explodeVec: [0, 1.55, -0.7],
    calloutOffset: [0, 1.48, -2.35],
  },

  // =========================================================================
  // 06. RUNNING GEAR & SUSPENSION
  // =========================================================================
  {
    id: 'running-gear-left',
    parentId: null,
    categoryId: 'cat-running-gear',
    nameEn: 'Left Running Gear Assembly',
    nameAr: 'مجموعة الحركة والتعليق اليسرى',
    overviewEn:
      'Complete port-side mobility assembly comprising 6 dual rubber-tired road wheels, front idler, rear drive sprocket, 3 support rollers, suspension arms with hydraulic dampers, and articulated track loop.',
    overviewAr:
      'مجموعة الحركة الكاملة على الجانب الأيسر، وتضم 6 عجلات سير مزدوجة بإطارات مطاطية، وعجلة توجيه أمامية، وعجلة دفع خلفية، و3 بكرات دعم، وأذرع تعليق بمخمدات هيدروليكية، وجنزيراً مفصلياً متصلاً.',
    functionEn:
      'Distributes the approx. 46.5-tonne vehicle mass over the ground contact patch and converts planetary transmission torque into tractive motion.',
    functionAr:
      'توزع كتلة المركبة البالغة نحو 46.5 طن على مساحة التماس الأرضية وتحوّل عزم ناقل الحركة إلى حركة دفع عبر الجنزير.',
    accuracy: 'documented',
    accuracyNoteEn: '6-wheel layout, rear sprocket drive, and 3 return rollers reflect documented T-90S running gear.',
    accuracyNoteAr: 'تخطيط العجلات الست والدفع الخلفي وبكرات الإرجاع الثلاث موثق تماماً في T-90S.',
    specs: [
      { labelEn: 'Road Wheels (Left Side)', labelAr: 'عجلات السير (الجانب الأيسر)', valueEn: '6 dual rubber-tired wheels', valueAr: '6 عجلات مزدوجة بإطارات مطاطية', isDocumented: true },
      { labelEn: 'Support Rollers', labelAr: 'بكرات دعم الجنزير', valueEn: '3 upper return rollers', valueAr: '3 بكرات دعم علوية', isDocumented: true },
      { labelEn: 'Track Width', labelAr: 'عرض الجنزير', valueEn: '0.58 m (580 mm)', valueAr: '0.58 م (580 ملم)', isDocumented: true },
    ],
    relations: [
      { targetId: 'hull', relationEn: 'Bolts onto left lower hull suspension mounts', relationAr: 'تثبت على حوامل التعليق في الجانب الأيسر للبدن' },
      { targetId: 'transmission', relationEn: 'Rear sprocket driven by left final drive', relationAr: 'تُدار العجلة المسننة الخلفية بالنقل النهائي الأيسر' },
      { targetId: 'torsion-bars', relationEn: 'Sprung by transverse hull torsion bars', relationAr: 'مربوطة بقضبان الالتواء العرضية' },
      { targetId: 'road-wheels', relationEn: 'Contains left road wheels, idler, sprocket & rollers', relationAr: 'تضم العجلات وعجلة التوجيه والدفع وبكرات الدعم اليسرى' },
      { targetId: 'suspension-left', relationEn: 'Contains left swing arms & hydraulic shock absorbers', relationAr: 'تضم أذرع التعليق والمخمدات الهيدروليكية اليسرى' },
      { targetId: 'track-assemblies', relationEn: 'Contains left articulated track loop', relationAr: 'تضم حلقة الجنزير المفصلي الأيسر' },
    ],
    explodeVec: [1.55, 0, 0],
    calloutOffset: [1.55, 0.55, 0.54],
  },
  {
    id: 'road-wheels',
    parentId: 'running-gear-left',
    categoryId: 'cat-running-gear',
    nameEn: 'Left Road Wheels, Idler, Sprocket & Rollers',
    nameAr: 'عجلات السير والتوجيه والدفع وبكرات الإرجاع اليسرى',
    overviewEn:
      'Port-side stamped steel dual-dish road wheels with rubber tires, toothed rear drive sprocket, tensionable front idler wheel, and three upper support rollers.',
    overviewAr:
      'مجموعة الجانب الأيسر من عجلات السير المزدوجة الفولاذية بإطارات مطاطية، وعجلة الدفع الخلفية المسننة، وعجلة التوجيه الأمامية، وثلاث بكرات دعم علوية.',
    functionEn:
      'Supports vertical vehicle loads along the lower left track span, maintains track tension via the front idler, guides the upper return span, and engages track horns via sprocket teeth.',
    functionAr:
      'تتحمل الأحمال الرأسية على المسار الأيسر، وتحافظ على شد الجنزير عبر العجلة الأمامية، وتوجه المسار العلوي، وتعشق أسنان الدفع مع الجنزير.',
    accuracy: 'documented',
    accuracyNoteEn: '6-station spacing, stamped wheel geometry, and sprocket tooth engagement reflect T-90S configuration.',
    accuracyNoteAr: 'تباعد المحطات الست وشكل العجلات وأسنان الدفع يعكس تكوين T-90S.',
    specs: [
      { labelEn: 'Road Wheels (Left Side)', labelAr: 'عجلات السير (الجانب الأيسر)', valueEn: '6 dual rubber-tired wheels', valueAr: '6 عجلات مزدوجة بإطارات مطاطية', isDocumented: true },
      { labelEn: 'Drive Sprocket & Idler', labelAr: 'عجلتا الدفع والتوجيه', valueEn: 'Rear toothed sprocket + front idler + 3 rollers', valueAr: 'عجلة دفع خلفية مسننة + توجيه أمامية + 3 بكرات', isDocumented: true },
      { labelEn: 'Bearing Load Rating', labelAr: 'قدرة تحمل المحامل', valueEn: 'Not documented', valueAr: 'غير موثق', isDocumented: false },
    ],
    relations: [
      { targetId: 'track-assemblies', relationEn: 'Guides and drives left closed track belt loop', relationAr: 'توجه وتدير حلقة الجنزير الأيسر المغلقة' },
      { targetId: 'suspension-left', relationEn: 'Mounted on left suspension swing arms', relationAr: 'مثبتة على أذرع التعليق المتأرجحة اليسرى' },
    ],
    explodeVec: [0.45, -0.1, 0],
    calloutOffset: [1.58, 0.42, 1.46],
  },
  {
    id: 'suspension-left',
    parentId: 'running-gear-left',
    categoryId: 'cat-running-gear',
    nameEn: 'Left Suspension Arms & Hydraulic Dampers',
    nameAr: 'أذرع التعليق والمخمدات الهيدروليكية اليسرى',
    overviewEn:
      'Six port-side trailing swing arms coupling the left road wheels to the transverse hull torsion bars, paired with hydraulic shock absorbers at stations 1, 2, and 6.',
    overviewAr:
      'ستة أذرع متأرجحة على الجانب الأيسر تربط عجلات السير اليسرى بقضبان الالتواء العرضية في البدن، مقترنة بمخمدات صدمات هيدروليكية في المحطات 1 و 2 و 6.',
    functionEn:
      'Transfers vertical wheel deflection into elastic twist of the hull torsion bars while hydraulic dampers suppress pitch oscillations on the left side.',
    functionAr:
      'تنقل انضغاط العجلات اليسرى إلى التواء مرن في قضبان البدن، بينما تخمد المخمدات الهيدروليكية اهتزازات التأرجح على الجانب الأيسر.',
    accuracy: 'documented',
    accuracyNoteEn: 'Swing-arm geometry and hydraulic damper stations (1, 2, 6) match documented T-90S suspension layout.',
    accuracyNoteAr: 'توزيع الأذرع ومواقع المخمدات الهيدروليكية (1، 2، 6) تطابق التصميم الموثق لـ T-90S.',
    specs: [
      { labelEn: 'Swing Arms (Left Side)', labelAr: 'الأذرع المتأرجحة (الجانب الأيسر)', valueEn: '6 road-wheel stations', valueAr: '6 محطات لعجلات السير', isDocumented: true },
      { labelEn: 'Hydraulic Dampers', labelAr: 'المخمدات الهيدروليكية', valueEn: 'Fitted at stations 1, 2, and 6', valueAr: 'مثبتة على المحطات 1 و 2 و 6', isDocumented: true },
      { labelEn: 'Damper Valving Pressure', labelAr: 'ضغط صمامات المخمدات', valueEn: 'Not documented', valueAr: 'غير موثق', isDocumented: false },
    ],
    relations: [
      { targetId: 'road-wheels', relationEn: 'Carries left road-wheel hubs and spindles', relationAr: 'تحمل محاور عجلات السير اليسرى' },
      { targetId: 'torsion-bars', relationEn: 'Splined to transverse hull torsion bars', relationAr: 'معشقة مع قضبان الالتواء العرضية بالبدن' },
    ],
    explodeVec: [0.22, -0.08, 0],
    calloutOffset: [1.14, 0.58, 1.46],
  },
  {
    id: 'track-assemblies',
    parentId: 'running-gear-left',
    categoryId: 'cat-running-gear',
    nameEn: 'Left Double-Pin Articulated Track Loop',
    nameAr: 'مجموعة الجنزير المفصلي الأيسر',
    overviewEn:
      'Continuous port-side loop of articulated steel track links with rubber-bushed pins wrapping coherently around the left idler, 6 road wheels, return rollers, and drive sprocket.',
    overviewAr:
      'حلقة متصلة على الجانب الأيسر من وصلات الجنزير الفولاذية المفصلية المبطنة بالمطاط، تلتف بانسيابية حول عجلة التوجيه اليسرى والعجلات الست وبكرات الدعم وعجلة الدفع.',
    functionEn:
      'Creates a continuous ground-engaging tread surface on the left side that reduces ground pressure and transmits tractive force without slipping.',
    functionAr:
      'تشكل سطح تماس مستمراً مع الأرض على الجانب الأيسر يقلل الضغط النوعي وينقل قوة الجر بكفاءة.',
    accuracy: 'illustrative',
    accuracyNoteEn: 'Continuous tangent loop geometry (96 representative links) follows true wheel envelope; individual link pin bushings are simplified.',
    accuracyNoteAr: 'المسار المماس المغلق (96 وصلة تمثيلية) يتبع المحيط الفعلي للعجلات؛ تفاصيل المسامير الداخلية مبسطة.',
    specs: [
      { labelEn: 'Track Type', labelAr: 'نوع الجنزير', valueEn: 'Double-pin RMSh / rubber-bushed steel', valueAr: 'فولاذي ثنائي المسامير بجلب مطاطية', isDocumented: true },
      { labelEn: 'Track Width', labelAr: 'العرض', valueEn: '0.58 m (580 mm)', valueAr: '0.58 م (580 ملم)', isDocumented: true },
    ],
    relations: [
      { targetId: 'road-wheels', relationEn: 'Engages left drive sprocket teeth and wheel paths', relationAr: 'يتعشق مع أسنان الدفع ومسار العجلات اليسرى' },
      { targetId: 'hull-side-skirts', relationEn: 'Upper left span runs beneath left side skirts', relationAr: 'يمر مساره العلوي الأيسر أسفل التنانير الجانبية' },
    ],
    explodeVec: [0.75, -0.25, 0],
    calloutOffset: [1.45, 0.12, -0.4],
  },
  {
    id: 'running-gear-right',
    parentId: null,
    categoryId: 'cat-running-gear',
    nameEn: 'Right Running Gear Assembly',
    nameAr: 'مجموعة الحركة والتعليق اليمنى',
    overviewEn:
      'Complete starboard-side mobility assembly mirroring the left track run with 6 dual rubber-tired road wheels, front idler, rear drive sprocket, 3 support rollers, suspension arms with hydraulic dampers, and articulated track loop.',
    overviewAr:
      'مجموعة الحركة الكاملة على الجانب الأيمن، وتشمل 6 عجلات سير مزدوجة بإطارات مطاطية، وعجلة توجيه أمامية، وعجلة دفع خلفية، و3 بكرات دعم، وأذرع تعليق بمخمدات هيدروليكية، وجنزيراً مفصلياً متصلاً.',
    functionEn:
      'Works differentially with the left running gear for straight-line propulsion and skid-steering maneuvers while carrying half of the approx. 46.5-tonne vehicle load.',
    functionAr:
      'تعمل تفاضلياً مع مجموعة الحركة اليسرى لتوفير الدفع المستقيم والمناورة بالانزلاق مع تحمل نصف كتلة المركبة البالغة نحو 46.5 طن.',
    accuracy: 'documented',
    accuracyNoteEn: '6-wheel layout, rear sprocket drive, and 3 return rollers reflect documented T-90S running gear.',
    accuracyNoteAr: 'تخطيط العجلات الست والدفع الخلفي وبكرات الإرجاع الثلاث موثق تماماً في T-90S.',
    specs: [
      { labelEn: 'Road Wheels (Right Side)', labelAr: 'عجلات السير (الجانب الأيمن)', valueEn: '6 dual rubber-tired wheels', valueAr: '6 عجلات مزدوجة بإطارات مطاطية', isDocumented: true },
      { labelEn: 'Support Rollers', labelAr: 'بكرات دعم الجنزير', valueEn: '3 upper return rollers', valueAr: '3 بكرات دعم علوية', isDocumented: true },
      { labelEn: 'Track Width', labelAr: 'عرض الجنزير', valueEn: '0.58 m (580 mm)', valueAr: '0.58 م (580 ملم)', isDocumented: true },
    ],
    relations: [
      { targetId: 'hull', relationEn: 'Bolts onto right lower hull suspension mounts', relationAr: 'تثبت على حوامل التعليق في الجانب الأيمن للبدن' },
      { targetId: 'transmission', relationEn: 'Rear sprocket driven by right final drive', relationAr: 'تُدار العجلة المسننة الخلفية بالنقل النهائي الأيمن' },
      { targetId: 'torsion-bars', relationEn: 'Sprung by transverse hull torsion bars', relationAr: 'مربوطة بقضبان الالتواء العرضية' },
      { targetId: 'road-wheels-right', relationEn: 'Contains right road wheels, idler, sprocket & rollers', relationAr: 'تضم العجلات وعجلة التوجيه والدفع وبكرات الدعم اليمنى' },
      { targetId: 'suspension-right', relationEn: 'Contains right swing arms & hydraulic shock absorbers', relationAr: 'تضم أذرع التعليق والمخمدات الهيدروليكية اليمنى' },
      { targetId: 'track-assemblies-right', relationEn: 'Contains right articulated track loop', relationAr: 'تضم حلقة الجنزير المفصلي الأيمن' },
    ],
    explodeVec: [-1.55, 0, 0],
    calloutOffset: [-1.55, 0.55, 0.54],
  },
  {
    id: 'road-wheels-right',
    parentId: 'running-gear-right',
    categoryId: 'cat-running-gear',
    nameEn: 'Right Road Wheels, Idler, Sprocket & Rollers',
    nameAr: 'عجلات السير والتوجيه والدفع وبكرات الإرجاع اليمنى',
    overviewEn:
      'Starboard-side stamped steel dual-dish road wheels with rubber tires, toothed rear drive sprocket, tensionable front idler wheel, and three upper support rollers.',
    overviewAr:
      'مجموعة الجانب الأيمن من عجلات السير المزدوجة الفولاذية بإطارات مطاطية، وعجلة الدفع الخلفية المسننة، وعجلة التوجيه الأمامية، وثلاث بكرات دعم علوية.',
    functionEn:
      'Supports vertical vehicle loads along the lower right track span, maintains track tension via the front idler, guides the upper return span, and engages track horns via sprocket teeth.',
    functionAr:
      'تتحمل الأحمال الرأسية على المسار الأيمن، وتحافظ على شد الجنزير عبر العجلة الأمامية، وتوجه المسار العلوي، وتعشق أسنان الدفع مع الجنزير.',
    accuracy: 'documented',
    accuracyNoteEn: '6-station spacing, stamped wheel geometry, and sprocket tooth engagement reflect T-90S configuration.',
    accuracyNoteAr: 'تباعد المحطات الست وشكل العجلات وأسنان الدفع يعكس تكوين T-90S.',
    specs: [
      { labelEn: 'Road Wheels (Right Side)', labelAr: 'عجلات السير (الجانب الأيمن)', valueEn: '6 dual rubber-tired wheels', valueAr: '6 عجلات مزدوجة بإطارات مطاطية', isDocumented: true },
      { labelEn: 'Drive Sprocket & Idler', labelAr: 'عجلتا الدفع والتوجيه', valueEn: 'Rear toothed sprocket + front idler + 3 rollers', valueAr: 'عجلة دفع خلفية مسننة + توجيه أمامية + 3 بكرات', isDocumented: true },
      { labelEn: 'Bearing Load Rating', labelAr: 'قدرة تحمل المحامل', valueEn: 'Not documented', valueAr: 'غير موثق', isDocumented: false },
    ],
    relations: [
      { targetId: 'track-assemblies-right', relationEn: 'Guides and drives right closed track belt loop', relationAr: 'توجه وتدير حلقة الجنزير الأيمن المغلقة' },
      { targetId: 'suspension-right', relationEn: 'Mounted on right suspension swing arms', relationAr: 'مثبتة على أذرع التعليق المتأرجحة اليمنى' },
    ],
    explodeVec: [-0.45, -0.1, 0],
    calloutOffset: [-1.58, 0.42, 1.46],
  },
  {
    id: 'suspension-right',
    parentId: 'running-gear-right',
    categoryId: 'cat-running-gear',
    nameEn: 'Right Suspension Arms & Hydraulic Dampers',
    nameAr: 'أذرع التعليق والمخمدات الهيدروليكية اليمنى',
    overviewEn:
      'Six starboard-side trailing swing arms coupling the right road wheels to the transverse hull torsion bars, paired with hydraulic shock absorbers at stations 1, 2, and 6.',
    overviewAr:
      'ستة أذرع متأرجحة على الجانب الأيمن تربط عجلات السير اليمنى بقضبان الالتواء العرضية في البدن، مقترنة بمخمدات صدمات هيدروليكية في المحطات 1 و 2 و 6.',
    functionEn:
      'Transfers vertical wheel deflection into elastic twist of the hull torsion bars while hydraulic dampers suppress pitch oscillations on the right side.',
    functionAr:
      'تنقل انضغاط العجلات اليمنى إلى التواء مرن في قضبان البدن، بينما تخمد المخمدات الهيدروليكية اهتزازات التأرجح على الجانب الأيمن.',
    accuracy: 'documented',
    accuracyNoteEn: 'Swing-arm geometry and hydraulic damper stations (1, 2, 6) match documented T-90S suspension layout.',
    accuracyNoteAr: 'توزيع الأذرع ومواقع المخمدات الهيدروليكية (1، 2، 6) تطابق التصميم الموثق لـ T-90S.',
    specs: [
      { labelEn: 'Swing Arms (Right Side)', labelAr: 'الأذرع المتأرجحة (الجانب الأيمن)', valueEn: '6 road-wheel stations', valueAr: '6 محطات لعجلات السير', isDocumented: true },
      { labelEn: 'Hydraulic Dampers', labelAr: 'المخمدات الهيدروليكية', valueEn: 'Fitted at stations 1, 2, and 6', valueAr: 'مثبتة على المحطات 1 و 2 و 6', isDocumented: true },
      { labelEn: 'Damper Valving Pressure', labelAr: 'ضغط صمامات المخمدات', valueEn: 'Not documented', valueAr: 'غير موثق', isDocumented: false },
    ],
    relations: [
      { targetId: 'road-wheels-right', relationEn: 'Carries right road-wheel hubs and spindles', relationAr: 'تحمل محاور عجلات السير اليمنى' },
      { targetId: 'torsion-bars', relationEn: 'Splined to transverse hull torsion bars', relationAr: 'معشقة مع قضبان الالتواء العرضية بالبدن' },
    ],
    explodeVec: [-0.22, -0.08, 0],
    calloutOffset: [-1.14, 0.58, 1.46],
  },
  {
    id: 'track-assemblies-right',
    parentId: 'running-gear-right',
    categoryId: 'cat-running-gear',
    nameEn: 'Right Double-Pin Articulated Track Loop',
    nameAr: 'مجموعة الجنزير المفصلي الأيمن',
    overviewEn:
      'Continuous starboard-side loop of articulated steel track links with rubber-bushed pins wrapping coherently around the right idler, 6 road wheels, return rollers, and drive sprocket.',
    overviewAr:
      'حلقة متصلة على الجانب الأيمن من وصلات الجنزير الفولاذية المفصلية المبطنة بالمطاط، تلتف بانسيابية حول عجلة التوجيه اليمنى والعجلات الست وبكرات الدعم وعجلة الدفع.',
    functionEn:
      'Creates a continuous ground-engaging tread surface on the right side that reduces ground pressure and transmits tractive force without slipping.',
    functionAr:
      'تشكل سطح تماس مستمراً مع الأرض على الجانب الأيمن يقلل الضغط النوعي وينقل قوة الجر بكفاءة.',
    accuracy: 'illustrative',
    accuracyNoteEn: 'Continuous tangent loop geometry (96 representative links) follows true wheel envelope; individual link pin bushings are simplified.',
    accuracyNoteAr: 'المسار المماس المغلق (96 وصلة تمثيلية) يتبع المحيط الفعلي للعجلات؛ تفاصيل المسامير الداخلية مبسطة.',
    specs: [
      { labelEn: 'Track Type', labelAr: 'نوع الجنزير', valueEn: 'Double-pin RMSh / rubber-bushed steel', valueAr: 'فولاذي ثنائي المسامير بجلب مطاطية', isDocumented: true },
      { labelEn: 'Track Width', labelAr: 'العرض', valueEn: '0.58 m (580 mm)', valueAr: '0.58 م (580 ملم)', isDocumented: true },
    ],
    relations: [
      { targetId: 'road-wheels-right', relationEn: 'Engages right drive sprocket teeth and wheel paths', relationAr: 'يتعشق مع أسنان الدفع ومسار العجلات اليمنى' },
      { targetId: 'hull-side-skirts', relationEn: 'Upper right span runs beneath right side skirts', relationAr: 'يمر مساره العلوي الأيمن أسفل التنانير الجانبية' },
    ],
    explodeVec: [-0.75, -0.25, 0],
    calloutOffset: [-1.45, 0.12, -0.4],
  },
  {
    id: 'torsion-bars',
    parentId: 'hull',
    categoryId: 'cat-running-gear',
    nameEn: 'Transverse Torsion-Bar Springs (Hull Floor)',
    nameAr: 'قضبان الالتواء العرضية (أرضية البدن)',
    overviewEn:
      'Six pairs of transverse high-strength torsion bars running across the lower hull floor to spring the left and right swing-arm suspension assemblies.',
    overviewAr:
      'ستة أزواج من قضبان الالتواء العرضية الممتدة عبر أرضية البدن السفلي لتوفير المرونة لأذرع التعليق اليسرى واليمنى.',
    functionEn:
      'Twists elastically as each road wheel traverses uneven terrain, absorbing impact energy inside the hull floor.',
    functionAr:
      'تلتوي مرونياً عند مرور عجلات السير فوق التضاريس غير المستوية، مما يمتص طاقة الصدمات داخل أرضية البدن.',
    accuracy: 'documented',
    accuracyNoteEn: 'Transverse hull torsion-bar arrangement (6 stations per side) matches documented T-90S suspension architecture.',
    accuracyNoteAr: 'توزيع قضبان الالتواء العرضية في البدن (6 محطات لكل جانب) يطابق التصميم الموثق لـ T-90S.',
    specs: [
      { labelEn: 'Spring Type', labelAr: 'نوع النابض', valueEn: 'Transverse torsion bars (6 stations/side)', valueAr: 'قضبان التواء عرضية (6 محطات/جانب)', isDocumented: true },
      { labelEn: 'Hydraulic Damper Stations', labelAr: 'مواقع المخمدات الهيدروليكية', valueEn: 'Stations 1, 2, and 6 (on side arms)', valueAr: 'المحطات 1 و 2 و 6 (على الأذرع الجانبية)', isDocumented: true },
      { labelEn: 'Bar Spring Rate / Metallurgy', labelAr: 'معامل الالتواء والسبائك', valueEn: 'Not documented', valueAr: 'غير موثق', isDocumented: false },
    ],
    relations: [
      { targetId: 'hull', relationEn: 'Anchored into opposite lower hull floor sockets', relationAr: 'مثبتة في تجاويف أرضية البدن السفلي' },
      { targetId: 'suspension-left', relationEn: 'Couples to left swing arms and dampers', relationAr: 'ترتبط بأذرع التعليق والمخمدات اليسرى' },
      { targetId: 'suspension-right', relationEn: 'Couples to right swing arms and dampers', relationAr: 'ترتبط بأذرع التعليق والمخمدات اليمنى' },
    ],
    explodeVec: [0, -0.75, 0],
    calloutOffset: [0, 0.5, 0.54],
  },
];

export const METADATA_BY_ID: Record<string, AssemblyMetadata> = Object.fromEntries(
  ASSEMBLY_METADATA.map((item) => [item.id, item])
);
