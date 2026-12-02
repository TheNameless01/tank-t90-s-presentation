import type { AcademyLesson } from '../types';

export const ENGINE_POWERTRAIN_LESSONS: AcademyLesson[] = [
  // =========================================================================
  // LESSON 01 — INTRODUCTION TO THE V-92S2
  // =========================================================================
  {
    id: 'acad-01',
    number: '01',
    titleEn: 'Introduction to the V-92S2',
    titleAr: 'مقدمة إلى المحرك V-92S2',
    subtitleEn: 'Transverse Powerpack Concept & T-90S Export Placement',
    subtitleAr: 'مفهوم وحدة القدرة العرضية وموقعها في نسخة التصدير T-90S',
    visualMode: 'powerpack-overview',
    objectivesEn: [
      'Identify the role of the V-92S2 diesel engine in standard welded-turret T-90S export builds.',
      'Understand why the engine is mounted transversely across the rear hull compartment.',
      'Distinguish confirmed V-92S2 specifications from undocumented internal parameters.',
    ],
    objectivesAr: [
      'التعرف على دور محرك الديزل V-92S2 في نسخ التصدير T-90S ذات البرج الملحوم.',
      'فهم سبب تثبيت المحرك عرضياً في الحجرة الخلفية للبدن.',
      'التمييز بين المواصفات الموثقة للمحرك V-92S2 والمعايير الداخلية غير الموثقة.',
    ],
    explanations: [
      {
        headingEn: 'Role in the T-90S Powerpack',
        headingAr: 'الدور الهندسي في مجموعة القدرة لـ T-90S',
        bodyEn:
          'Standard welded-turret T-90S export production uses the V-92S2, a 12-cylinder four-stroke turbocharged multi-fuel diesel engine rated at approx. 1,000 hp (736 kW) at 2,000 rpm. (Earlier T-90 builds utilized the 840 hp V-84MS.) Positioned immediately aft of the armored crew firewall, it serves as the primary mechanical power source driving the planetary transmission and cooling system.',
        bodyAr:
          'تعتمد نسخ التصدير القياسية T-90S ذات البرج الملحوم على المحرك V-92S2، وهو محرك ديزل رباعي الأشواط متعدد الوقود من 12 أسطوانة بشاحن توربيني بقدرة تقارب 1,000 حصان (736 كيلوواط) عند 2,000 دورة/دقيقة (بينما استخدمت نسخ T-90 الأولى محرك V-84MS بقدرة 840 حصاناً). يتموضع المحرك خلف الحاجز المدرع للطاقم مباشرة لتزويد ناقل الحركة الكوكبي ومنظومة التبريد بالقدرة الميكانيكية.',
        classification: 'documented',
      },
      {
        headingEn: 'Why Transverse Mounting Saves Hull Length',
        headingAr: 'أهمية التركيب العرضي في توفير طول البدن',
        bodyEn:
          'Rather than orienting the long V-12 crankshaft along the tank’s front-to-rear axis, the V-92S2 sits sideways (transversely) across the hull beam. This compact packaging shortens the rear engine bay, allowing a lower overall hull length (~6.86 m) while leaving space immediately behind the engine for the dual-side planetary transmission and final drives.',
        bodyAr:
          'بدلاً من وضع عمود المرفق الطويل لمحرك V-12 طولياً من الأمام إلى الخلف، يُثبت المحرك V-92S2 عرضياً عبر عرض البدن. يقلص هذا الترتيب المدمج طول حجرة المحرك الخلفية، مما يحافظ على قصر البدن الكلي (~6.86 م) ويفسح المجال مباشرة خلف المحرك لناقل الحركة الكوكبي المزدوج والنقل النهائي.',
        classification: 'documented',
      },
      {
        headingEn: 'Scope of 3D Representation vs. Undocumented Details',
        headingAr: 'حدود النمذجة ثلاثية الأبعاد والبيانات غير الموثقة',
        bodyEn:
          'In the 3D tank model, the V-92S2 is represented as an educational envelope showing its transverse crankcase, 60° V-12 cylinder banks, turbocharger, and left-side exhaust duct. Internal bore/stroke geometry, crankcase metallurgy, and fuel-pump calibration tables are not documented and are therefore not fabricated.',
        bodyAr:
          'في النموذج ثلاثي الأبعاد للدبابة، يُعرض المحرك V-92S2 كتمثيل تعليمي يوضح الكتلة العرضية، وصفي الأسطوانات بزاوية 60°، والشاحن التوربيني، وأنبوب العادم الأيسر. أما الأبعاد الداخلية للأسطوانات، وتركيب السبائك، وجداول معايرة مضخة الوقود فغير موثقة ولا يتم اختلاقها.',
        classification: 'approximate',
      },
    ],
    linkedAssemblies: [
      {
        assemblyId: 'engine',
        modeledIn3D: true,
        roleEn: 'Transverse V-92S2 engine envelope inside rear hull bay.',
        roleAr: 'المجسم التمثيلي للمحرك العرضي V-92S2 داخل الحجرة الخلفية.',
        limitationEn: 'Internal pistons, crankshaft, and oil galleries are shown in Academy diagrams only.',
        limitationAr: 'المكابس الداخلية وعمود المرفق ومسارات الزيت تُعرض في مخططات الأكاديمية فقط.',
      },
      {
        assemblyId: 'transmission',
        modeledIn3D: true,
        roleEn: 'Receives lateral mechanical drive directly aft of the V-92S2.',
        roleAr: 'يستقبل الحركة الميكانيكية مباشرة خلف المحرك V-92S2.',
      },
      {
        assemblyId: 'cooling',
        modeledIn3D: true,
        roleEn: 'Mounted directly above the engine bay under the hinged louvers.',
        roleAr: 'يقع فوق حجرة المحرك مباشرة أسفل فتحات التهوية الشبكية.',
      },
      {
        assemblyId: 'crew-bulkheads',
        modeledIn3D: true,
        roleEn: 'Armored firewall isolating the crew compartment from the engine bay.',
        roleAr: 'الحاجز الفاصل الذي يعزل مقصورة الطاقم عن حجرة المحرك.',
      },
      {
        assemblyId: 'hull-rear-equipment',
        modeledIn3D: true,
        roleEn: 'External 200 L drums supplying supplementary fuel lines.',
        roleAr: 'براميل الوقود الخلفية سعة 200 لتر لتغذية خطوط الوقود الإضافية.',
      },
    ],
    terminology: [
      {
        termEn: 'Transverse Powerpack',
        termAr: 'مجموعة القدرة العرضية',
        definitionEn: 'Engine mounted perpendicular to the vehicle centerline to minimize engine-bay length.',
        definitionAr: 'تثبيت المحرك عمودياً على محور المركبة لتقليص طول الحجرة الخلفية.',
      },
      {
        termEn: 'Multi-Fuel Diesel',
        termAr: 'ديزل متعدد الوقود',
        definitionEn: 'Compression-ignition engine architecture capable of running on diesel or approved alternative fuels.',
        definitionAr: 'محرك اشتعال بالانضغاط مصمم للعمل بالديزل أو أنواع وقود معتمدة بديلة.',
      },
      {
        termEn: 'Armored Firewall',
        termAr: 'الحاجز الفاصل المدرع',
        definitionEn: 'Transverse partition sealing crew spaces from engine heat, vibration, and fluids.',
        definitionAr: 'جدار عرضي يعزل الطاقم عن حرارة المحرك واهتزازاته وسوائله.',
      },
    ],
    quiz: [
      {
        id: 'q01-1',
        questionEn: 'Why is the V-92S2 engine mounted transversely across the rear T-90S hull?',
        questionAr: 'لماذا يُثبت المحرك V-92S2 عرضياً في مؤخرة بدن الدبابة T-90S؟',
        optionsEn: [
          'To keep the rear engine compartment short and maintain a compact overall hull length',
          'To place the radiator underneath the floor',
          'To allow the gunner to service cylinders from the turret',
        ],
        optionsAr: [
          'لتقليص طول حجرة المحرك الخلفية والحفاظ على قصر الطول الكلي للبدن',
          'لوضع المبرد أسفل أرضية البدن',
          'لتمكين الرامي من صيانة الأسطوانات من داخل البرج',
        ],
        correctIndex: 0,
        feedbackCorrectEn: 'Correct. Transverse mounting shortens the powerpack bay, helping keep hull length around 6.86 m while leaving space behind it for the planetary transmission.',
        feedbackCorrectAr: 'إجابة صحيحة. التركيب العرضي يوفر طولاً قيماً في البدن (~6.86 م) ويترك حيزاً خلف المحرك لناقل الحركة الكوكبي.',
        feedbackWrongEn: 'Not quite. Transverse mounting saves longitudinal space along the hull so the transmission and crew spaces fit compactly.',
        feedbackWrongAr: 'غير صحيح. الغرض الأساسي من التركيب العرضي هو توفير الطول في البدن لاستيعاب ناقل الحركة وحيز الطاقم بفعالية.',
      },
      {
        id: 'q01-2',
        questionEn: 'Which specification is documented for the V-92S2 on standard welded-turret T-90S export tanks?',
        questionAr: 'أي من المواصفات التالية موثق للمحرك V-92S2 في نسخ التصدير T-90S ذات البرج الملحوم؟',
        optionsEn: [
          'Approx. 1,000 hp (736 kW) @ 2,000 rpm, V-12 turbocharged diesel',
          'Exact internal piston ring gap and injector rail bar pressure',
          '16-cylinder gas turbine',
        ],
        optionsAr: [
          'نحو 1,000 حصان (736 كيلوواط) عند 2,000 د/د، محرك ديزل V-12 توربيني',
          'خلوص حلقات المكبس الدقيق وضغط مسطرة الحقن بالبار',
          'توربينة غازية من 16 أسطوانة',
        ],
        correctIndex: 0,
        feedbackCorrectEn: 'Correct. Approx. 1,000 hp (736 kW) at 2,000 rpm and the V-12 turbocharged diesel architecture are documented; internal tolerances and pressures are not documented.',
        feedbackCorrectAr: 'صحيح. قدرة ~1,000 حصان عند 2,000 د/د وتكوين V-12 ديزل توربيني موثقة؛ بينما الخلوصات والضغوط الدقيقة غير موثقة.',
        feedbackWrongEn: 'Incorrect. Internal clearances and exact injection pressures are undocumented, and the V-92S2 is a V-12 piston diesel rather than a gas turbine.',
        feedbackWrongAr: 'غير صحيح. الخلوصات وضغوط الحقن الدقيقة غير موثقة، كما أن V-92S2 محرك ديزل مكبسي V-12 وليس توربينة غازية.',
      },
    ],
  },

  // =========================================================================
  // LESSON 02 — ENGINE ARCHITECTURE
  // =========================================================================
  {
    id: 'acad-02',
    number: '02',
    titleEn: 'Engine Architecture',
    titleAr: 'البنية المعمارية للمحرك',
    subtitleEn: '60° V-12 Arrangement & Major Engine Assemblies',
    subtitleAr: 'ترتيب V-12 بزاوية 60° والمجموعات الرئيسية للمحرك',
    visualMode: 'v12-architecture',
    objectivesEn: [
      'Identify the two 6-cylinder banks arranged in a 60° V-angle configuration.',
      'Understand the mechanical role of the crankcase, crankshaft, cylinder heads, manifolds, and turbocharger.',
      'Trace how internal combustion forces become rotational shaft torque.',
    ],
    objectivesAr: [
      'التعرف على صفي الأسطوانات الست المرتبين بزاوية 60° بشكل V.',
      'فهم الوظيفة الميكانيكية لعلبة المرفق وعمود المرفق ورؤوس الأسطوانات ومجمعات الهواء والعادم والشاحن التوربيني.',
      'تتبع تحول قوى الاحتراق داخل الأسطوانات إلى عزم دوران على عمود الخرج.',
    ],
    explanations: [
      {
        headingEn: '12-Cylinder 60° V-Bank Layout',
        headingAr: 'تخطيط الأسطوانات الـ 12 بزاوية 60 درجة',
        bodyEn:
          'The V-92S2 arranges twelve cylinders into two banks of six cylinders angled at 60 degrees above a shared lower crankcase. Using a V-12 layout instead of an inline-12 cuts engine length in half while keeping firing intervals smooth and balanced, minimizing torsional vibration on the hull structure.',
        bodyAr:
          'يوزع المحرك V-92S2 اثنتي عشرة أسطوانة على صفين (6 أسطوانات في كل صف) بزاوية 60 درجة فوق علبة مرفق سفلية مشتركة. يختصر هذا الشكل طول المحرك إلى النصف مقارنة بالصف المستقيم، كما يوزع أشواط القدرة بانتظام لتقليل الاهتزازات الالتوائية.',
        classification: 'documented',
      },
      {
        headingEn: 'Major Engine Assemblies & Conceptual Roles',
        headingAr: 'المكونات الرئيسية ووظائفها المفاهيمية',
        bodyEn:
          'Each assembly performs a distinct mechanical duty: the crankcase supports the main bearings and crankshaft; pistons and connecting rods convert linear gas pressure into crank rotation; cylinder heads seal the combustion chambers and carry intake/exhaust valves; manifolds route fresh air and spent exhaust; and the centrifugal turbocharger boosts air density.',
        bodyAr:
          'يؤدي كل جزء وظيفة محددة: تحمل علبة المرفق المحامل الرئيسية وعمود المرفق؛ وتحوّل المكابس وأذرع التوصيل ضغط الغازات الخطي إلى دوران؛ وتغلق رؤوس الأسطوانات غرف الاحتراق وتضم الصمامات؛ وتوجه المجمعات الهواء النقي والعادم؛ بينما يرفع الشاحن التوربيني كثافة الهواء.',
        classification: 'illustrative',
      },
    ],
    linkedAssemblies: [
      {
        assemblyId: 'engine',
        modeledIn3D: true,
        roleEn: 'Displays dual 6-cylinder V-banks, valve covers, crankcase block, turbocharger torus, and exhaust pipe.',
        roleAr: 'يُظهر صفي الأسطوانات الـ 6، وأغطية الصمامات، وكتلة علبة المرفق، والشاحن التوربيني، ومخرج العادم.',
        limitationEn: 'Individual pistons, camshafts, and valve springs are conceptual in Academy schematics and are not modeled inside the 3D block.',
        limitationAr: 'المكابس الفردية وأعمدة الكامات ونوابض الصمامات توضيحية في الرسوم الهندسية وليست منمذجة داخل كتلة المحرك ثلاثية الأبعاد.',
      },
      {
        assemblyId: 'transmission',
        modeledIn3D: true,
        roleEn: 'Couples directly to the V-92S2 crankshaft output shaft.',
        roleAr: 'يتصل مباشرة بعمود خرج عمود المرفق للمحرك.',
      },
    ],
    terminology: [
      {
        termEn: 'Cylinder Bank (60° V)',
        termAr: 'صف الأسطوانات (بزاوية 60°)',
        definitionEn: 'Row of six aligned cylinders inclined relative to the opposing row above a single crankshaft.',
        definitionAr: 'صف من ست أسطوانات مائلة بالنسبة للصف المقابل فوق عمود مرفق مشترك.',
      },
      {
        termEn: 'Crankcase & Crankshaft',
        termAr: 'علبة وعمود المرفق',
        definitionEn: 'Lower structural housing holding the rotating shaft that converts reciprocating piston strokes into torque.',
        definitionAr: 'الهيكل السفلي الحامل للعمود الدوار الذي يحول الحركة الترددية للمكابس إلى عزم دوران.',
      },
      {
        termEn: 'Fuel Injection System (Conceptual)',
        termAr: 'منظومة حقن الوقود (مفاهيمياً)',
        definitionEn: 'Delivers atomized diesel fuel into compressed hot cylinder air near top dead center.',
        definitionAr: 'تحقن وقود الديزل المذرر داخل الهواء المضغوط الساخن قرب النقطة الميتة العليا.',
      },
    ],
    quiz: [
      {
        id: 'q02-1',
        questionEn: 'How are the twelve cylinders arranged inside the V-92S2 diesel engine?',
        questionAr: 'كيف تُرتب الأسطوانات الاثنتا عشرة داخل محرك الديزل V-92S2؟',
        optionsEn: [
          'Two banks of six cylinders in a V configuration',
          'Twelve cylinders in one straight longitudinal row',
          'Three opposed radial rings',
        ],
        optionsAr: [
          'في صفين من ست أسطوانات لكل منهما بشكل V',
          'اثنتا عشرة أسطوانة في صف واحد طويل',
          'ثلاث حلقات شعاعية متقابلة',
        ],
        correctIndex: 0,
        feedbackCorrectEn: 'Correct. The V-92S2 uses two 6-cylinder banks arranged in a compact V-12 layout (60° V-angle).',
        feedbackCorrectAr: 'صحيح. يعتمد V-92S2 على صفين من 6 أسطوانات بشكل V (بزاوية 60°).',
        feedbackWrongEn: 'Incorrect. Twelve inline cylinders would be far too long for a transverse tank engine bay; it uses two 6-cylinder banks in a V-12.',
        feedbackWrongAr: 'غير صحيح. الصف المستقيم المكون من 12 أسطوانة سيكون طويلاً جداً للتركيب العرضي، لذا يُستخدم ترتيب V-12 بصفين.',
      },
    ],
  },

  // =========================================================================
  // LESSON 03 — FOUR-STROKE DIESEL OPERATING PRINCIPLE (INTERACTIVE ANIMATION)
  // =========================================================================
  {
    id: 'acad-03',
    number: '03',
    titleEn: 'Four-Stroke Diesel Operating Principle',
    titleAr: 'مبدأ عمل محرك الديزل رباعي الأشواط',
    subtitleEn: 'Interactive Piston, Valve & Crankshaft Cycle Simulation',
    subtitleAr: 'محاكاة تفاعلية لحركة المكبس والصمامات وعمود المرفق',
    visualMode: 'four-stroke',
    objectivesEn: [
      'Sequence the four strokes of a diesel cycle: Intake, Compression, Power, and Exhaust.',
      'Explain why compression ignition raises air temperature enough to ignite diesel without spark plugs.',
      'Observe how valve opening, piston motion, and crankshaft rotation synchronize across 720°.',
    ],
    objectivesAr: [
      'ترتيب الأشواط الأربعة لدورة الديزل: السحب، الانضغاط، القدرة، والعادم.',
      'تفسير كيف يرفع الانضغاط حرارة الهواء بما يكفي لاشتعال الديزل دون شمعات إشعال.',
      'ملاحظة تزامن فتح الصمامات وحركة المكبس ودوران عمود المرفق عبر دورة 720 درجة.',
    ],
    explanations: [
      {
        headingEn: 'Compression Ignition vs. Spark Ignition',
        headingAr: 'الاشتعال بالانضغاط مقابل الاشتعال بالشرارة',
        bodyEn:
          'Unlike gasoline engines that draw in an air-fuel mixture and ignite it with a spark plug, a four-stroke diesel cylinder draws in ONLY air during the Intake stroke. Compressing that air sharply raises its temperature and pressure so that when diesel fuel is injected near the top of the Compression stroke, it self-ignites smoothly.',
        bodyAr:
          'على عكس محركات البنزين التي تسحب خليطاً من الهواء والوقود وتشعله بشرارة، يسحب محرك الديزل رباعي الأشواط الهواء النقي فقط في شوط السحب. يؤدي انضغاط هذا الهواء إلى رفع حرارته وضغطه بشدة بحيث يشتعل الوقود ذاتياً فور حقنه قرب نهاية شوط الانضغاط.',
        classification: 'documented',
      },
      {
        headingEn: 'Conceptual Two-Revolution Cycle (720°)',
        headingAr: 'دورة الدوران الكاملة (720 درجة)',
        bodyEn:
          'Completing all four strokes requires four piston travels (down–up–down–up) corresponding to two full revolutions (720°) of the crankshaft. Only one of the four strokes (Power) produces driving torque; the V-12 configuration staggers cylinder phases so multiple cylinders deliver power smoothly in every rotation.',
        bodyAr:
          'يتطلب إتمام الأشواط الأربعة أربع حركات للمكبس (نزول-صعود-نزول-صعود)، وهو ما يعادل دورتين كاملتين (720 درجة) لعمود المرفق. ينتج شوط القدرة وحده العزم الدافع، ولذلك يوزع تصميم V-12 أطوار الأسطوانات لضمان استمرارية ونعومة العزم.',
        classification: 'illustrative',
      },
    ],
    linkedAssemblies: [
      {
        assemblyId: 'engine',
        modeledIn3D: true,
        roleEn: 'Houses all 12 four-stroke diesel cylinders across two V-banks.',
        roleAr: 'يضم الأسطوانات الـ 12 رباعية الأشواط عبر صفي V.',
        limitationEn: 'The 3D tank engine is an external powerpack block; single-cylinder internal kinematics are demonstrated conceptually in this lesson’s animation.',
        limitationAr: 'مجسم المحرك في العرض ثلاثي الأبعاد هو الكتلة الخارجية؛ وتُعرض الحركة الداخلية للمكبس والصمامات مفاهيمياً في هذا الرسم المتحرك.',
      },
    ],
    terminology: [
      {
        termEn: 'Intake Stroke',
        termAr: 'شوط السحب',
        definitionEn: 'Piston descends with intake valve open, drawing fresh (or turbo-boosted) air into the cylinder.',
        definitionAr: 'يهبط المكبس مع انفتاح صمام السحب لاستقبال الهواء النقي داخل الأسطوانة.',
      },
      {
        termEn: 'Compression Stroke',
        termAr: 'شوط الانضغاط',
        definitionEn: 'Both valves close and the rising piston compresses the air charge, raising its temperature.',
        definitionAr: 'ينغلق الصمامان ويصعد المكبس لضغط الهواء ورفع درجة حرارته.',
      },
      {
        termEn: 'Power (Expansion) Stroke',
        termAr: 'شوط القدرة (التمدد)',
        definitionEn: 'Injected fuel ignites in hot compressed air; expanding gas forces the piston down to turn the crank.',
        definitionAr: 'يشتعل الوقود المحقون في الهواء الساخن فيتمدد الغاز ويدفع المكبس لأسفل لتدوير عمود المرفق.',
      },
      {
        termEn: 'Exhaust Stroke',
        termAr: 'شوط العادم',
        definitionEn: 'Exhaust valve opens while the piston rises to expel combustion gases out of the cylinder.',
        definitionAr: 'يُفتح صمام العادم ويصعد المكبس لطرد غازات الاحتراق خارج الأسطوانة.',
      },
    ],
    quiz: [
      {
        id: 'q03-1',
        questionEn: 'What is the primary purpose of the Compression stroke in a diesel engine?',
        questionAr: 'ما الغرض الأساسي من شوط الانضغاط في محرك الديزل؟',
        optionsEn: [
          'To compress intake air and raise its temperature so injected diesel fuel auto-ignites',
          'To expel spent combustion gases through the exhaust manifold',
          'To spin the cooling fan directly',
        ],
        optionsAr: [
          'ضغط الهواء المسحوب ورفع درجة حرارته ليشتعل وقود الديزل ذاتياً عند الحقن',
          'طرد غازات الاحتراق المستهلكة عبر مجمع العادم',
          'تدوير مروحة التبريد مباشرة',
        ],
        correctIndex: 0,
        feedbackCorrectEn: 'Correct. Compressing the trapped air dramatically raises its temperature, enabling compression ignition without a spark plug.',
        feedbackCorrectAr: 'صحيح. ضغط الهواء المحبوس يرفع حرارته بشكل حاد مما يحقق الاشتعال بالانضغاط دون شمعة إشعال.',
        feedbackWrongEn: 'Not quite. Expelling spent gases happens during the Exhaust stroke; Compression heats the air prior to fuel injection.',
        feedbackWrongAr: 'غير صحيح. طرد الغازات يحدث في شوط العادم، أما الانضغاط فيرفع حرارة الهواء قبل حقن الوقود.',
      },
      {
        id: 'q03-2',
        questionEn: 'During which stroke do both the intake and exhaust valves remain closed while expanding gases push the piston down?',
        questionAr: 'في أي شوط يبقى صماما السحب والعادم مغلقين بينما تدفع الغازات المتمددة المكبس لأسفل؟',
        optionsEn: ['Stage 3 — Power Stroke', 'Stage 1 — Intake Stroke', 'Stage 4 — Exhaust Stroke'],
        optionsAr: ['المرحلة 3 — شوط القدرة', 'المرحلة 1 — شوط السحب', 'المرحلة 4 — شوط العادم'],
        correctIndex: 0,
        feedbackCorrectEn: 'Correct. During the Power stroke both valves are sealed shut so expanding combustion pressure drives the piston and crankshaft.',
        feedbackCorrectAr: 'إجابة صحيحة. في شوط القدرة يظل الصمامان مغلقين لتوجيه كامل ضغط التمدد لدفع المكبس وتدوير عمود المرفق.',
        feedbackWrongEn: 'Incorrect. In Intake the intake valve is open, and in Exhaust the exhaust valve is open.',
        feedbackWrongAr: 'غير صحيح. في السحب يكون صمام السحب مفتوحاً، وفي العادم يكون صمام العادم مفتوحاً.',
      },
    ],
  },

  // =========================================================================
  // LESSON 04 — AIR INTAKE & TURBOCHARGING
  // =========================================================================
  {
    id: 'acad-04',
    number: '04',
    titleEn: 'Air Intake & Turbocharging',
    titleAr: 'سحب الهواء والشحن التوربيني',
    subtitleEn: 'Forced Induction Principles in the V-92S2 Engine',
    subtitleAr: 'مبادئ الشحن الجبري بالهواء في المحرك V-92S2',
    visualMode: 'air-turbo',
    objectivesEn: [
      'Trace conceptual airflow from hull intake filtration through the turbocharger compressor to the cylinders.',
      'Explain how exhaust energy drives the compressor wheel without draining crankshaft power.',
      'Understand why dense compressed intake air enables higher diesel power output in compact displacement.',
    ],
    objectivesAr: [
      'تتبع مسار الهواء من مداخل التنقية بالبدن عبر ضاغط الشاحن التوربيني إلى الأسطوانات.',
      'توضيح كيفية استخدام طاقة العادم لتدوير الضاغط دون استهلاك قدرة عمود المرفق مباشرة.',
      'فهم سبب زيادة القدرة الناتجة عن رفع كثافة الهواء الداخل إلى الأسطوانات.',
    ],
    explanations: [
      {
        headingEn: 'Why the V-92S2 Uses Turbocharging',
        headingAr: 'سبب اعتماد الشحن التوربيني في V-92S2',
        bodyEn:
          'To generate ~1,000 hp within the tight rear armor volume of a T-90S, the V-92S2 cannot rely solely on natural atmospheric suction. A centrifugal turbocharger compresses filtered intake air before it enters the cylinder banks, packing significantly more oxygen molecules into each intake stroke so more fuel can burn cleanly and produce greater torque.',
        bodyAr:
          'لتوليد قدرة تقارب 1,000 حصان داخل الحيز الخلفي المحدود للبدن، لا يكفي السحب الطبيعي للهواء الجوي. يضغط الشاحن التوربيني الطارد الهواء المنقى قبل دخوله إلى الأسطوانات، مما يضاعف كمية الأكسجين المتاحة للاحتراق النظيف وإنتاج عزم أعلى.',
        classification: 'documented',
      },
      {
        headingEn: 'Turbine-Compressor Shaft Coupling (Conceptual)',
        headingAr: 'اقتران التوربينة والضاغط على عمود مشترك',
        bodyEn:
          'A turbocharger links two wheels on one high-speed shaft: the hot-side turbine wheel captures residual kinetic and thermal energy from engine exhaust gases, spinning the cold-side compressor wheel that pressurizes incoming air. Exact boost pressure curves and air-cleaner cyclone specs are not documented.',
        bodyAr:
          'يربط الشاحن التوربيني عجلتين على عمود واحد: تستخلص التوربينة الطاقة الحركية والحرارية من غازات العادم لتدوير عجلة الضاغط على الجانب البارد التي تكبس الهواء النقي. أما قيم ضغط التعزيز وتفاصيل المنقيات الدقيقة فغير موثقة.',
        classification: 'illustrative',
      },
    ],
    linkedAssemblies: [
      {
        assemblyId: 'engine',
        modeledIn3D: true,
        roleEn: 'Features the external turbocharger torus housing on the engine side.',
        roleAr: 'يعرض الغلاف التمثيلي للشاحن التوربيني على جانب كتلة المحرك.',
        limitationEn: 'Internal air-filter canisters and impeller blades are conceptual in this lesson.',
        limitationAr: 'مرشحات الهواء الداخلية وريش الضاغط التوربينية معروضة كمفاهيم في هذا الدرس.',
      },
      {
        assemblyId: 'hull-roof',
        modeledIn3D: true,
        roleEn: 'Rear engine deck grilles pass intake/cooling airflow into the compartment.',
        roleAr: 'تمرر فتحات السقف الخلفي الهواء إلى داخل حجرة المحرك.',
      },
    ],
    terminology: [
      {
        termEn: 'Turbocharger Compressor',
        termAr: 'ضاغط الشاحن التوربيني',
        definitionEn: 'Cold-side centrifugal impeller that compresses filtered ambient air toward the intake manifold.',
        definitionAr: 'دفاعة طاردة على الجانب البارد تضغط الهواء المنقى نحو مجمع السحب.',
      },
      {
        termEn: 'Intake Manifold',
        termAr: 'مجمع السحب',
        definitionEn: 'Branching passage distributing pressurized intake air evenly across cylinder ports.',
        definitionAr: 'قناة متفرعة توزع الهواء المضغوط بالتساوي على فتحات الأسطوانات.',
      },
    ],
    quiz: [
      {
        id: 'q04-1',
        questionEn: 'What powers the compressor wheel of the V-92S2 turbocharger?',
        questionAr: 'ما الذي يدير عجلة الضاغط في الشاحن التوربيني للمحرك V-92S2؟',
        optionsEn: [
          'A turbine wheel driven by outgoing engine exhaust gases on a shared shaft',
          'A direct belt from the front idler wheel',
          'The starter battery motor continuously',
        ],
        optionsAr: [
          'عجلة توربينة تدور بفعل غازات العادم الخارجة عبر عمود مشترك',
          'سير مباشر من عجلة التوجيه الأمامية',
          'محرك البطارية الكهربائي بشكل مستمر',
        ],
        correctIndex: 0,
        feedbackCorrectEn: 'Correct. Exhaust gas flow spins the turbine wheel, which turns the compressor wheel via a shared shaft.',
        feedbackCorrectAr: 'صحيح. تدفق غازات العادم يدير التوربينة التي تحرك الضاغط على نفس العمود.',
        feedbackWrongEn: 'Incorrect. A turbocharger recovers exhaust gas energy via a turbine wheel rather than taking drive from the running gear or battery.',
        feedbackWrongAr: 'غير صحيح. يستعيد الشاحن التوربيني طاقة غازات العادم عبر عجلة التوربينة.',
      },
    ],
  },

  // =========================================================================
  // LESSON 05 — COOLING SYSTEM (INTERACTIVE ANIMATION)
  // =========================================================================
  {
    id: 'acad-05',
    number: '05',
    titleEn: 'Cooling System',
    titleAr: 'منظومة التبريد',
    subtitleEn: 'Overhead Radiator, Centrifugal Fan & Coolant Circulation',
    subtitleAr: 'المشع العلوي والمروحة الطاردة ودورة سائل التبريد',
    visualMode: 'cooling-flow',
    objectivesEn: [
      'Understand why diesel combustion requires continuous active heat rejection.',
      'Identify the overhead radiator core and shrouded centrifugal fan beneath the T-90S rear deck.',
      'Observe the conceptual relationship between engine thermal load, coolant flow, and cooling airflow.',
    ],
    objectivesAr: [
      'فهم سبب حاجة محرك الديزل لطرد الحرارة المستمر للحفاظ على الاستقرار الميكانيكي.',
      'التعرف على قلب المشع العلوي والمروحة الطاردة أسفل غطاء المحرك الخلفي.',
      'ملاحظة العلاقة المفاهيمية بين حمل المحرك الحراري وسريان السائل وتدفق هواء التبريد.',
    ],
    explanations: [
      {
        headingEn: 'Purpose of Thermal Regulation',
        headingAr: 'الغرض من تنظيم حرارة المحرك',
        bodyEn:
          'Only part of diesel fuel energy becomes crankshaft work; a large share turns into intense heat across cylinder walls, heads, and pistons. Without liquid cooling, oil film would break down and metal parts would warp or seize. The cooling loop keeps engine operating temperatures within safe structural bounds.',
        bodyAr:
          'يتحول جزء فقط من طاقة الوقود إلى شغل ميكانيكي، بينما يتحول جزء كبير إلى حرارة عالية في جدران الأسطوانات والرؤوس. دون التبريد السائل، ينهار غشاء التزييت وتتشوه المعادن، لذا تحافظ المنظومة على استقرار درجة حرارة المحرك.',
        classification: 'documented',
      },
      {
        headingEn: 'T-90S Top-Deck Radiator & Centrifugal Blower',
        headingAr: 'المبرد العلوي والمروحة الطاردة المركزية في T-90S',
        bodyEn:
          'To maintain a low hull profile, the T-90S places its liquid-cooling radiator horizontally above the engine bay directly beneath the hinged rear roof louvers (`hull-roof`). A shrouded centrifugal fan draws ambient air through the roof grilles and forces it across the radiator heat-exchanger core, cooling the circulating liquid before returning it to the engine block.',
        bodyAr:
          'للحفاظ على انخفاض ارتفاع البدن، يتوضع المبرد السائل أفقياً فوق المحرك مباشرة أسفل شبكات السقف المفصلية (`hull-roof`). تسحب مروحة طاردة مركزية الهواء عبر شبكات السقف وتدفعه عبر قلب المشع لتبريد السائل العائد إلى كتلة المحرك.',
        classification: 'documented',
      },
      {
        headingEn: 'Conceptual Circulation vs. Undocumented Metrics',
        headingAr: 'المفهوم التوضيحي مقابل القيم غير الموثقة',
        bodyEn:
          'The interactive diagram illustrates how higher engine load increases heat rejection demand into the radiator and fan. Exact coolant flow rates (L/min), thermostat opening temperatures, and radiator fin counts are not documented.',
        bodyAr:
          'يوضح المخطط التفاعلي كيف يرفع الحمل العالي الحاجة لتبديد الحرارة عبر المشع والمروحة. أما معدل تدفق السائل (لتر/دقيقة) ودرجات فتح الثرموستات وعدد الزعانف الدقيق فغير موثقة.',
        classification: 'illustrative',
      },
    ],
    linkedAssemblies: [
      {
        assemblyId: 'cooling',
        modeledIn3D: true,
        roleEn: 'Overhead radiator core, fan shroud, and 12-blade centrifugal impeller.',
        roleAr: 'قلب المشع العلوي وغطاء المروحة والدفاعة ذات 12 ريشة.',
      },
      {
        assemblyId: 'hull-roof',
        modeledIn3D: true,
        roleEn: 'Houses the slatted rear deck louvers admitting cooling air.',
        roleAr: 'يضم شبكات التهوية الخلفية التي تسمح بدخول هواء التبريد.',
      },
      {
        assemblyId: 'engine',
        modeledIn3D: true,
        roleEn: 'Heat source transferring thermal load into the coolant circuit.',
        roleAr: 'مصدر الحرارة التي تُنقل عبر سائل التبريد إلى المشع.',
        limitationEn: 'Internal water jackets, thermostat housing, and flexible hoses are illustrative in the Academy diagram.',
        limitationAr: 'قمصان التبريد الداخلية والثرموستات والخراطيم موضحة في المخطط التعليمي فقط.',
      },
    ],
    terminology: [
      {
        termEn: 'Heat Exchanger / Radiator',
        termAr: 'المبادل الحراري / المشع',
        definitionEn: 'Finned core transferring thermal energy from hot liquid coolant into passing airflow.',
        definitionAr: 'قلب مزود بزعانف ينقل الحرارة من سائل التبريد الساخن إلى تيار الهواء.',
      },
      {
        termEn: 'Centrifugal Cooling Fan',
        termAr: 'مروحة التبريد الطاردة',
        definitionEn: 'Shrouded radial blower pulling air through armored deck louvers even at low tank speeds.',
        definitionAr: 'دفاعة هواء محاطة بغلاف تسحب الهواء عبر شبكات السقف حتى عند السرعات المنخفضة.',
      },
    ],
    quiz: [
      {
        id: 'q05-1',
        questionEn: 'What is the main function of the T-90S radiator and centrifugal fan assembly?',
        questionAr: 'ما الوظيفة الرئيسية لمجموعة المشع والمروحة الطاردة في T-90S؟',
        optionsEn: [
          'To draw air through rear deck louvers and reject engine coolant heat to the atmosphere',
          'To inject fuel into the cylinder heads',
          'To lock the planetary transmission gears',
        ],
        optionsAr: [
          'سحب الهواء عبر شبكات السقف الخلفية وطرد حرارة سائل تبريد المحرك إلى الخارج',
          'حقن الوقود في رؤوس الأسطوانات',
          'تثبيت تروس ناقل الحركة الكوكبي',
        ],
        correctIndex: 0,
        feedbackCorrectEn: 'Correct. The centrifugal fan moves air across the overhead radiator core to dissipate engine coolant heat.',
        feedbackCorrectAr: 'صحيح. تدفع المروحة الطاردة الهواء عبر قلب المشع العلوي لتبديد حرارة سائل التبريد.',
        feedbackWrongEn: 'Incorrect. The cooling deck regulates engine temperature by transferring heat from liquid coolant to outside air.',
        feedbackWrongAr: 'غير صحيح. وظيفة مجموعة التبريد هي نقل حرارة سائل التبريد إلى الهواء الخارجي عبر المشع والمروحة.',
      },
    ],
  },

  // =========================================================================
  // LESSON 06 — LUBRICATION SYSTEM (INTERACTIVE ANIMATION)
  // =========================================================================
  {
    id: 'acad-06',
    number: '06',
    titleEn: 'Lubrication System',
    titleAr: 'منظومة التزييت',
    subtitleEn: 'Friction Reduction, Pressurized Oil Film & Wear Protection',
    subtitleAr: 'تقليل الاحتكاك وغشاء الزيت المضغوط وحماية الأجزاء',
    visualMode: 'lubrication-flow',
    objectivesEn: [
      'Explain the four core purposes of engine lubrication: friction reduction, wear prevention, heat removal, and sealing.',
      'Trace the conceptual pressurized oil circuit from sump and pump to bearings and piston walls.',
      'Distinguish universal diesel lubrication concepts from undocumented V-92S2 internal oil routing.',
    ],
    objectivesAr: [
      'شرح الأهداف الأساسية للتزييت: تقليل الاحتكاك، منع التآكل، تبريد الأسطح، والمساعدة في الإحكام.',
      'تتبع المسار المفاهيمي لدورة الزيت المضغوطة من حوض الزيت والمضخة إلى المحامل وجدران الأسطوانات.',
      'التمييز بين مبادئ التزييت العامة ومسارات الزيت الداخلية غير الموثقة في V-92S2.',
    ],
    explanations: [
      {
        headingEn: 'Why Pressurized Lubrication Is Essential',
        headingAr: 'أهمية التزييت المضغوط في محرك الدبابة',
        bodyEn:
          'Inside a 1,000 hp V-12 diesel, crankshaft journals, connecting-rod bearings, piston skirts, camshaft lobes, and the high-speed turbocharger shaft move against each other under extreme mechanical loads. A pressurized oil film separates metal surfaces microscopically, drastically cutting friction and preventing rapid metal-on-metal wear or bearing seizure.',
        bodyAr:
          'داخل محرك V-12 بقدرة 1,000 حصان، تتحرك محامل عمود المرفق وأذرع التوصيل والمكابس والكامات وعمود الشاحن التوربيني تحت أحمال شديدة. يفصل غشاء الزيت المضغوط بين الأسطح المعدنية مجهرياً، مما يخفض الاحتكاك ويمنع التآكل السريع أو انحشار المحامل.',
        classification: 'illustrative',
      },
      {
        headingEn: 'Conceptual Oil Circulation & Heat Transfer',
        headingAr: 'دورة الزيت المفاهيمية ونقل الحرارة',
        bodyEn:
          'Conceptually, an engine oil pump draws oil from the lower sump, pushes it through filtration and an oil-cooling stage, and distributes it through pressurized galleries to main bearings, rod bearings, valvetrain, and piston cooling jets before oil drains back to the sump. Exact V-92S2 oil pump pressure, gallery diameters, and sump capacity are not documented here.',
        bodyAr:
          'مفاهيمياً، تسحب مضخة الزيت الزيت من الحوض السفلي، وتدفعه عبر المرشح ومبرد الزيت إلى الممرات الرئيسية لتغذية المحامل وآلية الصمامات وتبريد المكابس، ثم يعود بالجاذبية للحوض. ضغط مضخة الزيت الدقيق وأقطار الممرات غير موثقة.',
        classification: 'approximate',
      },
    ],
    linkedAssemblies: [
      {
        assemblyId: 'engine',
        modeledIn3D: true,
        roleEn: 'Contains the crankcase sump and internal bearing interfaces conceptually supplied by pressurized oil.',
        roleAr: 'يحتوي حوض الزيت السفلي والمحامل الداخلية المغذاة بدائرة التزييت مفاهيمياً.',
        limitationEn: 'Internal oil pump, oil filter housings, and oil galleries are not physically modeled inside the 3D tank.',
        limitationAr: 'مضخة الزيت ومرشحات الزيت والممرات الداخلية غير منمذجة داخل المجسم ثلاثي الأبعاد، لذا تُشرح بالمخطط التفاعلي.',
      },
      {
        assemblyId: 'cooling',
        modeledIn3D: true,
        roleEn: 'Heat-exchanger bay conceptually linked to rejecting both coolant and oil thermal loads.',
        roleAr: 'حجرة المبادلات الحرارية المسؤولة مفاهيمياً عن تبديد حرارة التبريد والزيت.',
      },
    ],
    terminology: [
      {
        termEn: 'Hydrodynamic Oil Film',
        termAr: 'غشاء الزيت الهيدروديناميكي',
        definitionEn: 'Thin pressurized lubricant layer keeping moving bearing surfaces separated without dry metal contact.',
        definitionAr: 'طبقة زيت مضغوطة رقيقة تفصل الأسطح المتحركة وتمنع التلامس المعدني الجاف.',
      },
      {
        termEn: 'Oil Sump / Pan',
        termAr: 'حوض الزيت السفلي',
        definitionEn: 'Lower reservoir collecting draining lubricant for recirculation by the oil pump.',
        definitionAr: 'الخزان السفلي الذي يتجمع فيه الزيت العائد لإعادة ضخه.',
      },
    ],
    quiz: [
      {
        id: 'q06-1',
        questionEn: 'Why is pressurized oil circulation critical for crankshaft bearings and piston walls?',
        questionAr: 'لماذا يُعد سريان الزيت المضغوط حيوياً لمحامل عمود المرفق وجدران الأسطوانات؟',
        optionsEn: [
          'It creates a protective lubricating film that reduces friction, wear, and local heat',
          'It replaces diesel fuel during the power stroke',
          'It pushes the track links along the ground',
        ],
        optionsAr: [
          'يشكّل غشاءً واقياً يقلل الاحتكاك والتآكل والحرارة الموضعية',
          'يحل محل وقود الديزل في شوط القدرة',
          'يدفع وصلات الجنزير على الأرض',
        ],
        correctIndex: 0,
        feedbackCorrectEn: 'Correct. A pressurized oil film separates high-load moving surfaces, minimizing friction, wear, and overheating.',
        feedbackCorrectAr: 'صحيح. يفصل غشاء الزيت المضغوط الأسطح المتحركة تحت الأحمال العالية، مما يقلل الاحتكاك والتآكل وارتفاع الحرارة.',
        feedbackWrongEn: 'Incorrect. Lubrication protects moving metal interfaces from friction and wear; it does not act as fuel or drive tracks directly.',
        feedbackWrongAr: 'غير صحيح. وظيفة التزييت هي حماية الأجزاء المعدنية المتحركة من الاحتكاك والتآكل.',
      },
    ],
  },

  // =========================================================================
  // LESSON 07 — EXHAUST SYSTEM
  // =========================================================================
  {
    id: 'acad-07',
    number: '07',
    titleEn: 'Exhaust System',
    titleAr: 'منظومة العادم',
    subtitleEn: 'Combustion Gas Evacuation, Turbine Drive & Left-Hull Port',
    subtitleAr: 'تصريف غازات الاحتراق وتدوير التوربينة ومنفذ الجانب الأيسر',
    visualMode: 'exhaust-path',
    objectivesEn: [
      'Trace exhaust gases from the cylinder exhaust valves through the manifold and turbocharger turbine.',
      'Locate the left-side (+X) hull exhaust outlet on the T-90S rear deck.',
      'Understand how exhaust routing reduces backpressure while protecting the crew compartment.',
    ],
    objectivesAr: [
      'تتبع غازات العادم من صمامات العادم عبر المجمع وتوربينة الشاحن التوربيني.',
      'تحديد موقع منفذ العادم على الجانب الأيسر (+X) في مؤخرة بدن T-90S.',
      'فهم كيف يمنع مسار العادم تسرب الغازات إلى الطاقم ويستفيد من طاقة الغاز.',
    ],
    explanations: [
      {
        headingEn: 'Exhaust Gas Path & Turbocharger Energy Recovery',
        headingAr: 'مسار غازات العادم واستعادة الطاقة في التوربينة',
        bodyEn:
          'When each cylinder’s exhaust valve opens on the Exhaust stroke, hot gases collect in the exhaust manifolds and flow into the turbocharger turbine housing. Expanding through the turbine blades converts thermal/pressure energy into shaft work that spins the intake compressor before gases exit safely outboard.',
        bodyAr:
          'عند انفتاح صمام العادم في شوط العادم، تتجمع الغازات الساخنة في مجمعات العادم وتندفع عبر بيت التوربينة في الشاحن التوربيني، حيث تُحوّل طاقتها لتدوير ضاغط الهواء قبل خروجها من البدن.',
        classification: 'documented',
      },
      {
        headingEn: 'T-90S Left-Side Hull Exhaust Outlet',
        headingAr: 'مخرج العادم الأيسر في بدن T-90S',
        bodyEn:
          'Consistent with T-72/T-90 powerpack architecture, the exhaust manifold routes gases out through a shielded rectangular louver manifold on the left (+X) rear fender/hull flank (`hull-roof` / `engine`). Routing exhaust sideways keeps hot plumes clear of the rear fuel drums and cooling air intake.',
        bodyAr:
          'وفقاً لهندسة مجموعة القدرة في T-90S، تُوجَّه غازات العادم جانبياً لتخرج عبر منفذ مستطيل محمي على الجانب الأيسر الخلفي للبدن (+X)، مما يبعد الغازات الساخنة عن براميل الوقود الخلفية ومداخل هواء التبريد العلوية.',
        classification: 'documented',
      },
    ],
    linkedAssemblies: [
      {
        assemblyId: 'engine',
        modeledIn3D: true,
        roleEn: 'Includes the turbocharger unit and lateral exhaust pipe leading to the left flank.',
        roleAr: 'يضم وحدة الشاحن التوربيني وأنبوب العادم المتجه للجانب الأيسر.',
      },
      {
        assemblyId: 'hull-roof',
        modeledIn3D: true,
        roleEn: 'Contains the left-side (+X) armored exhaust louver manifold box.',
        roleAr: 'يضم صندوق منفذ العادم المدرع على الجانب الأيسر للبدن.',
      },
      {
        assemblyId: 'crew-bulkheads',
        modeledIn3D: true,
        roleEn: 'Blocks exhaust fumes and heat from entering the fighting compartment.',
        roleAr: 'يمنع تسرب غازات العادم وحرارتها إلى مقصورة القتال.',
      },
    ],
    terminology: [
      {
        termEn: 'Exhaust Manifold',
        termAr: 'مجمع العادم',
        definitionEn: 'Heat-resistant duct collecting hot exhaust pulses from cylinder exhaust ports toward the turbine.',
        definitionAr: 'قناة مقاومة للحرارة تجمع نبضات العادم من الأسطوانات وتوجهها نحو التوربينة.',
      },
      {
        termEn: 'Left-Side Exhaust Port',
        termAr: 'منفذ العادم الأيسر',
        definitionEn: 'Armored side outlet on the rear left hull discharging spent exhaust gases laterally.',
        definitionAr: 'فتحة تصريف مدرعة على الجانب الخلفي الأيسر للبدن لطرد غازات العادم.',
      },
    ],
    quiz: [
      {
        id: 'q07-1',
        questionEn: 'On which side of the T-90S rear hull is the main engine exhaust port located?',
        questionAr: 'على أي جانب من مؤخرة بدن T-90S يقع منفذ العادم الرئيسي للمحرك؟',
        optionsEn: [
          'Left rear side (+X flank)',
          'Directly beneath the driver’s front glacis',
          'Inside the turret commander cupola',
        ],
        optionsAr: [
          'الجانب الخلفي الأيسر للبدن (+X)',
          'أسفل صفيحة المقدمة للسائق مباشرة',
          'داخل قبة القائد في البرج',
        ],
        correctIndex: 0,
        feedbackCorrectEn: 'Correct. Exhaust gases route laterally out of the left rear hull exhaust port, clear of rear fuel drums and roof louvers.',
        feedbackCorrectAr: 'صحيح. تُصرف غازات العادم جانبياً عبر منفذ الجانب الخلفي الأيسر للبدن بعيداً عن براميل الوقود ومداخل التهوية.',
        feedbackWrongEn: 'Incorrect. The T-90S vents engine exhaust sideways on the left rear hull flank.',
        feedbackWrongAr: 'غير صحيح. يتم تصريف غازات العادم عبر الجانب الخلفي الأيسر للبدن.',
      },
    ],
  },

  // =========================================================================
  // LESSON 08 — TRANSMISSION ARCHITECTURE
  // =========================================================================
  {
    id: 'acad-08',
    number: '08',
    titleEn: 'Transmission Architecture',
    titleAr: 'البنية الهندسية لناقل الحركة',
    subtitleEn: 'Dual-Side Planetary Gearboxes (7F/1R) & Differential Steering',
    subtitleAr: 'علبتا التروس الكوكبيتان (7 أمامية / 1 خلفية) والتوجيه التفاضلي',
    visualMode: 'transmission-planetary',
    objectivesEn: [
      'Explain why a 46.5-tonne tracked vehicle requires a multi-ratio transmission between engine and tracks.',
      'Understand the conceptual layout of the T-90S dual-side mechanical planetary gearbox (7 forward / 1 reverse).',
      'Connect driver steering inputs to differential left/right speed control.',
    ],
    objectivesAr: [
      'توضيح سبب حاجة مركبة مجنزرة بوزن ~46.5 طن إلى ناقل حركة متعدد النسب.',
      'فهم البنية المفاهيمية لناقل الحركة الكوكبي المزدوج (7 سرعات أمامية و 1 خلفية).',
      'ربط أوامر التوجيه من السائق بالتحكم التفاضلي في سرعة الجانبين الأيمن والأيسر.',
    ],
    explanations: [
      {
        headingEn: 'Why a Transmission Is Necessary',
        headingAr: 'لماذا نحتاج إلى ناقل حركة؟',
        bodyEn:
          'A diesel engine produces usable torque only within a bounded speed window (around its rated 2,000 rpm ceiling), whereas a ~46.5-tonne tank must climb steep grades from rest and also travel smoothly on roads. A multi-speed transmission multiplies engine torque at low speeds for heavy acceleration and shifts to higher ratios for cruising.',
        bodyAr:
          'ينتج محرك الديزل عزماً فعالاً ضمن نطاق دوران محدود (حتى نحو 2,000 د/د)، بينما تحتاج الدبابة (~46.5 طن) لعزم هائل عند الانطلاق وصعود المنحدرات وسرعة مريحة على الطرق. يضاعف ناقل الحركة العزم في السرعات المنخفضة ويوفر نسباً أسرع للسير.',
        classification: 'documented',
      },
      {
        headingEn: 'Planetary Gearsets & Dual-Side Steering (7F / 1R)',
        headingAr: 'التروس الكوكبية والتوجيه المزدوج (7 أمامية / 1 خلفية)',
        bodyEn:
          'The T-90S uses twin mechanical planetary transmissions flanking the rear hull (`transmission`), providing 7 forward and 1 reverse speeds. Because planetary gearsets engage concentric sun, planet, and ring elements via clutches/brakes, gear shifts handle high diesel torque in compact space and allow independent left/right speed changes for skid steering. Exact gear ratios are not documented.',
        bodyAr:
          'تستخدم T-90S مجموعتي تروس كوكبية ميكانيكية على جانبي المؤخرة (`transmission`) بـ 7 سرعات أمامية وسرعة خلفية واحدة. تعشق المجموعات الكوكبية الترس الشمسي والكوكبي والحلقي عبر قوابض ومكابح، مما يتحمل العزم العالي في حيز صغير ويتيح تغيير سرعة كل جنزير للتوجيه. نسب التروس الدقيقة غير موثقة.',
        classification: 'documented',
      },
    ],
    linkedAssemblies: [
      {
        assemblyId: 'transmission',
        modeledIn3D: true,
        roleEn: 'Transverse planetary gearbox drums and inboard final-drive shafts.',
        roleAr: 'علب التروس الكوكبية العرضية وأعمدة النقل النهائي الجانبية.',
        limitationEn: 'Internal sun, planet, and ring gear teeth are not modeled inside the 3D housing.',
        limitationAr: 'التروس الشمسية والكوكبية والحلقية الداخلية غير منمذجة داخل الغلاف ثلاثي الأبعاد.',
      },
      {
        assemblyId: 'engine',
        modeledIn3D: true,
        roleEn: 'Supplies rotational input torque from the V-92S2 crankshaft.',
        roleAr: 'يمد ناقل الحركة بعزم الدوران من عمود مرفق المحرك V-92S2.',
      },
      {
        assemblyId: 'driver-station',
        modeledIn3D: true,
        roleEn: 'Driver steering tillers and shift controls command left/right gearbox states.',
        roleAr: 'مقابض التوجيه وذراع التبديل في محطة السائق تتحكم في علبتي التروس.',
      },
    ],
    terminology: [
      {
        termEn: 'Planetary Gearset',
        termAr: 'مجموعة التروس الكوكبية',
        definitionEn: 'Compact coaxial gear arrangement (sun, planets, ring) multiplying torque across multiple ratios.',
        definitionAr: 'ترتيب تروس متحد المحور (شمسي وكوكبي وحلقي) لمضاعفة العزم في حيز مدمج.',
      },
      {
        termEn: 'Differential Skid Steering',
        termAr: 'التوجيه التفاضلي بالانزلاق',
        definitionEn: 'Turning a tracked tank by driving the left and right tracks at different speeds.',
        definitionAr: 'توجيه الدبابة عبر تدوير الجنزيرين الأيمن والأيسر بسرعتين مختلفتين.',
      },
    ],
    quiz: [
      {
        id: 'q08-1',
        questionEn: 'Why does a tracked vehicle like the T-90S require a multi-ratio transmission?',
        questionAr: 'لماذا تحتاج مركبة مجنزرة مثل T-90S إلى ناقل حركة متعدد النسب؟',
        optionsEn: [
          'To match the engine’s narrow rpm band to high starting torque and varied travel speeds',
          'To pump coolant through the overhead radiator',
          'To rotate the commander’s cupola',
        ],
        optionsAr: [
          'لمواءمة نطاق دوران المحرك المحدود مع الحاجة لعزم انطلاق عالٍ وسرعات سير متنوعة',
          'لضخ سائل التبريد عبر المشع العلوي',
          'لتدوير قبة القائد',
        ],
        correctIndex: 0,
        feedbackCorrectEn: 'Correct. The transmission multiplies torque for hill climbing/acceleration and adapts engine speed for road travel while enabling steering.',
        feedbackCorrectAr: 'صحيح. يضاعف ناقل الحركة العزم عند الانطلاق والمرتفعات ويكيف سرعة الدوران مع متطلبات السير والتوجيه.',
        feedbackWrongEn: 'Incorrect. The transmission adapts engine torque and speed to mobility demands and differential steering.',
        feedbackWrongAr: 'غير صحيح. ناقل الحركة مسؤول عن تكييف العزم والسرعة لمتطلبات الحركة والتوجيه.',
      },
    ],
  },

  // =========================================================================
  // LESSON 09 — POWER DELIVERY TO THE TRACKS
  // =========================================================================
  {
    id: 'acad-09',
    number: '09',
    titleEn: 'Power Delivery to the Tracks',
    titleAr: 'نقل القدرة إلى الجنازير',
    subtitleEn: 'Final Drives, Rear Toothed Sprockets & Articulated Track Engagement',
    subtitleAr: 'النقل النهائي وعجلات الدفع المسننة وتعشيق الجنزير',
    visualMode: 'track-engagement',
    objectivesEn: [
      'Explain the mechanical role of the left and right final reduction drives.',
      'Observe how the rear toothed drive sprocket meshes with track link pockets/horns.',
      'Trace how track tension and road-wheel load distribution convert sprocket torque into tank propulsion.',
    ],
    objectivesAr: [
      'توضيح الدور الميكانيكي لمخفضات النقل النهائي اليمنى واليسرى.',
      'ملاحظة كيفية تعشيق أسنان عجلة الدفع الخلفية مع وصلات الجنزير.',
      'تتبع تحول عزم عجلة الدفع إلى قوة دفع للمركبة على الأرض.',
    ],
    explanations: [
      {
        headingEn: 'Role of the Final Reduction Drives',
        headingAr: 'دور مخفضات النقل النهائي',
        bodyEn:
          'Mounted outboard between the planetary transmission and each rear drive sprocket, the final drives perform the last stage of speed reduction and torque multiplication before torque reaches the tracks. Reducing shaft speed one final time reduces stress on upstream gearbox clutches while delivering immense pulling force at the sprocket.',
        bodyAr:
          'تقع مخفضات النقل النهائي بين ناقل الحركة الكوكبي وعجلتي الدفع الخلفيتين، وتنفذ المرحلة الأخيرة من خفض السرعة ومضاعفة العزم قبل وصوله للجنزير، مما يخفف الإجهاد عن علبة التروس ويوفر قوة جر عالية.',
        classification: 'documented',
      },
      {
        headingEn: 'Sprocket-to-Track Mechanical Engagement',
        headingAr: 'التعشيق الميكانيكي بين عجلة الدفع والجنزير',
        bodyEn:
          'On the T-90S, drive power enters at the REAR via 14-tooth drive sprockets (`road-wheels` left / `road-wheels-right`). Sprocket teeth engage the double-pin RMSh track links (`track-assemblies` / `track-assemblies-right`), pulling the lower ground-contact span rearward while the front idler maintains loop tension and the 6 dual road wheels carry vehicle weight.',
        bodyAr:
          'في T-90S، يدخل الدفع من الخلف عبر عجلتي دفع مسننتين (14 سناً) على الجانبين (`road-wheels` يساراً و`road-wheels-right` يميناً). تتعشق الأسنان مع وصلات الجنزير (`track-assemblies` / `track-assemblies-right`) لتسحب المسار الأرضي وتدفع المركبة للأمام، بينما تحفظ عجلة التوجيه الأمامية شد الجنزير.',
        classification: 'documented',
      },
    ],
    linkedAssemblies: [
      {
        assemblyId: 'transmission',
        modeledIn3D: true,
        roleEn: 'Includes the left and right final-drive shafts linking gearbox to sprockets.',
        roleAr: 'يشمل أعمدة النقل النهائي اليسرى واليمنى المتصلة بعجلات الدفع.',
      },
      {
        assemblyId: 'road-wheels',
        modeledIn3D: true,
        roleEn: 'Left rear toothed drive sprocket, 6 road wheels, front idler, and 3 return rollers.',
        roleAr: 'عجلة الدفع الخلفية المسننة اليسرى، وعجلات السير الست، والتوجيه، وبكرات الإرجاع.',
      },
      {
        assemblyId: 'road-wheels-right',
        modeledIn3D: true,
        roleEn: 'Right rear toothed drive sprocket, 6 road wheels, front idler, and 3 return rollers.',
        roleAr: 'عجلة الدفع الخلفية المسننة اليمنى، وعجلات السير الست، والتوجيه، وبكرات الإرجاع.',
      },
      {
        assemblyId: 'track-assemblies',
        modeledIn3D: true,
        roleEn: 'Left double-pin articulated RMSh track loop propelled by the left sprocket.',
        roleAr: 'حلقة الجنزير المفصلي الأيسر المدفوعة بعجلة الدفع اليسرى.',
      },
      {
        assemblyId: 'track-assemblies-right',
        modeledIn3D: true,
        roleEn: 'Right double-pin articulated RMSh track loop propelled by the right sprocket.',
        roleAr: 'حلقة الجنزير المفصلي الأيمن المدفوعة بعجلة الدفع اليمنى.',
      },
    ],
    terminology: [
      {
        termEn: 'Final Drive',
        termAr: 'النقل النهائي',
        definitionEn: 'Outboard gear reduction unit transferring multiplied torque from transmission to drive sprocket.',
        definitionAr: 'وحدة تخفيض تروس خارجية تنقل العزم المضاعف من ناقل الحركة إلى عجلة الدفع.',
      },
      {
        termEn: 'Toothed Drive Sprocket',
        termAr: 'عجلة الدفع المسننة',
        definitionEn: 'Rear sprocket wheel whose teeth physically engage track link openings to pull the track belt.',
        definitionAr: 'العجلة الخلفية ذات الأسنان التي تتعشق مادياً مع وصلات الجنزير لسحبه وتدويره.',
      },
    ],
    quiz: [
      {
        id: 'q09-1',
        questionEn: 'What is the mechanical role of the final drives just ahead of the rear sprockets?',
        questionAr: 'ما الدور الميكانيكي لمجموعة النقل النهائي قبل عجلة الدفع الخلفية مباشرة؟',
        optionsEn: [
          'Perform the last speed reduction and torque multiplication before driving the sprockets',
          'Filter engine exhaust gases',
          'Elevate the 125 mm main gun barrel',
        ],
        optionsAr: [
          'تنفيذ المرحلة الأخيرة من خفض السرعة ومضاعفة العزم قبل تدوير عجلتي الدفع',
          'تنقية غازات عادم المحرك',
          'رفع سبطانة المدفع الرئيسي عيار 125 ملم',
        ],
        correctIndex: 0,
        feedbackCorrectEn: 'Correct. Final drives provide final torque multiplication at the hull sides, protecting internal gearbox components from excessive torque loads.',
        feedbackCorrectAr: 'صحيح. يوفر النقل النهائي المضاعفة النهائية للعزم عند جانبي البدن، مما يحمي تروس العلبة الداخلية من الإجهاد المفرط.',
        feedbackWrongEn: 'Incorrect. Final drives are reduction gearboxes linking the planetary transmission directly to the drive sprockets.',
        feedbackWrongAr: 'غير صحيح. النقل النهائي وحدة تخفيض تروس تربط ناقل الحركة بعجلتي الدفع المسننتين.',
      },
      {
        id: 'q09-2',
        questionEn: 'How does the rear drive sprocket transfer motion to the T-90S track loop?',
        questionAr: 'كيف تنقل عجلة الدفع الخلفية الحركة إلى حلقة الجنزير في T-90S؟',
        optionsEn: [
          'Its outer teeth mechanically engage the articulated track links to pull the track belt',
          'Through pneumatic air pressure inside the road wheels',
          'Via magnetic induction with the side skirts',
        ],
        optionsAr: [
          'تتعشق أسنانها ميكانيكياً مع وصلات الجنزير المفصلية لسحب حزام الجنزير',
          'عبر ضغط الهواء داخل عجلات السير',
          'بالتحريض المغناطيسي مع التنانير الجانبية',
        ],
        correctIndex: 0,
        feedbackCorrectEn: 'Correct. Mechanical tooth-to-link engagement ensures positive, slip-free tractive force transfer.',
        feedbackCorrectAr: 'صحيح. التعشيق الميكانيكي للأسنان مع الوصلات يضمن نقل قوة الجر دون انزلاق.',
        feedbackWrongEn: 'Incorrect. A tank sprocket engages track link pockets positively with machined steel teeth.',
        feedbackWrongAr: 'غير صحيح. عجلة الدفع تنقل الحركة بالتعشيق الميكانيكي المباشر لأسنانها مع وصلات الجنزير.',
      },
    ],
  },

  // =========================================================================
  // LESSON 10 — COMPLETE ENGINE-TO-TRACK POWER FLOW (FULL SEQUENCE VISUALIZATION)
  // =========================================================================
  {
    id: 'acad-10',
    number: '10',
    titleEn: 'Complete Engine-to-Track Power Flow',
    titleAr: 'مسار القدرة الكامل من المحرك إلى الجنزير',
    subtitleEn: 'Interactive End-to-End Kinematic Chain & 3D Tank Integration',
    subtitleAr: 'سلسلة الحركة الكاملة التفاعلية والربط المباشر بالنموذج ثلاثي الأبعاد',
    visualMode: 'complete-power-flow',
    objectivesEn: [
      'Trace the unbroken kinematic chain: Engine → Transmission → Final Drives → Drive Sprockets → Tracks → Vehicle Movement.',
      'Explore how straight driving vs. left/right skid steering modulates left and right running gear torque.',
      'Jump directly from every stage in the sequence to its live 3D assembly in the T-90S Teardown Simulator.',
    ],
    objectivesAr: [
      'تتبع السلسلة الحركية المتصلة: المحرك ← ناقل الحركة ← النقل النهائي ← عجلات الدفع ← الجنازير ← حركة المركبة.',
      'استكشاف كيفية تعديل عزم الجانبين الأيمن والأيسر في السير المستقيم والانعطاف يميناً ويساراً.',
      'الانتقال المباشر من كل مرحلة في السلسلة إلى المجموعة المطابقة في النموذج ثلاثي الأبعاد.',
    ],
    explanations: [
      {
        headingEn: 'End-to-End Mechanical Power Chain',
        headingAr: 'سلسلة نقل القدرة الميكانيكية من البداية للنهاية',
        bodyEn:
          'Chemical energy in diesel fuel converts inside the V-92S2 (`engine`) into crankshaft torque. That torque feeds aft into the planetary gearbox (`transmission`), splits left and right through differential steering clutches and final drives, turns both rear toothed sprockets (`road-wheels`, `road-wheels-right`), pulls the articulated RMSh tracks (`track-assemblies`, `track-assemblies-right`), and propels the entire 46.5-tonne vehicle forward or turns it.',
        bodyAr:
          'تتحول الطاقة الكيميائية للوقود داخل المحرك V-92S2 (`engine`) إلى عزم دوران. ينتقل العزم خلفاً إلى ناقل الحركة الكوكبي (`transmission`)، وينقسم يميناً ويساراً عبر قوابض التوجيه والنقل النهائي لتدوير عجلتي الدفع (`road-wheels` و`road-wheels-right`)، اللتين تسحبان الجنزيرين (`track-assemblies` و`track-assemblies-right`) لدفع المركبة (~46.5 طن) وتوجيهها.',
        classification: 'documented',
      },
      {
        headingEn: 'Powerpack ↔ Running Gear Synergy',
        headingAr: 'التكامل بين مجموعة القدرة ومجموعة الحركة',
        bodyEn:
          'Select any node in the interactive sequence below—Engine, Transmission, Final Drives, Drive Sprockets, Tracks, or Running Gear—to inspect its role and jump straight to isolating or inspecting that exact 3D assembly inside the T-90S hull.',
        bodyAr:
          'اختر أي مرحلة في المخطط التفاعلي أدناه — المحرك، ناقل الحركة، النقل النهائي، عجلات الدفع، الجنازير، أو مجموعة الحركة — لعرض دورها والانتقال مباشرة لفحصها أو عزلها داخل النموذج ثلاثي الأبعاد.',
        classification: 'illustrative',
      },
    ],
    linkedAssemblies: [
      {
        assemblyId: 'engine',
        modeledIn3D: true,
        roleEn: 'Stage 1: V-92S2 primary mechanical power generation.',
        roleAr: 'المرحلة 1: توليد القدرة الميكانيكية الأساسية (V-92S2).',
      },
      {
        assemblyId: 'transmission',
        modeledIn3D: true,
        roleEn: 'Stages 2–3: 7F/1R planetary gearbox & outboard final drives.',
        roleAr: 'المرحلتان 2–3: ناقل الحركة الكوكبي (7 أمامية/1 خلفية) والنقل النهائي.',
      },
      {
        assemblyId: 'running-gear-left',
        modeledIn3D: true,
        roleEn: 'Stages 4–6 (Left): Left drive sprocket, wheels, suspension, and track.',
        roleAr: 'المراحل 4–6 (يسار): عجلة الدفع والعجلات والتعليق والجنزير الأيسر.',
      },
      {
        assemblyId: 'running-gear-right',
        modeledIn3D: true,
        roleEn: 'Stages 4–6 (Right): Right drive sprocket, wheels, suspension, and track.',
        roleAr: 'المراحل 4–6 (يمين): عجلة الدفع والعجلات والتعليق والجنزير الأيمن.',
      },
      {
        assemblyId: 'road-wheels',
        modeledIn3D: true,
        roleEn: 'Left sprocket & road wheels transmitting load and traction.',
        roleAr: 'عجلة الدفع وعجلات السير اليسرى.',
      },
      {
        assemblyId: 'road-wheels-right',
        modeledIn3D: true,
        roleEn: 'Right sprocket & road wheels transmitting load and traction.',
        roleAr: 'عجلة الدفع وعجلات السير اليمنى.',
      },
      {
        assemblyId: 'track-assemblies',
        modeledIn3D: true,
        roleEn: 'Left ground-engaging articulated track loop.',
        roleAr: 'حلقة الجنزير المفصلي الأيسر.',
      },
      {
        assemblyId: 'track-assemblies-right',
        modeledIn3D: true,
        roleEn: 'Right ground-engaging articulated track loop.',
        roleAr: 'حلقة الجنزير المفصلي الأيمن.',
      },
    ],
    terminology: [
      {
        termEn: 'Kinematic Driveline',
        termAr: 'السلسلة الحركية لنقل القدرة',
        definitionEn: 'Ordered mechanical path transferring torque from prime mover to ground contact.',
        definitionAr: 'المسار الميكانيكي المتسلسل لنقل العزم من المحرك إلى التماس الأرضي.',
      },
      {
        termEn: 'Tractive Effort',
        termAr: 'قوة الجر',
        definitionEn: 'Net propelling force exerted by the tracks against terrain.',
        definitionAr: 'القوة الدافعة الصافية التي تبذلها الجنازير على الأرض.',
      },
    ],
    quiz: [
      {
        id: 'q10-1',
        questionEn: 'Which sequence accurately describes mechanical power delivery from the V-92S2 to vehicle movement?',
        questionAr: 'أي تسلسل يصف بدقة مسار نقل القدرة الميكانيكية من المحرك V-92S2 إلى حركة الدبابة؟',
        optionsEn: [
          'Engine → Transmission → Final Drives → Drive Sprockets → Tracks → Vehicle Movement',
          'Engine → Tracks → Cooling Fan → Final Drives → Transmission',
          'Transmission → Engine → Idler Wheel → Radiator → Tracks',
        ],
        optionsAr: [
          'المحرك ← ناقل الحركة ← النقل النهائي ← عجلات الدفع ← الجنازير ← حركة المركبة',
          'المحرك ← الجنازير ← مروحة التبريد ← النقل النهائي ← ناقل الحركة',
          'ناقل الحركة ← المحرك ← عجلة التوجيه ← المشع ← الجنازير',
        ],
        correctIndex: 0,
        feedbackCorrectEn: 'Correct. Torque passes from the V-92S2 engine to the planetary transmission, through the final drives to the toothed drive sprockets, pulling the tracks to move the vehicle.',
        feedbackCorrectAr: 'صحيح. ينتقل العزم من المحرك إلى ناقل الحركة الكوكبي ثم النقل النهائي فعجلات الدفع التي تدير الجنازير لتحريك المركبة.',
        feedbackWrongEn: 'Incorrect. Review the drivetrain chain: Engine → Transmission → Final Drives → Drive Sprockets → Tracks → Vehicle Movement.',
        feedbackWrongAr: 'غير صحيح. راجع التسلسل الصحيح: المحرك ← ناقل الحركة ← النقل النهائي ← عجلات الدفع ← الجنازير ← حركة المركبة.',
      },
    ],
  },
];
