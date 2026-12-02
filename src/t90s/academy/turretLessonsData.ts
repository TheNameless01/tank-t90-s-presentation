import type { AcademyLesson } from '../types';

export const TURRET_WEAPON_LESSONS: AcademyLesson[] = [
  // =========================================================================
  // PHASE 2 · LESSON 01 — TURRET ARCHITECTURE
  // =========================================================================
  {
    id: 'acad2-01',
    number: '01',
    titleEn: 'Turret Architecture',
    titleAr: 'البنية المعمارية للبرج',
    subtitleEn: 'Integrated Welded Structure, Turret Basket, Crew Layout & Hull Interface',
    subtitleAr: 'البنية الملحومة المتكاملة، سلة البرج، توزيع الطاقم والاتصال بالبدن',
    visualMode: 'turret-architecture',
    objectivesEn: [
      'Identify the major structural and external subsystems of the welded-turret T-90S export configuration.',
      'Understand how the rotating turret shell couples to the hull race ring and carries the suspended turret basket.',
      'Locate the main gun mount, gunner station (left), and commander station (right) within the compact profile.',
      'Distinguish documented baseline fittings from variant-dependent export equipment.',
    ],
    objectivesAr: [
      'التعرف على المكونات الهيكلية والخارجية الرئيسية لبرج نسخة التصدير الملحوم T-90S.',
      'فهم كيفية ارتباط هيكل البرج الدوار بحلقة البدن وحمله لسلة البرج المعلقة.',
      'تحديد موضع المدفع الرئيسي ومحطة الرامي (يسار) ومحطة القائد (يمين) ضمن الارتفاع المنخفض.',
      'التمييز بين التجهيزات القياسية الموثقة والمعدات المتغيرة حسب دفعات التصدير.',
    ],
    explanations: [
      {
        headingEn: 'Welded Turret Shell & Hull Ring Relationship',
        headingAr: 'الهيكل الملحوم للبرج وعلاقته بحلقة البدن',
        bodyEn:
          'Standard welded-turret T-90S export production uses an angular, rolled-steel welded turret mounted on a large-diameter hull turret-ring ball bearing enabling 360° continuous rotation. (Earliest T-90 batches used a cast turret, whereas later T-90S export builds adopted the welded turret with composite cheek cavities.) Because the turret sits low on the hull (~2.23 m total vehicle roof height), internal ergonomics are tightly packaged.',
        bodyAr:
          'تعتمد دفعات التصدير القياسية لـ T-90S برجاً مضلعاً من الفولاذ المدلفن الملحوم يرتكز على محمل حلقي كبير في سطح البدن يتيح دوراناً مستمراً بمقدار 360°. (استخدمت الدفعات الأولى أبراجاً مصبوبة، بينما انتقلت النسخ اللاحقة إلى البرج الملحوم بتجاويف مركبة أمامية). يحافظ هذا التصميم على انخفاض ارتفاع الدبابة (~2.23 م) مع تعبئة داخلية مدمجة.',
        classification: 'documented',
      },
      {
        headingEn: 'Turret Basket & Two-Seat Fighting Space',
        headingAr: 'سلة البرج وتوزيع مقعدي القتال',
        bodyEn:
          'Suspended beneath the turret ring is the rotating turret basket floor (crew-bulkheads), which isolates the gunner (left of the gun breech) and commander (right of the gun breech) from the stationary hull and the rotating carousel below. The 125 mm main gun pivots in elevation through the central forward mantlet opening.',
        bodyAr:
          'تتدلى سلة البرج الدوارة (crew-bulkheads) أسفل حلقة البرج لعزل الرامي (يسار مؤخرة المدفع) والقائد (يمين المؤخرة) عن حركة الصينية السفلية الثابتة نسبياً مع البدن. يتمحور المدفع عيار 125 ملم عمودياً عبر الفتحة المركزية الأمامية في درع البرج.',
        classification: 'approximate',
      },
      {
        headingEn: 'External & Variant-Dependent Equipment',
        headingAr: 'المعدات الخارجية والتجهيزات المتغيرة حسب النسخة',
        bodyEn:
          'External assemblies include arrowhead Kontakt-5 ERA cheek wedges, 12 × 81 mm 902B Tucha smoke dischargers (6 per side), commander cupola with 12.7 mm mount, gunner/commander optical hoods, rear bustle rack, and deep-wading snorkel tube. Certain export sub-variants substitute additional ERA blocks in place of the baseline TShU-1-7 IR dazzler pods. Internal armor cavity layer thicknesses and alloys are not publicly documented.',
        bodyAr:
          'تضم التجهيزات الخارجية إسفيني Kontakt-5 الأماميين، و12 أنبوب دخان عيار 81 ملم (6 لكل جانب)، وقبة القائد بمنصة 12.7 ملم، وأغطية المناظير، وسلة التخزين الخلفية وأنبوب الغوص. تستبدل بعض دفعات التصدير حاضنات التضليل الحراري TShU-1-7 بوحدات ERA إضافية. سماكات ومواد التجاويف الداخلية غير موثقة علناً.',
        classification: 'variant-dependent',
      },
    ],
    summaryEn:
      'The T-90S welded turret integrates a low-profile structural shell, central gun trunnion bay, rotating crew basket, and modular external protection/sighting housings over a 360° hull bearing.',
    summaryAr:
      'يجمع برج T-90S الملحوم بين هيكل منخفض الارتفاع، وحيز مركزي لمرتكزات المدفع، وسلة دوارة للطاقم، ووحدات حماية ورصد خارجية فوق محمل حلقي بزاوية 360°.',
    linkedAssemblies: [
      {
        assemblyId: 'turret',
        modeledIn3D: true,
        classification: 'documented',
        roleEn: 'Complete rotating turret root assembly riding on the hull turret ring.',
        roleAr: 'المجموعة الأم للبرج الدوار المرتكز على حلقة البدن.',
      },
      {
        assemblyId: 'turret-shell',
        modeledIn3D: true,
        classification: 'illustrative',
        roleEn: 'Main welded armor body, bustle rack, and rear snorkel tube.',
        roleAr: 'الهيكل الملحوم الرئيسي وسلة التخزين وأنبوب الغوص.',
        limitationEn: 'Internal composite armor cavity composition is not documented.',
        limitationAr: 'مكونات تجاويف الدرع المركب الداخلية غير موثقة.',
      },
      {
        assemblyId: 'crew-bulkheads',
        modeledIn3D: true,
        classification: 'illustrative',
        roleEn: 'Rotating turret basket floor ring & rear engine firewall separation.',
        roleAr: 'حلقة أرضية سلة البرج الدوارة والحاجز الفاصل عن المحرك.',
      },
      {
        assemblyId: 'gunner-station',
        modeledIn3D: true,
        classification: 'approximate',
        roleEn: 'Left turret crew position beside the gun breech.',
        roleAr: 'محطة الرامي على الجانب الأيسر بمحاذاة المؤخرة.',
      },
      {
        assemblyId: 'commander-station',
        modeledIn3D: true,
        classification: 'approximate',
        roleEn: 'Right turret crew position beneath the rotating cupola.',
        roleAr: 'محطة القائد على الجانب الأيمن أسفل القبة الدوارة.',
      },
      {
        assemblyId: 'turret-era',
        modeledIn3D: true,
        classification: 'illustrative',
        roleEn: 'Signature arrowhead Kontakt-5 external wedge array.',
        roleAr: 'وحدات Kontakt-5 الإسفينية الأمامية.',
      },
      {
        assemblyId: 'smoke-launchers',
        modeledIn3D: true,
        classification: 'documented',
        roleEn: 'Twelve 81 mm 902B Tucha smoke grenade tubes (6 per flank).',
        roleAr: 'قواذف الدخان 902B Tucha عيار 81 ملم (6 أنابيب لكل جانب).',
      },
    ],
    terminology: [
      {
        termEn: 'Turret Ring Bearing',
        termAr: 'محمل حلقة البرج',
        definitionEn: 'Large-diameter toothed ball race coupling the rotating turret mass to the hull roof.',
        definitionAr: 'محمل حلقي مسنن كبير القطر يربط كتلة البرج الدوارة بسقف البدن.',
      },
      {
        termEn: 'Turret Basket',
        termAr: 'سلة البرج',
        definitionEn: 'Suspended floor and frame rotating with the turret to carry crew seats and controls.',
        definitionAr: 'هيكل وأرضية معلقة تدور مع البرج لحمل مقاعد الطاقم ووحدات التحكم.',
      },
      {
        termEn: 'Arrowhead ERA',
        termAr: 'الحماية التفاعلية الإسفينية',
        definitionEn: 'Angled external modularKontakt-5 blocks flanking the main gun mantlet.',
        definitionAr: 'كتل حماية خارجية مائلة على شكل رأس سهم تحيط بفتحة المدفع.',
      },
    ],
    quiz: [
      {
        id: 'q2-01-1',
        questionEn: 'Where are the gunner and commander positioned inside the T-90S turret basket?',
        questionAr: 'أين يتمركز الرامي والقائد داخل سلة البرج في الدبابة T-90S؟',
        optionsEn: [
          'Gunner to the left of the main gun breech; commander to the right beneath the cupola',
          'Both side-by-side in front of the hull glacis',
          'Loader on the left and commander directly behind the breech',
        ],
        optionsAr: [
          'الرامي يسار مؤخرة المدفع، والقائد يمين المؤخرة أسفل القبة الدوارة',
          'كلاهما جنباً إلى جنب في مقدمة البدن',
          'الملقم البشري على اليسار والقائد خلف المؤخرة مباشرة',
        ],
        correctIndex: 0,
        feedbackCorrectEn: 'Correct. With the carousel autoloader replacing a human loader, the gunner sits on the left and the commander on the right of the 125 mm breech.',
        feedbackCorrectAr: 'صحيح. مع وجود الملقم الآلي الدائري، يجلس الرامي على اليسار والقائد على اليمين من مؤخرة المدفع عيار 125 ملم.',
        feedbackWrongEn: 'Incorrect. The driver sits forward in the hull; inside the turret, the gunner is on the left and the commander is on the right (there is no fourth loader crewman).',
        feedbackWrongAr: 'غير صحيح. السائق في مقدمة البدن، وداخل البرج يجلس الرامي يسار المدفع والقائد يمينه دون ملقم بشري رابع.',
      },
    ],
    references: [
      {
        sourceEn: 'Uralvagonzavod / Rosoboronexport T-90S Export Overview',
        sourceAr: 'الوثائق التعريفية للمنتج T-90S (Uralvagonzavod / Rosoboronexport)',
        scopeEn: 'Welded turret geometry, ~2.23 m roof height, 3-crew layout, external Kontakt-5 & Tucha placement.',
        scopeAr: 'هندسة البرج الملحوم، الارتفاع ~2.23 م، طاقم من 3 أفراد، ومواضع Kontakt-5 وقواذف الدخان.',
      },
      {
        sourceEn: 'Public Defense Reference Surveys (T-90 vs T-90S Export Variants)',
        sourceAr: 'المراجع الدفاعية العامة حول فروق نسخ التصدير T-90S',
        scopeEn: 'Transition from early cast turrets to welded export turrets and customer-dependent IR dazzler vs. ERA pods.',
        scopeAr: 'الانتقال من البرج المصبوب للبرج الملحوم واختلاف تجهيزات التضليل الحراري حسب العميل.',
      },
    ],
  },

  // =========================================================================
  // PHASE 2 · LESSON 02 — MAIN GUN ARCHITECTURE
  // =========================================================================
  {
    id: 'acad2-02',
    number: '02',
    titleEn: 'Main Gun Architecture',
    titleAr: 'البنية الهندسية للمدفع الرئيسي',
    subtitleEn: '125 mm Smoothbore Family, Barrel Subsystems, Breech & Trunnion Mount',
    subtitleAr: 'عائلة المدافع الملساء عيار 125 ملم، السبطانة، المؤخرة والمرتكز',
    visualMode: 'main-gun-cutaway',
    objectivesEn: [
      'Understand the engineering architecture of the 125 mm smoothbore main gun family on T-90S export tanks.',
      'Identify the thermal shroud, bore evacuator, muzzle reference sensor, breech block, and recoil cradle.',
      'Distinguish baseline 2A46M vs. upgraded 2A46M-5 configurations across export production batches.',
    ],
    objectivesAr: [
      'فهم البنية الهندسية لعائلة المدافع الملساء عيار 125 ملم في دبابات التصدير T-90S.',
      'التعرف على الغلاف الحراري، مفرغ الغازات، مرجع الفوهة، كتلة المؤخرة ومهد الارتداد.',
      'التمييز بين الطراز القياسي 2A46M والطراز المحدث 2A46M-5 عبر دفعات التصدير المختلفة.',
    ],
    explanations: [
      {
        headingEn: '125 mm Smoothbore Family (Variant-Dependent Model)',
        headingAr: 'عائلة المدفع 125 ملم أملس السبطانة (حسب الدفعة)',
        bodyEn:
          'T-90S export configurations utilize the Russian 125 mm smoothbore tank gun family. Standard earlier/baseline T-90S export tanks mount the 2A46M gun, whereas later upgraded export production batches (such as newer T-90S / T-90MS-influenced orders) incorporate the stiffer, improved 2A46M-5 barrel assembly. Because exact gun sub-model depends on production batch and customer contract, both are noted rather than assuming a single model for every vehicle.',
        bodyAr:
          'تستخدم نسخ التصدير T-90S عائلة المدافع الروسية الملساء عيار 125 ملم. حملت الدفعات القياسية الأولى الطراز 2A46M، بينما اعتمدت الدفعات المحدثة اللاحقة الطراز المحسن 2A46M-5 الأكثر صلابة. وبما أن الطراز الدقيق يعتمد على سنة الإنتاج وعقد التصدير، يتم توضيح هذا التفاوت دون افتراض طراز واحد لكل مركبة.',
        classification: 'variant-dependent',
      },
      {
        headingEn: 'Barrel, Thermal Sleeve, Bore Evacuator & Muzzle Reference',
        headingAr: 'السبطانة، الغلاف الحراري، مفرغ الغازات ومرجع الفوهة',
        bodyEn:
          'Outside the turret mantlet, the 125 mm barrel is wrapped in a segmented light-alloy/composite thermal shroud (four main sections) that equalizes circumferential barrel temperature to prevent thermal bending from sun or crosswinds. Near mid-barrel sits the cylindrical bore evacuator (fume extractor), which creates a forward pressure-differential sweep to clear residual gases away from the fighting compartment when the breech opens. At the muzzle tip sits a small muzzle-reference sensor mirror bracket.',
        bodyAr:
          'خارج درع البرج، تُغلف السبطانة بغلاف عازل حراري مجزأ (أربعة مقاطع) يوازن درجة الحرارة حول محيط السبطانة لمنع تقوسها بفعل الشمس أو الرياح. وفي المنتصف يتوضع مفرغ الغازات الأسطواني الذي يسحب الغازات المتبقية للأمام عند فتح المؤخرة، بينما يحمل طرف الفوهة حامل مرجع الفوهة البصري.',
        classification: 'documented',
      },
      {
        headingEn: 'Breech Assembly, Cradle & Structural Trunnion Mount',
        headingAr: 'كتلة المؤخرة والمهد ومرتكز التثبيت الهيكلي',
        bodyEn:
          'Inside the turret (gun-breech), the barrel rear threads into a heavy breech ring housing a semi-automatic horizontal sliding wedge block. The gun slides axially inside a cradle supported by twin horizontal trunnion bearings anchored directly to the welded turret cheeks, allowing vertical elevation pivoting while transferring firing reaction forces through the recoil cylinders into the turret structure. Exact rifling-free bore tolerances and steel metallurgy are not documented.',
        bodyAr:
          'داخل البرج (gun-breech)، تتصل السبطانة بحلقة المؤخرة التي تضم كتلة إغلاق إسفينية أفقية نصف آلية. تنزلق مجموعة السبطانة محورياً داخل مهد محمول على مرتكزين أفقيين مثبتين بهيكل البرج، مما يسمح بالحركة العمودية مع نقل القوى عبر أسطوانات الارتداد. الخلوصات الدقيقة وتركيب السبائك الفولاذية غير موثقة.',
        classification: 'approximate',
      },
    ],
    summaryEn:
      'The 125 mm smoothbore assembly combines an externally shrouded barrel (main-gun) with an internal wedge breech and trunnion-mounted recoil cradle (gun-breech), spanning 2A46M and 2A46M-5 export batches.',
    summaryAr:
      'يجمع المدفع أملس السبطانة 125 ملم بين سبطانة مغلفة حرارياً (main-gun) ومؤخرة إسفينية ومهد ارتداد على مرتكزات داخلية (gun-breech)، ضمن عائلة 2A46M و 2A46M-5.',
    linkedAssemblies: [
      {
        assemblyId: 'main-gun',
        modeledIn3D: true,
        classification: 'documented',
        roleEn: 'External 125 mm smoothbore barrel, 4-segment thermal shroud, bore evacuator, mantlet & muzzle sensor.',
        roleAr: 'السبطانة الخارجية 125 ملم مع الغلاف الحراري ومفرغ الغازات ومرجع الفوهة.',
      },
      {
        assemblyId: 'gun-breech',
        modeledIn3D: true,
        classification: 'approximate',
        roleEn: 'Internal breech block, cradle sleeve, hydraulic recoil buffers & elevation trunnions.',
        roleAr: 'كتلة المؤخرة الداخلية والمهد وأسطوانات الارتداد ومرتكزات الارتفاع.',
        limitationEn: 'Internal wedge spring kinematics and barrel bore tolerances are not documented.',
        limitationAr: 'تفاصيل نوابض المؤخرة الداخلية وخلوصات السبطانة غير موثقة.',
      },
      {
        assemblyId: 'turret-shell',
        modeledIn3D: true,
        classification: 'documented',
        roleEn: 'Provides armored trunnion mounts supporting the weight and reaction loads of the cannon.',
        roleAr: 'يوفر حوامل المرتكزات المدرعة التي تسند وزن المدفع وقوى رد الفعل.',
      },
    ],
    terminology: [
      {
        termEn: 'Thermal Shroud (Sleeve)',
        termAr: 'الغلاف الحراري للسبطانة',
        definitionEn: 'Segmented insulating jacket minimizing uneven thermal expansion and barrel droop.',
        definitionAr: 'غلاف عازل مجزأ يحد من التمدد الحراري غير المتساوي وانحناء السبطانة.',
      },
      {
        termEn: 'Bore Evacuator',
        termAr: 'مفرغ الغازات',
        definitionEn: 'Mid-barrel pressure reservoir that vents residual gases forward through the muzzle.',
        definitionAr: 'خزان ضغط وسطي يطرد غازات الاحتراق للأمام عبر الفوهة لمنع دخولها للمقصورة.',
      },
      {
        termEn: 'Trunnion Bearings',
        termAr: 'محامل المرتكزات',
        definitionEn: 'Horizontal pivot pins anchoring the gun cradle to the turret walls for elevation/depression.',
        definitionAr: 'محاور ارتكاز أفقية تثبت مهد المدفع بجدران البرج وتسمح بالحركة الرأسية.',
      },
    ],
    quiz: [
      {
        id: 'q2-02-1',
        questionEn: 'What engineering problem does the segmented thermal shroud on the 125 mm barrel address?',
        questionAr: 'ما المشكلة الهندسية التي يعالجها الغلاف الحراري المجزأ على سبطانة المدفع 125 ملم؟',
        optionsEn: [
          'Uneven heating from sunlight or crosswinds that could cause slight barrel bending',
          'Increasing the RPM of the V-92S2 cooling fan',
          'Spinning the azimuth turret ring gear',
        ],
        optionsAr: [
          'التسخين غير المتساوي بفعل الشمس أو الرياح الذي قد يسبب تقوساً طفيفاً للسبطانة',
          'رفع سرعة دوران مروحة التبريد الخلفية',
          'تدوير ترس حلقة البرج',
        ],
        correctIndex: 0,
        feedbackCorrectEn: 'Correct. An insulated thermal sleeve equalizes barrel tube temperatures circumferentially, limiting thermal droop.',
        feedbackCorrectAr: 'صحيح. يوازن الغلاف العازل الحرارة حول محيط السبطانة مما يقلل التشوه الحراري.',
        feedbackWrongEn: 'Incorrect. The thermal sleeve protects the external barrel steel from asymmetric environmental heating/cooling.',
        feedbackWrongAr: 'غير صحيح. وظيفة الغلاف الحراري هي تقليل تفاوت درجات الحرارة على السبطانة المعدنية الخارجية.',
      },
      {
        id: 'q2-02-2',
        questionEn: 'Which statement accurately reflects the 125 mm gun model across T-90S export batches?',
        questionAr: 'أي عبارة تصف بدقة طراز المدفع عيار 125 ملم عبر دفعات التصدير T-90S؟',
        optionsEn: [
          'Baseline T-90S uses the 2A46M family while later upgraded export batches use the 2A46M-5',
          'All T-90S tanks ever produced use an identical rifled 105 mm cannon',
          'The T-90S has no breech ring inside the turret',
        ],
        optionsAr: [
          'استخدمت النسخ القياسية طراز 2A46M بينما اعتمدت الدفعات المحدثة اللاحقة طراز 2A46M-5',
          'تستخدم كل دبابات T-90S مدفعاً محلزناً عيار 105 ملم',
          'لا يحتوي البرج على حلقة مؤخرة داخلية',
        ],
        correctIndex: 0,
        feedbackCorrectEn: 'Correct. Export production transitioned from the baseline 2A46M to the improved 2A46M-5 in later upgraded batches.',
        feedbackCorrectAr: 'صحيح. انتقلت دفعات التصدير من الطراز القياسي 2A46M إلى الطراز المحسن 2A46M-5 في الترقيات اللاحقة.',
        feedbackWrongEn: 'Incorrect. The T-90S mounts a 125 mm smoothbore cannon (2A46M baseline or 2A46M-5 in later batches) anchored to an internal breech.',
        feedbackWrongAr: 'غير صحيح. المدفع أملس السبطانة عيار 125 ملم ويتغير طرازه الدقيق (2A46M أو 2A46M-5) حسب الدفعة.',
      },
    ],
    references: [
      {
        sourceEn: 'Public 2A46M / 2A46M-5 125 mm Tank Gun Technical Overviews',
        sourceAr: 'المراجع التقنية العامة لعائلة مدافع الدبابات 2A46M و 2A46M-5',
        scopeEn: 'Smoothbore layout, segmented thermal sleeve, bore evacuator, and horizontal wedge breech architecture.',
        scopeAr: 'البنية ملساء السبطانة، الغلاف الحراري المجزأ، مفرغ الغازات والمؤخرة الإسفينية.',
      },
    ],
  },

  // =========================================================================
  // PHASE 2 · LESSON 03 — RECOIL SYSTEM (CONCEPTUAL ANIMATION)
  // =========================================================================
  {
    id: 'acad2-03',
    number: '03',
    titleEn: 'Recoil System',
    titleAr: 'منظومة امتصاص الارتداد والرجوع',
    subtitleEn: 'Conservation of Momentum, Hydraulic Buffers & Counter-Recoil Return',
    subtitleAr: 'مبدأ حفظ الزخم، المخمدات الهيدروليكية، وآلية الإرجاع لموضع الأصل',
    visualMode: 'recoil-system',
    objectivesEn: [
      'Explain the basic physics of recoil through conservation of linear momentum.',
      'Understand why controlled recoil stroke length protects turret trunnions and internal crew space.',
      'Distinguish the roles of the hydraulic recoil brake (energy dissipation) and the recuperator (stored return force).',
      'Recognize the difference between a safe conceptual motion cycle and undocumented hydraulic/pressure parameters.',
    ],
    objectivesAr: [
      'تفسير سبب حدوث الارتداد فيزيائياً اعتماداً على مبدأ حفظ الزخم الخطي.',
      'فهم أهمية التحكم في مسافة الارتداد لحماية مرتكزات البرج وحيز الطاقم الداخلي.',
      'التمييز بين وظيفة مخمد الارتداد الهيدروليكي (تبديد الطاقة) والمرجع (تخزين طاقة الإعادة).',
      'إدراك الفارق بين المحاكاة المفاهيمية الآمنة وبين القيم الهيدروليكية غير الموثقة.',
    ],
    explanations: [
      {
        headingEn: 'Why Recoil Occurs & Why It Must Be Managed',
        headingAr: 'سبب الارتداد وضرورة التحكم الميكانيكي فيه',
        bodyEn:
          'By conservation of linear momentum, any large forward impulse on a heavy cannon assembly produces an equal and opposite rearward impulse on the recoiling barrel and breech mass. If the gun were rigidly bolted to the turret without axial compliance, instantaneous shock loads would exceed the structural limits of the trunnion bearings, turret ring, and sensitive optical sights.',
        bodyAr:
          'وفق مبدأ حفظ الزخم الخطي، يولد أي دفع أمامي كبير قوة رد فعل خلفية مساوية ومعاكسة على كتلة السبطانة والمؤخرة. لو ثبت المدفع بصلابة تامة دون حرية حركة محورية، لتجاوزت أحمال الصدمة اللحظية حدود تحمل محامل المرتكز وحلقة البرج والمناظير الحساسة.',
        classification: 'documented',
      },
      {
        headingEn: 'Recoil Brake & Recuperator Principle (Illustrative)',
        headingAr: 'مبدأ مخمد الارتداد والمرجع (تمثيل توضيحي)',
        bodyEn:
          'A tank recoil system spreads rearward energy deceleration smoothly over a controlled axial travel distance inside the gun cradle (gun-breech). Conceptually, a hydraulic recoil brake forces fluid through metering orifices to convert kinetic energy into heat, while a hydro-pneumatic recuperator compresses gas/fluid during the rearward stroke so it smoothly pushes the recoiling mass back to battery position.',
        bodyAr:
          'توزع منظومة الارتداد تبديد الطاقة الخلفية تدريجياً عبر شوط حركة محوري مضبوط داخل المهد (gun-breech). مفاهيمياً، يدفع مخمد الارتداد الهيدروليكي السائل عبر فتحات معايرة لتحويل الطاقة الحركية إلى حرارة، بينما يضغط المرجع الهيدروهوائي غازاً ليعيد مجموعة السبطانة بسلاسة إلى موضعها الأصلي.',
        classification: 'illustrative',
      },
      {
        headingEn: 'Undocumented Internal Specifications',
        headingAr: 'المعايير الداخلية غير الموثقة',
        bodyEn:
          'The accompanying animation demonstrates the conceptual three-phase mechanical loop (Rest → Rearward Recoil & Compression → Controlled Counter-Recoil Return). Exact peak hydraulic bar pressures, orifice throttling profiles, nitrogen charge pressures, and recoil travel in millimeters are not documented here and no firing calculations are modeled.',
        bodyAr:
          'يوضح الرسم المتحرك المرفق الدورة المفاهيمية ذات المراحل الثلاث (السكون ← الارتداد والانضغاط ← العودة المنضبطة). أما قيم الضغط الهيدروليكي القصوى وأقطار الفوهات وضغط النيتروجين ومسافة الشوط الدقيقة بالمليمتر فغير موثقة ولا تُجرى أي حسابات إطلاق.',
        classification: 'not-documented',
      },
    ],
    summaryEn:
      'Recoil-management hardware in gun-breech turns an abrupt rearward impulse into a gentle, damped stroke inside the cradle before the recuperator smoothly returns the gun forward.',
    summaryAr:
      'تحوّل منظومة الارتداد داخل gun-breech صدمة رد الفعل المفاجئة إلى حركة مخمدة ومتدرجة داخل المهد، ثم يعيد المرجع السبطانة بسلاسة لموضعها.',
    linkedAssemblies: [
      {
        assemblyId: 'gun-breech',
        modeledIn3D: true,
        classification: 'approximate',
        roleEn: 'Houses the twin recoil cylinders, breech ring, and sliding cradle sleeves.',
        roleAr: 'يضم أسطوانتي الارتداد وحلقة المؤخرة وأكمام الانزلاق داخل المهد.',
        limitationEn: 'Internal metering rods, seals, and gas chambers are shown conceptually in Academy animation only.',
        limitationAr: 'قضبان المعايرة الداخلية والأختام وغرف الغاز تُعرض مفاهيمياً في رسم الأكاديمية فقط.',
      },
      {
        assemblyId: 'main-gun',
        modeledIn3D: true,
        classification: 'documented',
        roleEn: 'Recoiling barrel mass sliding axially relative to the turret mantlet.',
        roleAr: 'كتلة السبطانة المرتدة التي تنزلق محورياً بالنسبة لدرع البرج.',
      },
      {
        assemblyId: 'turret-shell',
        modeledIn3D: true,
        classification: 'documented',
        roleEn: 'Absorbs damped trunnion reaction forces across the welded front cheeks.',
        roleAr: 'يمتص قوى رد الفعل المخمدة عبر حوامل المرتكزات في الهيكل الملحوم.',
      },
    ],
    terminology: [
      {
        termEn: 'Hydraulic Recoil Brake',
        termAr: 'مخمد الارتداد الهيدروليكي',
        definitionEn: 'Fluid-filled cylinder dissipating rearward kinetic energy through controlled orifice throttling.',
        definitionAr: 'أسطوانة مملوءة بسائل تبدد الطاقة الحركية الخلفية عبر فتحات خانقة مضبوطة.',
      },
      {
        termEn: 'Recuperator (Counter-Recoil)',
        termAr: 'المرجع (الإعادة لموضع الأصل)',
        definitionEn: 'Energy-storing cylinder that smoothly returns the barrel and breech forward to battery.',
        definitionAr: 'أسطوانة تخزن الطاقة أثناء الارتداد لإعادة السبطانة والمؤخرة بسلاسة للأمام.',
      },
      {
        termEn: 'Recoil Guard',
        termAr: 'حاجز أمان الارتداد',
        definitionEn: 'Protective cage behind the breech shielding crew stations from axial rearward travel.',
        definitionAr: 'واقي معدني خلف المؤخرة يفصل الطاقم عن نطاق الحركة المحورية للارتداد.',
      },
    ],
    quiz: [
      {
        id: 'q2-03-1',
        questionEn: 'Why must a tank gun mount include a recoil-management system rather than bolting rigidly to the turret?',
        questionAr: 'لماذا يجب تزويد مدفع الدبابة بمنظومة ارتداد بدلاً من تثبيته بصلابة تامة في البرج؟',
        optionsEn: [
          'To spread momentum absorption over a damped stroke and protect trunnions, turret ring, and optics',
          'To rotate the turret 360 degrees faster',
          'To pump diesel fuel into the V-92S2 engine',
        ],
        optionsAr: [
          'لتوزيع امتصاص الزخم عبر شوط مخمد وحماية المرتكزات وحلقة البرج والمناظير',
          'لتسريع دوران البرج 360 درجة',
          'لضخ وقود الديزل إلى المحرك V-92S2',
        ],
        correctIndex: 0,
        feedbackCorrectEn: 'Correct. Damping the impulse over a controlled stroke prevents destructive peak forces on structural trunnions and sighting instruments.',
        feedbackCorrectAr: 'صحيح. تخميد الصدمة عبر شوط مضبوط يمنع وصول قوى ذروية مدمرة إلى المرتكزات والمناظير.',
        feedbackWrongEn: 'Incorrect. Without hydraulic damping and controlled travel, peak reaction forces would damage the turret mountings and optics.',
        feedbackWrongAr: 'غير صحيح. دون التخميد الهيدروليكي وشوط الحركة المضبوط، ستتضرر المرتكزات والأنظمة البصرية.',
      },
    ],
    references: [
      {
        sourceEn: 'Classical Ordnance Recoil Mechanics & 2A46M Cradle Structural Layout',
        sourceAr: 'مبادئ ميكانيكا الارتداد العامة والتخطيط الهيكلي لمهد 2A46M',
        scopeEn: 'Conceptual separation of hydraulic damping (recoil brake) and pneumatic return (recuperator); internal pressures not documented.',
        scopeAr: 'الفصل المفاهيمي بين التخميد الهيدروليكي والإرجاع؛ الضغوط الداخلية غير موثقة.',
      },
    ],
  },

  // =========================================================================
  // PHASE 2 · LESSON 04 — AUTOLOADER ARCHITECTURE (CONCEPTUAL ANIMATION)
  // =========================================================================
  {
    id: 'acad2-04',
    number: '04',
    titleEn: 'Autoloader Architecture',
    titleAr: 'البنية الهندسية للملقم الآلي',
    subtitleEn: 'AZ-184 Carousel Concept, Subsystems, Crew Ergonomics & Design Trade-offs',
    subtitleAr: 'مفهوم الصينية الدوارة AZ-184، الأنظمة الفرعية، وتوزيع الطاقم',
    visualMode: 'autoloader-carousel',
    objectivesEn: [
      'Explain why the T-90S employs an electromechanical carousel autoloader rather than a fourth human crewman.',
      'Identify the major conceptual subsystems: hull-floor 22-cassette carousel, vertical hoist lift, and rammer housing.',
      'Analyze the architectural trade-offs in internal space, silhouette height, and crew workload.',
    ],
    objectivesAr: [
      'تفسير سبب اعتماد T-90S على ملقم آلي دائري بدلاً من فرد طاقم رابع.',
      'التعرف على المكونات المفاهيمية الرئيسية: صينية الـ 22 حاوية، آلية الرفع العمودية، وصندوق الدافع.',
      'تحليل المفاضلات التصميمية من حيث الحيز الداخلي، انخفاض ارتفاع البرج، وعبء العمل.',
    ],
    explanations: [
      {
        headingEn: 'Why an Autoloader & 3-Person Crew Layout',
        headingAr: 'أهمية الملقم الآلي واقتصاد الطاقم (3 أفراد)',
        bodyEn:
          'Mechanizing ammunition transfer lets the T-90S operate with a crew of three (driver, gunner, commander) instead of four. Removing a standing human loader greatly shrinks turret internal volume required for maneuvering long 125 mm rounds, enabling the notably low ~2.23 m roof profile and lighter ~46.5 t combat weight.',
        bodyAr:
          'يتيح التلقيم الميكانيكي تشغيل الدبابة بطاقم من ثلاثة أفراد (سائق، رامٍ، قائد) بدلاً من أربعة. وبإلغاء الحاجة لحيز وقوف وحركة ملقم بشري، يتقلص الحجم الداخلي للبرج مما يحقق الارتفاع المنخفض (~2.23 م) والوزن القتالي الخفيف نسبياً (~46.5 طن).',
        classification: 'documented',
      },
      {
        headingEn: 'AZ-184 Carousel & Vertical Transfer Architecture',
        headingAr: 'بنية صينية AZ-184 وآلية النقل العمودي',
        bodyEn:
          'Mounted flat on the hull floor beneath the turret basket is the AZ-184 circular conveyor (autoloader-carousel) holding 22 radially stowed two-piece cassettes (projectile + propellant). Behind the gun breech sits the vertical lift arm and chain-rammer housing (autoloader-hoist). Conceptually, rotating the ring aligns a cassette beneath the rear lift channel, elevating it toward the breech plane—a mechanical bridge connecting hull-floor storage with the turret cannon.',
        bodyAr:
          'تتوضع صينية AZ-184 (autoloader-carousel) أفقياً على أرضية البدن أسفل سلة البرج وتتسع لـ 22 حاوية شعاعية ثنائية القطع. وخلف مؤخرة المدفع تتمركز رافعة عمودية ودافع سلسلي (autoloader-hoist). مفاهيمياً، تدور الصينية لمحاذاة الحاوية أسفل مجرى الرفع لترفعها نحو محور المدفع في البرج.',
        classification: 'illustrative',
      },
      {
        headingEn: 'Design Trade-Offs & Undocumented Operational Parameters',
        headingAr: 'المفاضلات الهندسية وحدود التوثيق العام',
        bodyEn:
          'Trade-offs of a low hull-floor carousel include reduced armor cross-section and compact turret size, balanced against reduced crew availability for non-combat maintenance tasks and mechanical complexity beneath the crew basket. Exact cycle timings, motor gear ratios, safety interlock logic, and operational loading steps are omitted and not documented here.',
        bodyAr:
          'تشمل مفاضلات هذا التصميم صغر المقطع الأمامي وانخفاض الكتلة، مقابل تقليص عدد أفراد الطاقم للمهام الميدانية وتعقيد الآلية الميكانيكية أسفل السلة. التوقيت الدقيق للدورة ونسب التروس وإجراءات التشغيل التفصيلية غير مدرجة ولا موثقة هنا.',
        classification: 'not-documented',
      },
    ],
    summaryEn:
      'The AZ-184 carousel (autoloader) links low-mounted hull storage (autoloader-carousel) with the turret gun (gun-breech) via a rear vertical hoist (autoloader-hoist), shrinking turret volume to fit a 3-person crew.',
    summaryAr:
      'يربط الملقم الآلي الدائري AZ-184 (autoloader) التخزين المنخفض في البدن (autoloader-carousel) بالمدفع (gun-breech) عبر رافعة خلفية (autoloader-hoist) مما يقلص حجم البرج.',
    linkedAssemblies: [
      {
        assemblyId: 'autoloader',
        modeledIn3D: true,
        classification: 'illustrative',
        roleEn: 'Complete AZ-184 electromechanical autoloader & breech subsystem.',
        roleAr: 'منظومة الملقم الآلي الكهروميكانيكية الكاملة AZ-184.',
      },
      {
        assemblyId: 'autoloader-carousel',
        modeledIn3D: true,
        classification: 'illustrative',
        roleEn: '22-cassette horizontal rotating conveyor ring on the lower hull floor.',
        roleAr: 'صينية التدوير الأفقية ذات 22 حاوية على أرضية البدن.',
      },
      {
        assemblyId: 'autoloader-hoist',
        modeledIn3D: true,
        classification: 'approximate',
        roleEn: 'Vertical elevator rail & rammer housing behind the breech.',
        roleAr: 'سكة الرفع العمودية وصندوق الدافع خلف المؤخرة.',
        limitationEn: 'Abstract kinematic demonstration only; exact motor gearboxes and timing logic are not modeled.',
        limitationAr: 'عرض حركي مجرد فقط؛ علب التروس وتوقيت التشغيل الفعلي غير منمذجة.',
      },
      {
        assemblyId: 'crew-bulkheads',
        modeledIn3D: true,
        classification: 'illustrative',
        roleEn: 'Turret basket floor protecting crew from rotating carousel parts below.',
        roleAr: 'أرضية سلة البرج التي تفصل الطاقم عن دوران الصينية بالأسفل.',
      },
    ],
    terminology: [
      {
        termEn: 'Carousel Conveyor (AZ-184)',
        termAr: 'الصينية الدوارة (AZ-184)',
        definitionEn: 'Circular hull-floor rotary magazine indexing selected two-piece cassettes to the rear lift.',
        definitionAr: 'مخزن دائري دوار بأرضية البدن يوجه الحاويات المحددة نحو الرافعة الخلفية.',
      },
      {
        termEn: 'Two-Piece Ammunition',
        termAr: 'ذخيرة ثنائية القطع',
        definitionEn: 'Separated projectile and propellant charge components stacked within each carousel cassette.',
        definitionAr: 'فصل المقذوف عن حشوة الدفع داخل حاوية واحدة لتسهيل التعامل الميكانيكي.',
      },
      {
        termEn: 'Vertical Cassette Hoist',
        termAr: 'رافعة الحاويات العمودية',
        definitionEn: 'Rear elevator mechanism raising stowed components from the hull floor to the turret gun axis.',
        definitionAr: 'آلية رفع خلفية تنقل المكونات من أرضية البدن إلى مستوى محور المدفع بالبرج.',
      },
    ],
    quiz: [
      {
        id: 'q2-04-1',
        questionEn: 'How does the carousel autoloader influence the overall architecture of the T-90S?',
        questionAr: 'كيف يؤثر الملقم الآلي الدائري في البنية العامة للدبابة T-90S؟',
        optionsEn: [
          'It replaces a fourth human loader, allowing a smaller, lower-profile turret for three crewmen',
          'It mounts on top of the commander cupola roof',
          'It eliminates the need for a hull turret ring',
        ],
        optionsAr: [
          'يغني عن فرد طاقم رابع، مما يسمح بتصغير حجم البرج وخفض ارتفاعه لثلاثة أفراد فقط',
          'يُثبت فوق سطح قبة القائد الخارجية',
          'يلغي الحاجة إلى حلقة دوران البرج',
        ],
        correctIndex: 0,
        feedbackCorrectEn: 'Correct. Automating round transfer shrinks the turret volume needed for crew work, directly enabling the low silhouette and 3-person crew.',
        feedbackCorrectAr: 'صحيح. أتمتة نقل الذخيرة تقلص الحجم المطلوب للعمل داخل البرج مما يتيح تصميماً منخفضاً لطاقم من 3 أفراد.',
        feedbackWrongEn: 'Incorrect. The autoloader sits beneath the turret basket on the hull floor so three crewmen can operate a compact turret.',
        feedbackWrongAr: 'غير صحيح. يتموضع الملقم في أرضية البدن أسفل سلة البرج لتشغيل برج مدمج بثلاثة أفراد.',
      },
    ],
    references: [
      {
        sourceEn: 'Public T-72 / T-90S AZ-184 Autoloader Architectural Overviews',
        sourceAr: 'المراجع الهندسية العامة لمنظومة التلقيم الدائري AZ-184 في T-90S',
        scopeEn: '22-cassette floor ring layout, vertical lift concept, and 3-crew turret volume reduction.',
        scopeAr: 'تخطيط 22 حاوية بأرضية البدن، مبدأ الرفع العمودي، وتقليص حجم البرج.',
      },
    ],
  },

  // =========================================================================
  // PHASE 2 · LESSON 05 — AMMUNITION COMPARTMENT ARCHITECTURE
  // =========================================================================
  {
    id: 'acad2-05',
    number: '05',
    titleEn: 'Ammunition Compartment Architecture',
    titleAr: 'هندسة حجرة وتوزيع الذخيرة',
    subtitleEn: 'Hull-Floor Carousel Layout, Auxiliary Stowage & Survivability Trade-offs',
    subtitleAr: 'تخطيط صينية أرضية البدن، التخزين الإضافي، ومفاضلات البقائية الهندسية',
    visualMode: 'ammunition-storage',
    objectivesEn: [
      'Understand the spatial division between ready-use carousel storage and auxiliary hull/turret stowage.',
      'Describe two-piece round arrangement conceptually without any energetic or preparation details.',
      'Compare low-silhouette floor storage with external bustle configurations across tank generations.',
    ],
    objectivesAr: [
      'فهم التوزيع المكاني بين صينية الذخيرة الجاهزة وأماكن التخزين الإضافية في البدن.',
      'وصف ترتيب الذخيرة ثنائية القطع مفاهيمياً دون أي تفاصيل إنشائية أو تجهيزية.',
      'مقارنة التخزين المنخفض بأرضية البدن مع تصاميم التخزين الخلفية عبر أجيال الدبابات.',
    ],
    explanations: [
      {
        headingEn: 'Ready-Use Carousel vs. Auxiliary Internal Racks',
        headingAr: 'الصينية الجاهزة مقابل الحوامل الإضافية الداخلية',
        bodyEn:
          'In the T-90S baseline export configuration, 22 two-piece rounds sit ready in the lower hull carousel (autoloader-carousel), positioned in the lowest armored zone of the hull behind the thick front glacis and heavy road-wheel suspension. Roughly 20–21 additional rounds (totaling ~42–43 rounds, variant dependent) are stowed in stationary racks within hull/compartment recesses.',
        bodyAr:
          'في النسخة القياسية من T-90S، تُرتب 22 طلقة جاهزة داخل الصينية الدوارة في أدنى جزء من البدن خلف الصفيحة الأمامية السميكة وعجلات السير. وتُخزن قرابة 20–21 طلقة إضافية (بمجموع نحو 42–43 طلقة حسب النسخة) في حوامل ثابتة داخل تجاويف البدن.',
        classification: 'documented',
      },
      {
        headingEn: 'Two-Piece Separation & Safety Engineering Considerations',
        headingAr: 'فصل المكونات واعتبارات السلامة الهندسية',
        bodyEn:
          'Each 125 mm round is conceptually split into two components inside a cassette tray (lower projectile tube and upper propellant charge casing), keeping radial length short enough to fit within the hull turret-ring diameter. From a survivability engineering standpoint, placing ready rounds below the turret ring minimizes exposure to upper-turret hits, while non-carousel reserve stowage and the lack of full blowout separation inside the baseline T-90S hull represent well-known architectural trade-offs later addressed differently on newer variants (such as T-90M external rear bustle racks, NOT present on baseline T-90S).',
        bodyAr:
          'تُفصل كل طلقة مفاهيمياً إلى جزأين داخل الحامل (المقذوف وحشوة الدفع) لتقليص الطول الشعاعي بما يناسب قطر حلقة البرج. هندسياً، يقلل التخزين أسفل حلقة البرج احتمالية الإصابة المباشرة عبر البرج، في حين يمثل وجود ذخيرة احتياطية غير معزولة بالكامل في البدن مقايضة معمارية واضحة في T-90S القياسية (خلافاً لبعض التصاميم اللاحقة مثل T-90M التي تختلف عنها).',
        classification: 'variant-dependent',
      },
      {
        headingEn: 'Information Scope & Safety Boundaries',
        headingAr: 'حدود المعلومات المتاحة والضوابط التعليمية',
        bodyEn:
          'Publicly verified specifications cover overall round counts (~22 carousel / ~42–43 total) and general cassette geometry. Exact auxiliary rack bracket drawings, cassette shielding materials, energetic compositions, and handling/preparation procedures are intentionally excluded or not publicly documented.',
        bodyAr:
          'تغطي البيانات العامة الموثوقة العدد التقريبي للطلقات (~22 في الصينية / ~42–43 إجمالاً) والشكل العام للحاويات. أما الرسومات التفصيلية للحوامل الإضافية ومواد العزل والتركيبات المتفجرة وإجراءات المناولة فمستبعدة عمداً أو غير موثقة علناً.',
        classification: 'not-documented',
      },
    ],
    summaryEn:
      'T-90S stores 22 ready two-piece rounds low in the hull carousel (autoloader-carousel) plus ~20–21 reserve rounds in internal racks, trading reduced turret-level target volume for hull-level packaging.',
    summaryAr:
      'تخزن T-90S نحو 22 طلقة جاهزة في صينية البدن السفلية (autoloader-carousel) و~20–21 طلقة احتياطية داخل البدن، في موازنة بين صغر حجم البرج والتوزيع الداخلي.',
    linkedAssemblies: [
      {
        assemblyId: 'autoloader-carousel',
        modeledIn3D: true,
        classification: 'illustrative',
        roleEn: '22-cassette horizontal carousel occupying the lowest central hull bay.',
        roleAr: 'صينية 22 حاوية في أدنى الحيز المركزي للبدن.',
      },
      {
        assemblyId: 'hull',
        modeledIn3D: true,
        classification: 'documented',
        roleEn: 'Lower hull tub & side armor envelope shielding the floor carousel zone.',
        roleAr: 'الحوض السفلي للبدن الذي يحيط بمنطقة صينية الذخيرة.',
      },
      {
        assemblyId: 'crew-bulkheads',
        modeledIn3D: true,
        classification: 'illustrative',
        roleEn: 'Turret basket ring shielding crew stations above the rotating tray.',
        roleAr: 'حلقة سلة البرج الفاصلة بين الطاقم والصينية الدوارة.',
      },
    ],
    terminology: [
      {
        termEn: 'Ready-Use Carousel Storage',
        termAr: 'تخزين الصينية الجاهزة',
        definitionEn: '22-cassette rotary floor magazine feeding the vertical autoloader hoist directly.',
        definitionAr: 'المخزن الدائري ذو 22 حاوية الذي يغذي رافعة الملقم الآلي مباشرة.',
      },
      {
        termEn: 'Auxiliary Hull Stowage',
        termAr: 'التخزين الاحتياطي بالبدن',
        definitionEn: 'Secondary stationary racks inside the fighting compartment holding remaining ~20–21 rounds.',
        definitionAr: 'حوامل ثابتة ثانوية داخل المقصورة تستوعب بقية الذخيرة (~20–21 طلقة).',
      },
      {
        termEn: 'Armored Floor Envelope',
        termAr: 'النطاق المنخفض بالبدن',
        definitionEn: 'Low hull cross-section behind glacis and suspension where the carousel resides.',
        definitionAr: 'المنطقة المنخفضة خلف الصفيحة الأمامية والتعليق حيث تتوضع الصينية.',
      },
    ],
    quiz: [
      {
        id: 'q2-05-1',
        questionEn: 'Approximately how many ready rounds are held in the T-90S floor carousel vs. total vehicle stowage?',
        questionAr: 'كم يبلغ العدد التقريبي للطلقات الجاهزة في الصينية الدوارة مقابل الإجمالي في T-90S؟',
        optionsEn: [
          '22 rounds in the carousel out of approx. 42–43 total rounds (variant dependent)',
          '60 rounds in an external roof bustle',
          '8 rounds total inside the driver cockpit',
        ],
        optionsAr: [
          '22 طلقة في الصينية الدوارة من إجمالي نحو 42–43 طلقة (حسب التكوين)',
          '60 طلقة في سلة سقف خارجية',
          '8 طلقات فقط في مقصورة السائق',
        ],
        correctIndex: 0,
        feedbackCorrectEn: 'Correct. 22 ready two-piece rounds sit in the floor carousel, with the remainder (~20–21) stored in auxiliary compartment racks.',
        feedbackCorrectAr: 'صحيح. تحتوي الصينية على 22 طلقة جاهزة، وتُحفظ بقية الطلقات (~20–21) في حوامل إضافية داخلية.',
        feedbackWrongEn: 'Incorrect. The T-90S carousel holds 22 ready rounds within an overall vehicle stowage of approx. 42–43 rounds.',
        feedbackWrongAr: 'غير صحيح. تستوعب صينية T-90S نحو 22 طلقة جاهزة ضمن إجمالي يقارب 42–43 طلقة.',
      },
    ],
    references: [
      {
        sourceEn: 'Rosoboronexport / Jane’s T-90S Main Battle Tank Stowage Data',
        sourceAr: 'بيانات التخزين العامة للدبابة T-90S (Rosoboronexport / Jane’s)',
        scopeEn: '22 ready carousel capacity and approx. 42–43 total round count; distinction from later T-90M bustle architecture.',
        scopeAr: 'سعة الصينية 22 طلقة والعدد الإجمالي ~42–43، والتمييز عن بنية T-90M اللاحقة.',
      },
    ],
  },

  // =========================================================================
  // PHASE 2 · LESSON 06 — TURRET DRIVE AND STABILIZATION (ANIMATED)
  // =========================================================================
  {
    id: 'acad2-06',
    number: '06',
    titleEn: 'Turret Drive and Stabilization',
    titleAr: 'منظومة تدوير البرج والاستقرار',
    subtitleEn: '360° Azimuth Traverse, Gun Elevation/Depression & Two-Plane Stabilization Concept',
    subtitleAr: 'الدوران الأفقي 360°، الرفع والخفض العمودي، ومبدأ الاستقرار ثنائي المحور',
    visualMode: 'turret-drive-stab',
    objectivesEn: [
      'Distinguish the two primary mechanical motions: azimuth turret traverse (360°) and main gun elevation/depression.',
      'Understand electro-mechanical / electro-hydraulic drive concepts driving the turret ring pinion and gun cradle.',
      'Explain how two-plane stabilization isolates barrel attitude from hull pitch and yaw disturbances conceptually.',
    ],
    objectivesAr: [
      'التمييز بين الحركتين الميكانيكيتين الرئيسيتين: دوران البرج أفقياً (360°) ورفع/خفض المدفع عمودياً.',
      'فهم مبدأ المحركات الكهروميكانيكية والهيدروليكية في تدوير ترس البرج ومهد المدفع.',
      'تفسير مبدأ الاستقرار ثنائي المحور في عزل اتجاه السبطانة عن اهتزازات البدن أثناء الحركة.',
    ],
    explanations: [
      {
        headingEn: 'Azimuth Traverse vs. Elevation Actuation',
        headingAr: 'الدوران الأفقي (السمت) مقابل الارتفاع العمودي',
        bodyEn:
          'Turret motion divides into two orthogonal axes. First, an azimuth drive motor (turret ring interface) meshes a pinion gear with the internal ring-gear teeth of the hull, rotating the entire turret and suspended crew basket across 360°. Second, an elevation actuator inside the turret pivots the main gun cradle (gun-breech) up and down about its horizontal trunnion bearings within mechanical stop limits.',
        bodyAr:
          'تنقسم حركة السلاح إلى محورين متعامدين: يقوم محرك الدوران الأفقي بتعشيق ترس صغير مع أسنان حلقة البرج لتدوير البرج وسلة الطاقم 360°. بينما يحرك مشغل الارتفاع الداخلي مهد المدفع (gun-breech) صعوداً وهبوطاً حول المرتكزات الأفقية ضمن حدود الخلوص الميكانيكية.',
        classification: 'documented',
      },
      {
        headingEn: 'Electro-Mechanical Traverse & Two-Plane Stabilization Concept',
        headingAr: 'الدفع الكهروميكانيكي ومبدأ الاستقرار ثنائي المحور',
        bodyEn:
          'T-90S builds use a two-plane gun stabilization architecture (such as the 2E42-4 family, featuring electro-hydraulic elevation and electric azimuth drive concepts). Conceptually, gyroscopic rate sensors detect hull pitch (bumps) and yaw (turns) and send corrective counter-torque commands to the elevation and traverse drives so the main gun holds a steady spatial reference independent of hull motion. Exact angular slew rates, servo bandwidths, and hydraulic valve gains are variant-dependent or not publicly documented here.',
        bodyAr:
          'تعتمد دبابات T-90S نظام استقرار ثنائي المحور (من عائلة 2E42-4 يجمع بين التدوير الكهربائي والرفع الكهروهيدروليكي مفاهيمياً). ترصد الحساسات الجيروسكوبية ميلان البدن وانحرافه وترسل أوامر تعويض معاكسة للمشغلات لتبقى السبطانة ثابتة في الفضاء رغم حركة البدن. سرعات الدوران الدقيقة ومعاملات التحكم متغيرة أو غير موثقة.',
        classification: 'variant-dependent',
      },
    ],
    summaryEn:
      'Dual-axis stabilization pairs an electric 360° turret-ring traverse drive with an elevation actuator at the gun cradle, using inertial feedback to decouple weapon orientation from hull motion.',
    summaryAr:
      'يجمع نظام الاستقرار ثنائي المحور بين محرك دوران كهربائي للبرج بزاوية 360° ومشغل ارتفاع عند مهد المدفع لعزل اتجاه السبطانة عن اهتزازات البدن.',
    linkedAssemblies: [
      {
        assemblyId: 'turret',
        modeledIn3D: true,
        classification: 'documented',
        roleEn: 'Rotating 360° upper structure driven around the hull turret ring.',
        roleAr: 'الهيكل العلوي الدوار 360° حول حلقة البدن.',
      },
      {
        assemblyId: 'gun-breech',
        modeledIn3D: true,
        classification: 'approximate',
        roleEn: 'Trunnion elevation pivot and stabilization actuator attachment inside turret.',
        roleAr: 'مرتكز الارتفاع العمودي ونقطة اتصال مشغل الاستقرار.',
      },
      {
        assemblyId: 'hull',
        modeledIn3D: true,
        classification: 'documented',
        roleEn: 'Fixed toothed turret ring base supporting azimuth pinion reaction loads.',
        roleAr: 'قاعدة حلقة الترس الثابتة في البدن لمحرك الدوران.',
      },
    ],
    terminology: [
      {
        termEn: 'Azimuth Traverse',
        termAr: 'الدوران الأفقي (السمت)',
        definitionEn: 'Horizontal 360° rotation of the turret assembly on the hull ring bearing.',
        definitionAr: 'الحركة الدورانية الأفقية للبرج بزاوية 360° فوق محمل البدن.',
      },
      {
        termEn: 'Two-Plane Stabilization',
        termAr: 'الاستقرار ثنائي المحور',
        definitionEn: 'Active inertial compensation holding gun elevation and azimuth steady as the hull pitches or turns.',
        definitionAr: 'تعويض نشط يحافظ على ثبات السبطانة عمودياً وأفقياً أثناء اهتزاز البدن أو انعطافه.',
      },
      {
        termEn: 'Gyroscopic Sensor Loop',
        termAr: 'حلقة الاستشعار الجيروسكوبية',
        definitionEn: 'Inertial motion feedback loop detecting hull angular disturbances for drive correction.',
        definitionAr: 'حلقة تغذية راجعة تقيس سرعة انحراف البدن لتوجيه محركات التصحيح.',
      },
    ],
    quiz: [
      {
        id: 'q2-06-1',
        questionEn: 'What is the core engineering function of two-plane stabilization on the T-90S?',
        questionAr: 'ما الوظيفة الهندسية الأساسية لنظام الاستقرار ثنائي المحور في T-90S؟',
        optionsEn: [
          'Using inertial sensor feedback to isolate gun azimuth and elevation from hull bumps and turns',
          'Spinning the road wheels at equal RPM on mud',
          'Cooling engine exhaust gases prior to exiting the left hull',
        ],
        optionsAr: [
          'استخدام حساسات قصور ذاتي لعزل اتجاه المدفع أفقياً وعمودياً عن مطبات البدن وانعطافاته',
          'تثبيت سرعة عجلات السير على الطين',
          'تبريد غازات عادم المحرك قبل خروجها',
        ],
        correctIndex: 0,
        feedbackCorrectEn: 'Correct. Two-plane stabilization compensates both vertical pitch and horizontal yaw disturbances using gyroscopic feedback.',
        feedbackCorrectAr: 'صحيح. يعوض الاستقرار ثنائي المحور اضطرابات الميلان والانحراف في البدن تلقائياً.',
        feedbackWrongEn: 'Incorrect. Stabilization uses traverse and elevation drives plus inertial sensors to keep the gun steady while the hull moves.',
        feedbackWrongAr: 'غير صحيح. يعمل الاستقرار عبر محركي الدوران والرفع وحساسات القصور الذاتي لإبقاء المدفع مستقراً.',
      },
    ],
    references: [
      {
        sourceEn: 'Public 2E42-4 Tank Gun Stabilizer & T-90S Turret Drive Overviews',
        sourceAr: 'المراجع التقنية العامة لمنظومة الاستقرار 2E42-4 ونظام تدوير برج T-90S',
        scopeEn: 'Conceptual two-plane stabilization architecture (electric azimuth + hydraulic elevation); closed-loop servo constants not documented.',
        scopeAr: 'المفهوم العام للاستقرار ثنائي المحور؛ الثوابت الدقيقة لدائرة التحكم غير موثقة.',
      },
    ],
  },

  // =========================================================================
  // PHASE 2 · LESSON 07 — FIRE-CONTROL SYSTEM ARCHITECTURE
  // =========================================================================
  {
    id: 'acad2-07',
    number: '07',
    titleEn: 'Fire-Control System Architecture',
    titleAr: 'البنية المعمارية لنظام إدارة النيران',
    subtitleEn: 'High-Level Sensor Integration, Electronic Computation, Crew Consoles & Variant Differences',
    subtitleAr: 'تكامل الحساسات، وحدة المعالجة الإلكترونية، واجهات الطاقم والفروق بين النسخ',
    visualMode: 'fire-control-arch',
    objectivesEn: [
      'Understand a tank fire-control system (FCS) as an integrated network of sensors, processing electronics, crew consoles, and drive actuators.',
      'Identify major documented baseline T-90S FCS components vs. customer/batch-dependent upgrades.',
      'Maintain strict architectural perspective without any operational aiming or engagement instructions.',
    ],
    objectivesAr: [
      'فهم نظام إدارة النيران كشبكة إلكترونية متكاملة تربط الحساسات ووحدة المعالجة وواجهات الطاقم والمشغلات.',
      'تحديد المكونات الموثقة في تكوين T-90S القياسي مقابل التحديثات المعتمدة على الدفعة.',
      'الحفاظ على المنظور الهندسي المعماري دون أي إجراءات توجيه أو اشتباك تشغيلية.',
    ],
    explanations: [
      {
        headingEn: 'Electronic System Architecture Overview',
        headingAr: 'نظرة معمارية على منظومة إدارة النيران',
        bodyEn:
          'At a high-level engineering level, the T-90S fire-control system links environmental sensors (wind/ambient/cant attitude inputs), optical/thermal sight units (observation-equipment), an electronic ballistic computer (such as the 1V528-1 family on baseline T-90S), crew control panels (gunner-station, commander-station), and the two-plane stabilizer driving the turret and gun cradle. No operational aiming steps or numerical computation formulas are presented.',
        bodyAr:
          'على المستوى الهندسي العام، يربط نظام إدارة النيران في T-90S بين الحساسات البيئية (الرياح والميلان)، ووحدات الرصد البصرية والحرارية (observation-equipment)، والحاسوب الباليستي الإلكتروني (من عائلة 1V528-1 في النسخة القياسية)، ولوحات الطاقم (gunner-station, commander-station)، ومنظومة الاستقرار. لا يتم تقديم أي إجراءات تشغيلية أو معادلات حسابية.',
        classification: 'documented',
      },
      {
        headingEn: 'Verified Baseline Equipment vs. Variant-Dependent Updates',
        headingAr: 'المعدات القياسية الموثقة مقابل التجهيزات المتغيرة حسب النسخة',
        bodyEn:
          'Baseline welded-turret T-90S export tanks commonly document the 1A45T/1A42-derived FCS suite pairing the 1G46 gunner day sight, ESSA thermal sight (using Thales Catherine-FC / Catherine-XP imagers on many export contracts), TKN-4S commander sight, and DVE-BS mast sensor. Later upgraded export programs or T-90MS-derived packages substitute newer digital computers and panoramic sights—so specific processor hardware is marked Variant-Dependent, and internal firmware/circuit boards are Not Documented.',
        bodyAr:
          'توثق نسخ التصدير القياسية اعتماد منظومة 1A45T التي تدمج منظار 1G46 النهاري ومنظار ESSA الحراري (بكاميرات Catherine-FC/XP في عقود تصدير عديدة) ومنظار القائد TKN-4S ومستشعر الرياح DVE-BS. بينما تستبدل برامج التحديث اللاحقة بعض الحواسيب أو المناظير؛ لذا تُصنف المعالجات الدقيقة كـ «حسب التكوين» والبرمجيات الداخلية كـ «غير موثقة».',
        classification: 'variant-dependent',
      },
    ],
    summaryEn:
      'The T-90S FCS connects optical/thermal observation sensors, environmental inputs, a central electronic processor, crew consoles, and stabilizer drives into one closed architectural loop.',
    summaryAr:
      'يربط نظام إدارة النيران في T-90S بين مستشعرات الرصد والبيئة والمعالج الإلكتروني المركزي وواجهات الطاقم ومشغلات الاستقرار ضمن معمارية موحدة.',
    linkedAssemblies: [
      {
        assemblyId: 'observation-equipment',
        modeledIn3D: true,
        classification: 'documented',
        roleEn: 'Houses primary optical/thermal sensor heads feeding data into the FCS.',
        roleAr: 'يضم رؤوس الاستشعار البصرية والحرارية المغذية للنظام.',
      },
      {
        assemblyId: 'gunner-station',
        modeledIn3D: true,
        classification: 'approximate',
        roleEn: 'Primary gunner console and sight eyepiece housing inside the left turret.',
        roleAr: 'لوحة تحكم الرامي ووحدة العرض داخل يسار البرج.',
      },
      {
        assemblyId: 'commander-station',
        modeledIn3D: true,
        classification: 'approximate',
        roleEn: 'Commander supervisory console & override/observation interface.',
        roleAr: 'وحدة القائد للإشراف والربط مع منظومة المراقبة.',
      },
      {
        assemblyId: 'gun-breech',
        modeledIn3D: true,
        classification: 'approximate',
        roleEn: 'Mechanical output target adjusted by stabilization actuators.',
        roleAr: 'الكتلة الميكانيكية التي تضبطها مشغلات الاستقرار.',
      },
    ],
    terminology: [
      {
        termEn: 'Fire-Control Computer (1V528-1)',
        termAr: 'الحاسوب الإلكتروني (1V528-1)',
        definitionEn: 'Digital processing unit integrating sensor inputs with drive/stabilizer control signals.',
        definitionAr: 'وحدة معالجة رقمية تدمج مدخلات الحساسات مع إشارات التحكم في المشغلات.',
      },
      {
        termEn: 'Environmental Mast Sensor',
        termAr: 'مستشعر السارية البيئي',
        definitionEn: 'Roof-mounted sensor measuring crosswind and ambient parameters for the processor.',
        definitionAr: 'مستشعر على السقف يقيس سرعة الرياح الجانبية والبيانات المحيطة للمعالج.',
      },
      {
        termEn: 'Closed-Loop Integration',
        termAr: 'التكامل في حلقة مغلقة',
        definitionEn: 'Continuous architecture linking sensors → processor → drive actuators → stabilized mounts.',
        definitionAr: 'بنية مستمرة تربط الحساسات ← المعالج ← المشغلات ← المرتكزات المستقرة.',
      },
    ],
    quiz: [
      {
        id: 'q2-07-1',
        questionEn: 'Why must components like the FCS computer and thermal camera module be tagged "Variant-Dependent" across T-90S tanks?',
        questionAr: 'لماذا تُصنف مكونات مثل حاسوب إدارة النيران ووحدة التصوير الحراري بأنها «حسب التكوين» عبر نسخ T-90S؟',
        optionsEn: [
          'Different export customers and production batches adopted different thermal imagers and computer upgrades',
          'Because T-90S tanks do not contain any electrical power systems',
          'Because all variants share an identical mechanical sight from 1950',
        ],
        optionsAr: [
          'لاختلاف الكاميرات الحرارية وترقيات الحاسوب بين دفعات التصدير وعقود العملاء المختلفة',
          'لأن دبابات T-90S لا تحتوي على أي أنظمة كهربائية',
          'لأن جميع النسخ تستخدم نفس المنظار الميكانيكي القديم',
        ],
        correctIndex: 0,
        feedbackCorrectEn: 'Correct. Export sub-batches varied in thermal camera selection (e.g., Catherine-FC vs Catherine-XP) and upgraded electronic computers.',
        feedbackCorrectAr: 'صحيح. اختلفت دفعات التصدير في طراز الكاميرا الحرارية وترقيات الحواسيب الإلكترونية.',
        feedbackWrongEn: 'Incorrect. Electronic subsystems evolved across export contracts, making exact processor/imager sub-models batch-dependent.',
        feedbackWrongAr: 'غير صحيح. تطورت الأنظمة الإلكترونية عبر العقود التصديرية مما يجعل تحديد بعض الطرازات مرتبطاً بالدفعة.',
      },
    ],
    references: [
      {
        sourceEn: 'Rosoboronexport T-90S / 1A45T FCS & ESSA Thermal Integration Disclosures',
        sourceAr: 'الإفصاحات التقنية لمنظومة 1A45T ومنظار ESSA في T-90S',
        scopeEn: 'High-level sensor-to-computer-to-stabilizer architecture; internal firmware and circuit schematics not documented.',
        scopeAr: 'المعمارية العليا بين الحساسات والحاسوب والمشغلات؛ المخططات الإلكترونية الداخلية غير موثقة.',
      },
    ],
  },

  // =========================================================================
  // PHASE 2 · LESSON 08 — OBSERVATION AND SIGHTING EQUIPMENT
  // =========================================================================
  {
    id: 'acad2-08',
    number: '08',
    titleEn: 'Observation and Sighting Equipment',
    titleAr: 'معدات الرصد والمناظير البصرية',
    subtitleEn: 'Commander & Gunner Optical Stations, Day/Night Channels & Thermal Imaging Principles',
    subtitleAr: 'محطتا القائد والرامي، القنوات النهارية والليلية، ومبادئ التصوير الحراري',
    visualMode: 'observation-sights',
    objectivesEn: [
      'Identify the major external optical housings mounted on the T-90S turret roof and cheeks.',
      'Explain the conceptual difference between direct day optics, low-light/active IR channels, and passive thermal imaging.',
      'Distinguish observation hardware (situational awareness) from fire-control system computation.',
    ],
    objectivesAr: [
      'التعرف على الأغلفة البصرية الخارجية المثبتة على سقف وخدود برج T-90S.',
      'تفسير الفارق المفهومي بين البصريات النهارية المباشرة والتصوير الحراري السلبي.',
      'التمييز بين وظيفة الرصد والوعي الميداني وبين وظائف الحوسبة في نظام إدارة النيران.',
    ],
    explanations: [
      {
        headingEn: 'Commander vs. Gunner Sighting Stations',
        headingAr: 'محطات الرصد لدى القائد مقابل الرامي',
        bodyEn:
          'On the right turret roof, the commander cupola (commander-cupola) mounts armored periscopic vision blocks for 360° wide-angle situational awareness alongside the TKN-4S day/night observation sight. On the left turret roof forward of the gunner hatch (observation-equipment), dual armored housings enclose the 1G46 stabilized day optical sight and the ESSA thermal imaging head.',
        bodyAr:
          'على يمين سقف البرج، تضم قبة القائد (commander-cupola) مناظير محيطية للرؤية 360° إضافة إلى منظار القائد TKN-4S. وعلى يسار السقف أمام كوة الرامي (observation-equipment)، تبرز الحاضنتان المدرعتان لمنظار 1G46 النهاري ومنظار ESSA الحراري.',
        classification: 'documented',
      },
      {
        headingEn: 'Day Optics vs. Passive Thermal Imaging Concept',
        headingAr: 'مبدأ البصريات النهارية مقابل التصوير الحراري السلبي',
        bodyEn:
          'Direct day optics use glass prisms and magnification lenses to relay visible sunlight to the eye, while older night vision amplifies faint ambient light. By contrast, passive thermal imaging (inside the ESSA unit) detects invisible long-wave infrared heat naturally emitted by objects based on temperature differences—operating without emitting light, day or night, and helping see through smoke or haze. Exact detector array resolution and lens coatings are not documented here.',
        bodyAr:
          'تعتمد البصريات النهارية المباشرة على موشورات وعدسات زجاجية لنقل الضوء المرئي، بينما يلتقط التصوير الحراري السلبي (في وحدة ESSA) الأشعة تحت الحمراء الحرارية المنبعثة طبيعياً من الأجسام حسب فروق حرارتها دون بث أي ضوء، ليلاً ونهاراً وعبر الدخان. الدقة الدقيقة للمستشعر وطلاء العدسات غير موثقة هنا.',
        classification: 'illustrative',
      },
      {
        headingEn: 'Observation vs. Fire-Control Roles & Variant Pods',
        headingAr: 'التمييز عن إدارة النيران واختلاف حاضنات النسخ',
        bodyEn:
          'Observation units gather visual/thermal imagery for situational awareness and inspection, whereas the fire-control subsystem processes sensor/stabilizer loops. Additionally, baseline T-90S mounts twin TShU-1-7 infrared dazzler pods beside the mantlet, whereas several upgraded export batches omit those pods in favor of additional ERA cassettes.',
        bodyAr:
          'تجمع معدات الرصد الصور البصرية والحرارية للوعي الميداني، بينما يتولى نظام إدارة النيران ربط الحساسات والمشغلات. كما تحمل T-90S القياسية حاضنتي TShU-1-7 على جانبي المدفع، بينما تستبدلهما بعض الدفعات المحدثة بكتل ERA إضافية.',
        classification: 'variant-dependent',
      },
    ],
    summaryEn:
      'Roof-mounted optical stations give commander (commander-cupola) and gunner (observation-equipment) overlapping day glass optics, periscopic awareness, and passive thermal imaging.',
    summaryAr:
      'توفر محطات السقف البصرية للقائد (commander-cupola) والرامي (observation-equipment) رؤية نهارية مباشرة، ومراقبة محيطية 360°، وتصويراً حرارياً سلبياً.',
    linkedAssemblies: [
      {
        assemblyId: 'observation-equipment',
        modeledIn3D: true,
        classification: 'documented',
        roleEn: 'Gunner ESSA & 1G46 sight hoods, commander TKN-4S, laser receivers, and baseline TShU-1-7 housings.',
        roleAr: 'أغطية مناظير ESSA و 1G46 و TKN-4S ومستشعرات الليزر وحاضنات TShU-1-7.',
        limitationEn: 'Internal prism mounts, thermal detector chips, and optical wavelength specs are not documented.',
        limitationAr: 'الموشورات الداخلية وشرائح المستشعر الحراري والأطوال الموجية غير موثقة.',
      },
      {
        assemblyId: 'commander-cupola',
        modeledIn3D: true,
        classification: 'documented',
        roleEn: 'Rotating cupola ring carrying wide-angle periscopes for 360° observation.',
        roleAr: 'قبة القائد الدوارة المزودة بمناظير محيطية للرؤية 360°.',
      },
      {
        assemblyId: 'turret-shell',
        modeledIn3D: true,
        classification: 'documented',
        roleEn: 'Roof aperture cutouts and protective armored sight doors.',
        roleAr: 'فتحات السقف والأغطية المدرعة الحامية للمناظير.',
      },
    ],
    terminology: [
      {
        termEn: 'Passive Thermal Imaging (ESSA)',
        termAr: 'التصوير الحراري السلبي (ESSA)',
        definitionEn: 'Infrared sensor imaging thermal contrast emitted by terrain and objects without active illumination.',
        definitionAr: 'استشعار الأشعة تحت الحمراء المنبعثة طبيعياً وفق التباين الحراري دون إضاءة فعالة.',
      },
      {
        termEn: 'Periscopic Vision Block',
        termAr: 'منظار بيريسكوبي',
        definitionEn: 'Armored prism viewport allowing crew observation from inside sealed armor.',
        definitionAr: 'فتحة رؤية موشورية مدرعة تتيح الرصد من داخل الهيكل المغلق.',
      },
      {
        termEn: 'TShU-1-7 Pods (Variant Note)',
        termAr: 'حاضنات TShU-1-7 (حسب النسخة)',
        definitionEn: 'Twin forward turret housings present on baseline T-90S; omitted on some upgraded export batches.',
        definitionAr: 'حاضنتان أماميتان في النسخة القياسية T-90S وقد تُستبدلان في بعض الدفعات المحدثة.',
      },
    ],
    quiz: [
      {
        id: 'q2-08-1',
        questionEn: 'How does passive thermal imaging (such as the ESSA sight) differ conceptually from direct daylight optics?',
        questionAr: 'كيف يختلف التصوير الحراري السلبي (مثل منظار ESSA) مفاهيمياً عن البصريات النهارية المباشرة؟',
        optionsEn: [
          'It detects natural infrared heat differences emitted by objects, working in darkness and light obscurants without emitting light',
          'It relies solely on a mechanical periscope mirror with zero electronics',
          'It shines a bright visible spotlight ahead of the tracks',
        ],
        optionsAr: [
          'يلتقط فروق الحرارة بالأشعة تحت الحمراء المنبعثة طبيعياً من الأجسام، ويعمل ليلاً وعبر الدخان دون بث ضوء',
          'يعتمد فقط على مرآة ميكانيكية دون أي إلكترونيات',
          'يسلط كشافاً ضوئياً مرئياً ساطعاً أمام الجنازير',
        ],
        correctIndex: 0,
        feedbackCorrectEn: 'Correct. Passive thermal imagers sense emitted infrared thermal contrast rather than reflected visible light.',
        feedbackCorrectAr: 'صحيح. يرصد التصوير الحراري السلبي التباين الحراري المنبعث بدلاً من الضوء المرئي المنعكس.',
        feedbackWrongEn: 'Incorrect. Thermal imaging passively reads infrared heat radiation rather than visible sunlight or spotlights.',
        feedbackWrongAr: 'غير صحيح. يقرأ التصوير الحراري الأشعة الحرارية السلبية دون الحاجة لضوء مرئي أو كشاف.',
      },
    ],
    references: [
      {
        sourceEn: 'Public T-90S Optical Suite References (1G46, ESSA, TKN-4S, TShU-1-7)',
        sourceAr: 'المراجع التقنية العامة لحزمة الرصد T-90S (1G46 و ESSA و TKN-4S)',
        scopeEn: 'Roof station layout and general optical/thermal operating principles; sensor wavelengths and internal electronics not documented.',
        scopeAr: 'توزيع محطات السقف ومبادئ العمل البصري والحراري؛ التفاصيل الإلكترونية الداخلية غير موثقة.',
      },
    ],
  },

  // =========================================================================
  // PHASE 2 · LESSON 09 — TURRET ELECTRONICS AND INTERNAL INTEGRATION
  // =========================================================================
  {
    id: 'acad2-09',
    number: '09',
    titleEn: 'Turret Electronics and Internal Integration',
    titleAr: 'الإلكترونيات والتكامل الداخلي للبرج',
    subtitleEn: 'Turret-to-Hull Slip Ring, Power Distribution, Crew Consoles & Mechanical Interfaces',
    subtitleAr: 'حلقة الانزلاق بين البرج والبدن، توزيع الطاقة، لوحات الطاقم والربط الميكانيكي',
    visualMode: 'turret-integration',
    objectivesEn: [
      'Understand how continuous 360° turret rotation exchanges electrical power and data with the stationary hull via a rotary slip ring.',
      'Trace conceptual integration links connecting hull power generation, turret crew consoles, autoloader, optics, and stabilization.',
      'Recognize where public documentation stops regarding internal harnesses, bus protocols, and pinouts.',
    ],
    objectivesAr: [
      'فهم كيفية تمرير الطاقة الكهربائية والبيانات بين البدن الثابت والبرج الدوار 360° عبر حلقة الانزلاق الدوارة.',
      'تتبع روابط التكامل المفاهيمية بين طاقة البدن، لوحات الطاقم، الملقم الآلي، المناظير ونظام الاستقرار.',
      'تحديد حدود التوثيق العام المتعلقة بمخططات التمديد الداخلية وبروتوكولات الناقل الكهربائي.',
    ],
    explanations: [
      {
        headingEn: 'Rotary Slip Ring Coupling Turret & Hull',
        headingAr: 'حلقة الانزلاق الدوارة بين البرج والبدن',
        bodyEn:
          'Because the turret (turret) rotates continuously through 360° relative to the lower hull (hull) where the engine-driven electrical generator/batteries, driver station (driver-station), and floor carousel (autoloader-carousel) sit, fixed wires would immediately twist and shear. Conceptually, a central rotary slip-ring / commutator assembly beneath the turret basket passes DC power and control/intercom signals across sliding contacts regardless of turret angle.',
        bodyAr:
          'بما أن البرج (turret) يدور بشكل مستمر 360° فوق البدن (hull) الذي يضم المولد الكهربائي والبطاريات ومحطة السائق وصينية الملقم (autoloader-carousel)، فإن الأسلاك الثابتة ستلتف وتنقطع. مفاهيمياً، تنقل حلقة انزلاق دوارة مركزية أسفل سلة البرج الطاقة الكهربائية وإشارات التحكم والاتصال عبر نقاط تماس منزلقة مهما كانت زاوية الدوران.',
        classification: 'illustrative',
      },
      {
        headingEn: 'System-of-Systems Internal Integration',
        headingAr: 'التكامل المعماري بين الأنظمة الميكانيكية والإلكترونية',
        bodyEn:
          'Inside the turret basket, gunner and commander control consoles coordinate electrical interlocks and commands across four main domains: (1) optical/thermal sight power & display, (2) two-plane stabilizer sensors and drive actuators, (3) hull-floor carousel indexing and hoist readiness, and (4) crew intercom/radio communications linking all three stations (driver-station, gunner-station, commander-station).',
        bodyAr:
          'داخل سلة البرج، تتكامل لوحات الرامي والقائد عبر أربعة مجالات رئيسية: (1) تغذية وعرض أنظمة الرصد البصرية والحرارية، (2) حساسات ومشغلات الاستقرار، (3) التنسيق الكهربائي مع تدوير الصينية والرافعة في البدن، و(4) منظومة الاتصال الداخلي واللاسلكي التي تربط أفراد الطاقم الثلاثة.',
        classification: 'approximate',
      },
      {
        headingEn: 'Undocumented Wiring & Bus Specifications',
        headingAr: 'مواصفات التوصيلات والنواقل غير الموثقة',
        bodyEn:
          'Exact wire harness routing paths, military connector pinouts, voltage rail diagrams, and internal digital data-bus protocols are not publicly documented and are never fabricated here. The interactive diagram represents logical subsystem interfaces only.',
        bodyAr:
          'مسارات الضفائر الكهربائية الدقيقة، توزيع أرجل الموصلات العسكرية، ومخططات الدوائر وبروتوكولات نقل البيانات الرقمية غير موثقة علناً ولا يتم اختلاقها؛ يقتصر المخطط على توضيح العلاقات المنطقية بين الأنظمة.',
        classification: 'not-documented',
      },
    ],
    summaryEn:
      'A conceptual rotary slip ring bridges power and crew signals across the 360° turret-hull interface, unifying hull power/carousel mechanics with turret optics, crew consoles, and drive actuators.',
    summaryAr:
      'تربط حلقة الانزلاق الدوارة الطاقة والإشارات عبر واجهة الدوران 360° بين البدن والبرج، لتوحيد عمل المحرك والصينية السفلية مع المناظير ولوحات الطاقم والمشغلات.',
    linkedAssemblies: [
      {
        assemblyId: 'crew-bulkheads',
        modeledIn3D: true,
        classification: 'illustrative',
        roleEn: 'Turret basket structural interface where the rotary slip-ring column aligns with the hull.',
        roleAr: 'الهيكل المركزي لسلة البرج حيث يتقاطع محور الاتصال الدوار مع البدن.',
        limitationEn: 'Internal cabling harnesses and slip-ring brush assemblies are not modeled in 3D geometry.',
        limitationAr: 'الضفائر الكهربائية وحلقات الانزلاق الفعلية غير منمذجة في الشكل ثلاثي الأبعاد.',
      },
      {
        assemblyId: 'driver-station',
        modeledIn3D: true,
        classification: 'approximate',
        roleEn: 'Hull-side crew station linked to engine power/instrumentation and crew intercom.',
        roleAr: 'محطة السائق في البدن المتصلة بالطاقة الكهربائية ونظام الاتصال الداخلي.',
      },
      {
        assemblyId: 'gunner-station',
        modeledIn3D: true,
        classification: 'approximate',
        roleEn: 'Turret-side operator interface integrating sight, drive, and autoloader readiness.',
        roleAr: 'واجهة الرامي التي تجمع إشارات الرصد والتدوير واستعداد الملقم.',
      },
      {
        assemblyId: 'commander-station',
        modeledIn3D: true,
        classification: 'approximate',
        roleEn: 'Turret-side command, communications, and supervisory console station.',
        roleAr: 'محطة القائد للقيادة والاتصالات اللاسلكية والإشراف.',
      },
      {
        assemblyId: 'autoloader',
        modeledIn3D: true,
        classification: 'illustrative',
        roleEn: 'Electromechanical hull-floor subsystem receiving power and control readiness across the interface.',
        roleAr: 'النظام الكهروميكانيكي الأرضي المرتبط كهربائياً عبر واجهة البرج.',
      },
    ],
    terminology: [
      {
        termEn: 'Rotary Slip Ring',
        termAr: 'حلقة الانزلاق الدوارة',
        definitionEn: 'Electromechanical rotary joint transferring power and signals across a continuous 360° rotating axis.',
        definitionAr: 'وصلة كهروميكانيكية دوارة تنقل الطاقة والإشارات عبر محور دوران مستمر 360°.',
      },
      {
        termEn: 'Crew Intercom Network',
        termAr: 'شبكة الاتصال الداخلي للطاقم',
        definitionEn: 'Internal audio link uniting driver (hull) with gunner and commander (rotating turret).',
        definitionAr: 'رابط صوتي داخلي يصل السائق في البدن بالرامي والقائد داخل البرج الدوار.',
      },
      {
        termEn: 'Electromechanical Interlock',
        termAr: 'القفل الكهروميكانيكي المتبادل',
        definitionEn: 'Safety logic concept preventing conflicting mechanical motions between coupled subsystems.',
        definitionAr: 'منطق أمان يمنع تداخل الحركات الميكانيكية المتعارضة بين الأنظمة المترابطة.',
      },
    ],
    quiz: [
      {
        id: 'q2-09-1',
        questionEn: 'What architectural problem does a rotary slip ring solve between the T-90S hull and turret?',
        questionAr: 'ما المشكلة الهندسية التي تحلها حلقة الانزلاق الدوارة بين بدن وبرج T-90S؟',
        optionsEn: [
          'Allowing continuous 360° turret rotation while transferring power and signals without twisting cables',
          'Increasing the capacity of the rear external 200 L fuel drums',
          'Replacing hydraulic dampers on the road wheels',
        ],
        optionsAr: [
          'السماح بدوران البرج 360° باستمرار مع نقل الطاقة والإشارات دون التواء الأسلاك وانقطاعها',
          'زيادة سعة براميل الوقود الخلفية',
          'استبدال المخمدات الهيدروليكية لعجلات السير',
        ],
        correctIndex: 0,
        feedbackCorrectEn: 'Correct. A rotary slip ring passes electricity and signals through sliding concentric contacts so the turret can rotate endlessly.',
        feedbackCorrectAr: 'صحيح. تنقل حلقة الانزلاق الكهرباء والإشارات عبر تلامسات حلقية لتفادي التفاف الكابلات عند الدوران المستمر.',
        feedbackWrongEn: 'Incorrect. Fixed wires would twist and snap during multi-turn 360° turret rotation; a rotary slip ring solves that.',
        feedbackWrongAr: 'غير صحيح. الكابلات الثابتة ستلتف وتنقطع عند الدوران المستمر، لذا تُستخدم حلقة الانزلاق الدوارة.',
      },
    ],
    references: [
      {
        sourceEn: 'General Armored Vehicle Turret Slip-Ring & Subsystem Integration Architecture',
        sourceAr: 'المفاهيم العامة لحلقات الانزلاق وتكامل أنظمة الأبراج المدرعة',
        scopeEn: 'Conceptual hull-to-turret power/signal interface; exact T-90S connector pinouts and harness schematics not documented.',
        scopeAr: 'المفهوم العام للربط الكهربائي بين البدن والبرج؛ المخططات التفصيلية للضفائر غير موثقة.',
      },
    ],
  },

  // =========================================================================
  // PHASE 2 · LESSON 10 — COMPLETE TURRET SYSTEM OVERVIEW
  // =========================================================================
  {
    id: 'acad2-10',
    number: '10',
    titleEn: 'Complete Turret System Overview',
    titleAr: 'النظرة الشاملة المتكاملة لمنظومة البرج',
    subtitleEn: 'Full Structural, Mechanical, Crew, Optical & Electronic Integration Across All Subsystems',
    subtitleAr: 'التكامل الكامل بين البنية الهيكلية والمدفع والملقم الآلي والطاقم والمناظير',
    visualMode: 'turret-complete-overview',
    objectivesEn: [
      'Synthesize all nine prior lessons into one unified architectural view of the T-90S turret and fighting compartment.',
      'Explore selectable turret, weapon, autoloader, crew, and optical assemblies in both Exploded and X-Ray concepts.',
      'Jump directly into the full 3D simulator in Exploded, X-Ray, Cutaway, or Isolated mode while preserving Academy progress.',
    ],
    objectivesAr: [
      'توحيد الدروس التسعة السابقة في صورة معمارية شاملة مترابطة لبرج ومقصورة قتال T-90S.',
      'استعراض وتحديد أجزاء البرج والمدفع والملقم والطاقم والمناظير في وضعي التفكيك والأشعة السينية.',
      'الانتقال المباشر إلى المحاكي ثلاثي الأبعاد بأوضاع التفكيك والقطع والأشعة السينية مع حفظ تقدم الأكاديمية.',
    ],
    explanations: [
      {
        headingEn: 'Integrated Mechanical & Architectural Synthesis',
        headingAr: 'التوليف المعماري والميكانيكي الشامل',
        bodyEn:
          'Every major T-90S turret subsystem serves a tightly linked physical constraint. The welded turret shell (turret-shell) and Kontakt-5 ERA wedges (turret-era) wrap a compact volume rotating 360° on the hull ring (hull). Inside, the 125 mm gun (main-gun) pivots on trunnions inside the recoil cradle (gun-breech), fed from beneath by the floor-mounted 22-cassette carousel (autoloader-carousel) and vertical hoist (autoloader-hoist).',
        bodyAr:
          'يعمل كل نظام فرعي في برج T-90S وفق قيود فيزيائية مترابطة بدقة: يحيط الهيكل الملحوم (turret-shell) ووحدات الحماية التفاعلية (turret-era) بحجم مدمج يدور 360° فوق البدن. وفي الداخل يتمحور المدفع (main-gun) على مرتكزات مهد الارتداد (gun-breech)، ويتلقى التغذية من صينية الـ 22 حاوية (autoloader-carousel) عبر الرافعة العمودية (autoloader-hoist).',
        classification: 'documented',
      },
      {
        headingEn: 'Crew, Optical & Electronic Loop Summary',
        headingAr: 'تكامل الطاقم والمناظير والإلكترونيات',
        bodyEn:
          'Because the carousel eliminates a fourth loader, only the gunner (gunner-station, left) and commander (commander-station, right) ride inside the rotating turret basket (crew-bulkheads), linked via rotary slip ring to the hull driver (driver-station). Roof-mounted sights (observation-equipment, commander-cupola), high-level FCS electronics, and two-plane stabilization unify observation and mechanical alignment without exposing operational weapon-employment procedures.',
        bodyAr:
          'بفضل الملقم الآلي، يشغل سلة البرج الدوارة (crew-bulkheads) الرامي يساراً والقائد يميناً، مع اتصال عبر حلقة الانزلاق بالسائق في البدن (driver-station). وتتولى مناظير السقف (observation-equipment, commander-cupola) وإلكترونيات إدارة النيران والاستقرار ثنائي المحور توحيد الرصد والمحاذاة الميكانيكية.',
        classification: 'illustrative',
      },
    ],
    summaryEn:
      'Together, the welded turret, 125 mm cannon, recoil cradle, AZ-184 carousel, two-plane stabilizer, sighting suite, and two-man turret crew form one tightly integrated armored fighting module.',
    summaryAr:
      'يشكل البرج الملحوم والمدفع 125 ملم ومهد الارتداد والملقم AZ-184 ومنظومة الاستقرار والمناظير وطاقم البرج وحدة قتالية متكاملة التصميم.',
    linkedAssemblies: [
      {
        assemblyId: 'turret',
        modeledIn3D: true,
        classification: 'documented',
        roleEn: 'Complete rotating turret root assembly.',
        roleAr: 'المجموعة الكاملة للبرج الدوار.',
      },
      {
        assemblyId: 'main-gun',
        modeledIn3D: true,
        classification: 'documented',
        roleEn: '125 mm smoothbore external barrel (2A46M / 2A46M-5 family).',
        roleAr: 'السبطانة الخارجية 125 ملم (عائلة 2A46M / 2A46M-5).',
      },
      {
        assemblyId: 'gun-breech',
        modeledIn3D: true,
        classification: 'approximate',
        roleEn: 'Breech block, cradle & hydraulic recoil buffers.',
        roleAr: 'المؤخرة ومهد المدفع وأسطوانات الارتداد.',
      },
      {
        assemblyId: 'autoloader',
        modeledIn3D: true,
        classification: 'illustrative',
        roleEn: 'AZ-184 carousel & vertical hoist system.',
        roleAr: 'منظومة الملقم الآلي AZ-184.',
      },
      {
        assemblyId: 'autoloader-carousel',
        modeledIn3D: true,
        classification: 'illustrative',
        roleEn: '22-cassette floor ammunition storage ring.',
        roleAr: 'صينية تخزين 22 حاوية في أرضية البدن.',
      },
      {
        assemblyId: 'observation-equipment',
        modeledIn3D: true,
        classification: 'documented',
        roleEn: 'Gunner/commander optical & thermal housings.',
        roleAr: 'أغطية مناظير الرصد النهارية والحرارية.',
      },
      {
        assemblyId: 'internal-crew',
        modeledIn3D: true,
        classification: 'approximate',
        roleEn: 'Three-person crew arrangement across hull & turret basket.',
        roleAr: 'توزيع الطاقم الثلاثي بين البدن وسلة البرج.',
      },
    ],
    terminology: [
      {
        termEn: 'Fighting Compartment',
        termAr: 'مقصورة القتال',
        definitionEn: 'Combined central hull carousel bay and rotating turret basket housing gun, crew, and electronics.',
        definitionAr: 'الحيز الوسطي المشترك بين صينية البدن وسلة البرج الحاضن للمدفع والطاقم والإلكترونيات.',
      },
      {
        termEn: 'Configuration Traceability',
        termAr: 'تتبع الفروق بين النسخ',
        definitionEn: 'Distinguishing verified baseline T-90S hardware from batch-dependent upgrades (such as 2A46M-5 or sight swaps).',
        definitionAr: 'التمييز بين تجهيزات T-90S القياسية والترقيات المرتبطة بدفعات التصدير اللاحقة.',
      },
    ],
    quiz: [
      {
        id: 'q2-10-1',
        questionEn: 'How do the turret assemblies and lower hull carousel work together as one integrated system?',
        questionAr: 'كيف تتكامل مكونات البرج مع صينية البدن السفلية كمنظومة واحدة؟',
        optionsEn: [
          'The floor carousel indexes cassettes beneath the rear hoist to feed the trunnion-mounted gun while crew, sights, and stabilizer share the rotating basket',
          'The turret floats independently above the hull without a mechanical bearing or slip ring',
          'The main gun connects directly to the V-92S2 cooling fan shaft',
        ],
        optionsAr: [
          'تُحضر الصينية السفلية الحاويات أسفل الرافعة الخلفية لتغذية المدفع بينما يتشارك الطاقم والمناظير والاستقرار سلة البرج الدوارة',
          'يطفو البرج منفصلاً فوق البدن دون محمل أو حلقة انزلاق',
          'يتصل المدفع مباشرة بعمود مروحة تبريد المحرك',
        ],
        correctIndex: 0,
        feedbackCorrectEn: 'Correct. Every turret and hull-floor fighting subsystem—gun, recoil cradle, carousel, hoist, sights, stabilizer, and crew basket—interlocks physically and electronically.',
        feedbackCorrectAr: 'صحيح. تتكامل جميع الأنظمة فيزيائياً وإلكترونياً بين الصينية السفلية والمدفع والمهد والمناظير والاستقرار وسلة الطاقم.',
        feedbackWrongEn: 'Incorrect. The turret mounts to the hull bearing and slip ring, aligning its gun breech directly with the floor autoloader hoist.',
        feedbackWrongAr: 'غير صحيح. يرتبط البرج بالبدن عبر المحمل الحلقي وحلقة الانزلاق مع محاذاة المؤخرة لرافعة الصينية.',
      },
    ],
    references: [
      {
        sourceEn: 'Integrated T-90S Export Documentation & 34-Assembly Simulator Architecture',
        sourceAr: 'التوثيق المتكامل لنسخة التصدير T-90S وبنية المجموعات الـ 34 بالمحاكي',
        scopeEn: 'Cross-system mechanical & spatial overview; undocumented internal electronics/alloys/pressures remain omitted.',
        scopeAr: 'النظرة الشاملة للترابط الميكانيكي والمكاني مع استبعاد البيانات الداخلية غير الموثقة.',
      },
    ],
  },
];
