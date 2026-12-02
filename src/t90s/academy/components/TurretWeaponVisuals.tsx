import React, { useEffect, useState } from 'react';
import { Eye, Layers, Pause, Play, RotateCcw, Scissors, SkipForward } from 'lucide-react';
import type { TranslationDictionary } from '../../i18n';
import type { AcademyVisualMode, Language } from '../../types';

export interface Inspect3DOptions {
  isolate?: boolean;
  xrayHull?: boolean;
  explode?: number;
  cutaway?: boolean;
}

interface Props {
  visualMode: Extract<
    AcademyVisualMode,
    | 'turret-architecture'
    | 'main-gun-cutaway'
    | 'recoil-system'
    | 'autoloader-carousel'
    | 'ammunition-storage'
  >;
  lang: Language;
  t: TranslationDictionary;
  onInspect3D: (assemblyId: string, opts?: Inspect3DOptions) => void;
}

export const TurretWeaponVisuals: React.FC<Props> = ({
  visualMode,
  lang,
  t,
  onInspect3D,
}) => {
  const isRtl = lang === 'ar';
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [explodedView, setExplodedView] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [phase, setPhase] = useState(0);
  const [cassetteIndex, setCassetteIndex] = useState(0);

  useEffect(() => {
    setSelectedKey(null);
    setExplodedView(false);
    setPlaying(true);
    setPhase(0);
  }, [visualMode]);

  useEffect(() => {
    if (!playing) return;
    if (
      visualMode !== 'recoil-system' &&
      visualMode !== 'autoloader-carousel'
    ) {
      return;
    }
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      setPhase((p) => {
        const next = p + dt * (visualMode === 'recoil-system' ? 0.55 : 0.35);
        if (visualMode === 'autoloader-carousel' && next >= 1) {
          setCassetteIndex((c) => (c + 1) % 22);
        }
        return next % 1;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, visualMode]);

  // -------------------------------------------------------------------------
  // LESSON 01 — TURRET ARCHITECTURE (EXPLODABLE INTERACTIVE OVERVIEW)
  // -------------------------------------------------------------------------
  if (visualMode === 'turret-architecture') {
    const items = [
      {
        id: 'turret-shell',
        nameEn: 'Welded Turret Shell & Bustle',
        nameAr: 'الهيكل الملحوم للبرج والسلة الخلفية',
        tag: t.accuracyLabels.documented,
        descEn: 'Rolled-steel angular welded turret housing crew, gun trunnions, bustle rack, and snorkel.',
        descAr: 'برج مضلع من الفولاذ المدلفن الملحوم يضم الطاقم ومرتكزات المدفع وسلة التخزين.',
      },
      {
        id: 'turret-era',
        nameEn: 'Arrowhead Kontakt-5 ERA',
        nameAr: 'إسفين الحماية التفاعلية Kontakt-5',
        tag: t.accuracyLabels.illustrative,
        descEn: 'Angled frontal protection wedges mounted on turret cheeks; internal energetic design undocumented.',
        descAr: 'كتل حماية أمامية مائلة؛ التركيب التفاعلي الداخلي غير موثق.',
      },
      {
        id: 'main-gun',
        nameEn: '125 mm Smoothbore Cannon',
        nameAr: 'المدفع الرئيسي أملس السبطانة 125 ملم',
        tag: t.accuracyLabels['variant-dependent'],
        descEn: '2A46M baseline or 2A46M-5 on later batches, pivoting at the central forward mantlet.',
        descAr: 'طراز 2A46M القياسي أو 2A46M-5 في الدفعات المحدثة اللاحقة.',
      },
      {
        id: 'commander-cupola',
        nameEn: 'Commander Cupola & 12.7 mm Mount',
        nameAr: 'قبة القائد ومنصة 12.7 ملم',
        tag: t.accuracyLabels.documented,
        descEn: 'Rotating right-side roof cupola above the commander station with periscopes & roof mount.',
        descAr: 'قبة دوارة يمين السقف فوق محطة القائد مع مناظير محيطية ومنصة الرشاش.',
      },
      {
        id: 'observation-equipment',
        nameEn: 'Sighting & Electro-Optical Housings',
        nameAr: 'أغطية المناظير والمنظومة الكهروبصرية',
        tag: t.accuracyLabels['variant-dependent'],
        descEn: '1G46 & ESSA gunner housings; baseline T-90S carries TShU-1-7 pods (replaced by ERA on some batches).',
        descAr: 'حاضنات 1G46 و ESSA للرامي؛ تحمل النسخ القياسية TShU-1-7 وقد تُستبدل حسب العميل.',
      },
      {
        id: 'crew-bulkheads',
        nameEn: 'Turret Basket & Hull Ring Interface',
        nameAr: 'سلة البرج وحلقة الاتصال بالبدن',
        tag: t.accuracyLabels.approximate,
        descEn: 'Suspended basket rotating 360° over the hull bearing, separating gunner & commander from floor carousel.',
        descAr: 'سلة معلقة تدور 360° فوق محمل البدن وتعزل الطاقم عن الصينية السفلية.',
      },
    ];
    const active = items.find((i) => i.id === selectedKey) ?? items[0];
    const exp = explodedView ? 1 : 0;

    return (
      <div className="border border-[#D8D5CC] bg-[#FAF9F6]">
        <div className="p-2.5 border-b border-[#D8D5CC] bg-[#F4F3EF] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setExplodedView((v) => !v)}
              className={`flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold border transition-colors ${
                explodedView
                  ? 'border-[#FF4D1C] bg-[#FF4D1C] text-white'
                  : 'border-[#1A1B1E] bg-[#1A1B1E] text-white hover:bg-[#0284C7] hover:border-[#0284C7]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>
                {explodedView
                  ? isRtl ? 'تجميع البرج' : 'Assemble Turret View'
                  : isRtl ? 'تفكيك مكونات البرج' : 'Explode Turret Layers'}
              </span>
            </button>
          </div>
          <button
            type="button"
            onClick={() => onInspect3D('turret', { explode: 0.65 })}
            className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold border border-[#0284C7] text-[#0284C7] hover:bg-[#0284C7] hover:text-white transition-colors"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{t.academyExplode3D}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-3 cad-grid-bg border-b lg:border-b-0 lg:border-e border-[#D8D5CC]">
            <svg viewBox="0 0 540 270" className="w-full h-auto select-none">
              {/* Hull Ring Reference */}
              <rect x="64" y="214" width="320" height="30" fill="#ECEAE3" stroke="#7E8087" strokeWidth="1.5" strokeDasharray="4 3" />
              <text x="224" y="233" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#5C5E64">
                {isRtl ? 'محمل حلقة البرج على سقف البدن' : 'HULL TURRET-RING BEARING RACE (360°)'}
              </text>

              {/* Turret Basket */}
              <g
                transform={`translate(0, ${exp * 16})`}
                className="cursor-pointer"
                onClick={() => setSelectedKey('crew-bulkheads')}
              >
                <rect
                  x="130"
                  y="168"
                  width="180"
                  height="38"
                  fill={active.id === 'crew-bulkheads' ? '#1A1B1E' : '#FAF9F6'}
                  stroke={active.id === 'crew-bulkheads' ? '#FF4D1C' : '#1A1B1E'}
                  strokeWidth="1.8"
                />
                <text x="220" y="191" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={active.id === 'crew-bulkheads' ? '#FFFFFF' : '#1A1B1E'}>
                  {isRtl ? 'سلة البرج (الرامي يسار / القائد يمين)' : 'TURRET BASKET · CREW SEATS'}
                </text>
              </g>

              {/* Welded Turret Armor Shell */}
              <g
                transform={`translate(0, ${-exp * 12})`}
                className="cursor-pointer"
                onClick={() => setSelectedKey('turret-shell')}
              >
                <polygon
                  points="92,152 142,88 308,88 340,152"
                  fill={active.id === 'turret-shell' ? '#1A1B1E' : '#D8D5CC'}
                  stroke={active.id === 'turret-shell' ? '#FF4D1C' : '#1A1B1E'}
                  strokeWidth="2"
                />
                <rect x="74" y="100" width="38" height="36" fill="#ECEAE3" stroke="#1A1B1E" strokeWidth="1.4" />
                <text x="222" y="125" textAnchor="middle" fontSize="10" fontWeight="700" fill={active.id === 'turret-shell' ? '#FFFFFF' : '#1A1B1E'}>
                  {isRtl ? 'الهيكل الملحوم للبرج' : 'WELDED TURRET SHELL'}
                </text>
              </g>

              {/* Arrowhead ERA Wedges */}
              <g
                transform={`translate(${exp * 26}, ${-exp * 14})`}
                className="cursor-pointer"
                onClick={() => setSelectedKey('turret-era')}
              >
                <polygon
                  points="324,150 342,92 368,122 350,152"
                  fill={active.id === 'turret-era' ? '#FF4D1C' : '#FEF3C7'}
                  stroke="#1A1B1E"
                  strokeWidth="1.6"
                />
                <text x="352" y="84" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#B45309">
                  ERA
                </text>
              </g>

              {/* Commander Cupola */}
              <g
                transform={`translate(${-exp * 12}, ${-exp * 30})`}
                className="cursor-pointer"
                onClick={() => setSelectedKey('commander-cupola')}
              >
                <rect
                  x="164"
                  y="56"
                  width="56"
                  height="26"
                  fill={active.id === 'commander-cupola' ? '#1A1B1E' : '#FAF9F6'}
                  stroke={active.id === 'commander-cupola' ? '#FF4D1C' : '#1A1B1E'}
                  strokeWidth="1.6"
                />
                <text x="192" y="73" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={active.id === 'commander-cupola' ? '#FFFFFF' : '#1A1B1E'}>
                  {isRtl ? 'قبة القائد' : 'CUPOLA'}
                </text>
              </g>

              {/* Observation Sights */}
              <g
                transform={`translate(${exp * 14}, ${-exp * 28})`}
                className="cursor-pointer"
                onClick={() => setSelectedKey('observation-equipment')}
              >
                <rect
                  x="248"
                  y="60"
                  width="56"
                  height="24"
                  fill={active.id === 'observation-equipment' ? '#0284C7' : '#E0F2FE'}
                  stroke="#0284C7"
                  strokeWidth="1.6"
                />
                <text x="276" y="75" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={active.id === 'observation-equipment' ? '#FFFFFF' : '#0F172A'}>
                  {isRtl ? 'المناظير' : 'SIGHTS'}
                </text>
              </g>

              {/* 125 mm Barrel */}
              <g
                transform={`translate(${exp * 38}, ${-exp * 10})`}
                className="cursor-pointer"
                onClick={() => setSelectedKey('main-gun')}
              >
                <rect
                  x="338"
                  y="113"
                  width="176"
                  height="14"
                  fill={active.id === 'main-gun' ? '#FF4D1C' : '#9CA3AF'}
                  stroke="#1A1B1E"
                  strokeWidth="1.6"
                />
                <rect x="404" y="109" width="28" height="22" fill="#ECEAE3" stroke="#1A1B1E" strokeWidth="1.4" />
                <text x="455" y="102" textAnchor="middle" fontSize="9" fontWeight="700" fill="#1A1B1E">
                  125 mm 2A46M / -5
                </text>
              </g>
            </svg>
          </div>

          <div className="lg:col-span-5 p-3.5 flex flex-col justify-between gap-3">
            <div className="space-y-1.5 max-h-[210px] overflow-y-auto">
              {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedKey(item.id)}
                  className={`w-full text-start px-2.5 py-1.5 border text-[11.5px] flex items-center justify-between gap-2 ${
                    active.id === item.id
                      ? 'border-[#FF4D1C] bg-[#1A1B1E] text-white'
                      : 'border-[#D8D5CC] bg-[#F4F3EF] text-[#1A1B1E] hover:border-[#1A1B1E]'
                  }`}
                >
                  <span className="font-semibold truncate">{isRtl ? item.nameAr : item.nameEn}</span>
                  <span className="font-mono-tech text-[9.5px] opacity-80 shrink-0" dir="ltr">
                    {item.tag}
                  </span>
                </button>
              ))}
            </div>

            <div className="p-2.5 border border-[#D8D5CC] bg-[#F4F3EF] space-y-2">
              <p className="text-[11.5px] text-[#1A1B1E]">
                {isRtl ? active.descAr : active.descEn}
              </p>
              <button
                type="button"
                onClick={() => onInspect3D(active.id, { isolate: true })}
                className="px-2.5 py-1 text-[11px] font-semibold border border-[#0284C7] text-[#0284C7] hover:bg-[#0284C7] hover:text-white"
                dir="ltr"
              >
                {t.academyInspectIn3D}: {active.id}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // LESSON 02 — MAIN GUN ARCHITECTURE (SIMPLIFIED CUTAWAY)
  // -------------------------------------------------------------------------
  if (visualMode === 'main-gun-cutaway') {
    const regions = [
      {
        key: 'breech',
        asmId: 'gun-breech',
        titleEn: 'Breech Ring & Wedge Block',
        titleAr: 'حلقة المؤخرة وكتلة الإغلاق',
        descEn: 'Semi-automatic horizontal sliding wedge breech sealing the chamber rear inside the turret.',
        descAr: 'مؤخرة إسفينية أفقية نصف آلية تغلق نهاية السبطانة داخل البرج.',
      },
      {
        key: 'recoil',
        asmId: 'gun-breech',
        titleEn: 'Cradle & Recoil Cylinders',
        titleAr: 'المهد وأسطوانات الارتداد',
        descEn: 'Twin hydraulic recoil buffers & recuperator mounted beside the trunnion cradle.',
        descAr: 'أسطوانات الارتداد الهيدروليكية والمرجع المثبتة بمحاذاة مهد المدفع.',
      },
      {
        key: 'trunnion',
        asmId: 'turret-shell',
        titleEn: 'Trunnion & Armored Mantlet',
        titleAr: 'محاور المرتكز والدرع الواقي',
        descEn: 'Horizontal pivot bearings transferring barrel weight and damped recoil into turret walls.',
        descAr: 'محامل محورية تنقل وزن المدفع وقوى الارتداد المخمدة إلى هيكل البرج.',
      },
      {
        key: 'evacuator',
        asmId: 'main-gun',
        titleEn: 'Thermal Shroud & Bore Evacuator',
        titleAr: 'الغلاف الحراري ومفرغ الغازات',
        descEn: '4-section thermal sleeve prevents uneven bending; mid-barrel bore evacuator sweeps residual fumes forward.',
        descAr: 'غلاف عازل من 4 مقاطع يمنع التقوس الحراري، ومفرغ الغازات يطرد الأبخرة للأمام.',
      },
      {
        key: 'muzzle',
        asmId: 'main-gun',
        titleEn: 'Muzzle Reference Mast',
        titleAr: 'مرجع الفوهة البصري',
        descEn: 'Small mirror bracket at the muzzle tip used to verify barrel straightness relative to sight optics.',
        descAr: 'حامل مرآة صغير عند الفوهة للتحقق من استقامة السبطانة مقارنة بالمنظار.',
      },
    ];
    const active = regions.find((r) => r.key === selectedKey) ?? regions[0];

    return (
      <div className="border border-[#D8D5CC] bg-[#FAF9F6]">
        <div className="p-2.5 border-b border-[#D8D5CC] bg-[#F4F3EF] flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-tech text-[11px] font-semibold text-[#B45309]">
            {t.accuracyLabels['variant-dependent']}: 2A46M (Baseline) / 2A46M-5 (Upgraded Export Batches)
          </span>
          <button
            type="button"
            onClick={() => onInspect3D(active.asmId, { cutaway: true, xrayHull: true })}
            className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold border border-[#1A1B1E] bg-[#1A1B1E] text-white hover:bg-[#FF4D1C] hover:border-[#FF4D1C]"
          >
            <Scissors className="w-3.5 h-3.5" />
            <span>{t.academyCutaway3D}</span>
          </button>
        </div>

        <div className="p-3 cad-grid-bg border-b border-[#D8D5CC]">
          <svg viewBox="0 0 580 185" className="w-full h-auto select-none">
            {/* Turret Wall Cutaway Reference */}
            <rect x="195" y="24" width="18" height="136" fill="#D8D5CC" stroke="#1A1B1E" strokeWidth="1.6" />
            <text x="190" y="18" textAnchor="end" fontSize="9" fontWeight="700" fill="#5C5E64">
              {isRtl ? 'داخل البرج ←' : 'INSIDE TURRET'}
            </text>
            <text x="220" y="18" textAnchor="start" fontSize="9" fontWeight="700" fill="#5C5E64">
              {isRtl ? '→ السبطانة الخارجية' : 'EXTERNAL BARREL →'}
            </text>

            {/* Breech Ring & Wedge */}
            <g className="cursor-pointer" onClick={() => setSelectedKey('breech')}>
              <rect
                x="44"
                y="62"
                width="68"
                height="56"
                fill={active.key === 'breech' ? '#FF4D1C' : '#374151'}
                stroke="#1A1B1E"
                strokeWidth="1.8"
              />
              <text x="78" y="94" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFFFFF">
                {isRtl ? 'المؤخرة' : 'BREECH'}
              </text>
            </g>

            {/* Cradle & Recoil Cylinders */}
            <g className="cursor-pointer" onClick={() => setSelectedKey('recoil')}>
              <rect
                x="112"
                y="50"
                width="83"
                height="20"
                fill={active.key === 'recoil' ? '#0284C7' : '#9CA3AF'}
                stroke="#1A1B1E"
                strokeWidth="1.5"
              />
              <rect
                x="112"
                y="110"
                width="83"
                height="20"
                fill={active.key === 'recoil' ? '#0284C7' : '#9CA3AF'}
                stroke="#1A1B1E"
                strokeWidth="1.5"
              />
              <text x="153" y="42" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0284C7">
                {isRtl ? 'أسطوانات الارتداد' : 'RECOIL CRADLE'}
              </text>
            </g>

            {/* Trunnion Pivot */}
            <g className="cursor-pointer" onClick={() => setSelectedKey('trunnion')}>
              <circle
                cx="204"
                cy="90"
                r="17"
                fill={active.key === 'trunnion' ? '#FF4D1C' : '#FAF9F6'}
                stroke="#1A1B1E"
                strokeWidth="2"
              />
              <circle cx="204" cy="90" r="5" fill="#1A1B1E" />
              <text x="204" y="172" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#1A1B1E">
                {isRtl ? 'المرتكز والدرع' : 'TRUNNION / MANTLET'}
              </text>
            </g>

            {/* Smoothbore Tube + Cutaway Wall + Thermal Sleeve + Evacuator */}
            <g className="cursor-pointer" onClick={() => setSelectedKey('evacuator')}>
              <rect
                x="112"
                y="78"
                width="412"
                height="24"
                fill={active.key === 'evacuator' ? '#1A1B1E' : '#ECEAE3'}
                stroke="#1A1B1E"
                strokeWidth="1.8"
              />
              {/* Bore Interior Line */}
              <line x1="112" y1="90" x2="524" y2="90" stroke="#0284C7" strokeWidth="4" strokeDasharray="8 4" />
              {/* Bore Evacuator Collar */}
              <rect
                x="336"
                y="70"
                width="54"
                height="40"
                fill={active.key === 'evacuator' ? '#FF4D1C' : '#D8D5CC'}
                stroke="#1A1B1E"
                strokeWidth="1.8"
              />
              <text x="363" y="59" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#1A1B1E">
                {isRtl ? 'مفرغ الغازات والغلاف الحراري' : 'THERMAL SLEEVE + BORE EVACUATOR'}
              </text>
            </g>

            {/* Muzzle Reference Mast */}
            <g className="cursor-pointer" onClick={() => setSelectedKey('muzzle')}>
              <rect
                x="512"
                y="62"
                width="10"
                height="16"
                fill={active.key === 'muzzle' ? '#FF4D1C' : '#0284C7'}
                stroke="#1A1B1E"
                strokeWidth="1.4"
              />
              <text x="516" y="54" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0284C7">
                {isRtl ? 'مرجع الفوهة' : 'MUZZLE REF'}
              </text>
            </g>
          </svg>
        </div>

        <div className="p-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {regions.map((r) => (
              <button
                key={r.key}
                type="button"
                onClick={() => setSelectedKey(r.key)}
                className={`px-2.5 py-1 text-[11px] font-medium border ${
                  active.key === r.key
                    ? 'border-[#1A1B1E] bg-[#1A1B1E] text-white'
                    : 'border-[#D8D5CC] bg-[#F4F3EF] text-[#1A1B1E]'
                }`}
              >
                {isRtl ? r.titleAr : r.titleEn}
              </button>
            ))}
          </div>
          <p className="w-full text-[12px] text-[#5C5E64]">
            {isRtl ? active.descAr : active.descEn}
          </p>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // LESSON 03 — RECOIL SYSTEM (CONCEPTUAL ANIMATION)
  // -------------------------------------------------------------------------
  if (visualMode === 'recoil-system') {
    // 0..0.18 rest, 0.18..0.46 rearward impulse, 0.46..0.90 smooth recuperator return, 0.90..1.0 rest
    let travelNorm = 0;
    let stageNameEn = 'Phase 1 · Battery Rest Position';
    let stageNameAr = 'المرحلة 1 · وضع السكون الأصلي';
    if (phase >= 0.18 && phase < 0.46) {
      const p = (phase - 0.18) / 0.28;
      travelNorm = Math.sin((p * Math.PI) / 2);
      stageNameEn = 'Phase 2 · Rearward Recoil & Hydraulic Throttling';
      stageNameAr = 'المرحلة 2 · حركة الارتداد الخلفية والتخميد الهيدروليكي';
    } else if (phase >= 0.46 && phase < 0.9) {
      const p = (phase - 0.46) / 0.44;
      travelNorm = Math.cos((p * Math.PI) / 2);
      stageNameEn = 'Phase 3 · Recuperator Counter-Recoil Return';
      stageNameAr = 'المرحلة 3 · عودة المرجع التدريجية لموضع الأصل';
    }

    const slidePx = -travelNorm * 58;

    return (
      <div className="border border-[#D8D5CC] bg-[#FAF9F6]">
        <div className="p-2.5 border-b border-[#D8D5CC] bg-[#F4F3EF] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold border border-[#1A1B1E] bg-[#1A1B1E] text-white"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{playing ? t.academyPause : t.academyPlay}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPhase(0.28);
                setPlaying(true);
              }}
              className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium border border-[#D8D5CC] bg-[#FAF9F6]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.academyRestart}</span>
            </button>
          </div>
          <span className="font-mono-tech text-[11px] text-[#FF4D1C] font-semibold">
            {isRtl ? stageNameAr : stageNameEn}
          </span>
        </div>

        <div className="p-3 cad-grid-bg">
          <svg viewBox="0 0 560 190" className="w-full h-auto select-none">
            {/* Fixed Turret Trunnion Cradle Frame */}
            <rect x="180" y="34" width="140" height="122" fill="#ECEAE3" stroke="#1A1B1E" strokeWidth="1.8" />
            <text x="250" y="24" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1A1B1E">
              {isRtl ? 'المهد الثابت المرتكز بالبرج' : 'FIXED TURRET CRADLE MOUNT'}
            </text>

            {/* Recoil Guard Envelope */}
            <rect x="34" y="54" width="76" height="82" fill="none" stroke="#B8B4A8" strokeWidth="1.5" strokeDasharray="4 3" />
            <text x="72" y="150" textAnchor="middle" fontSize="8.5" fill="#5C5E64">
              {isRtl ? 'نطاق شوط الارتداد' : 'RECOIL ENVELOPE'}
            </text>

            {/* Recoiling Mass Group */}
            <g transform={`translate(${slidePx}, 0)`}>
              {/* Upper Hydraulic Recoil Brake Cylinder */}
              <rect x="148" y="48" width="110" height="16" fill="#0284C7" fillOpacity="0.25" stroke="#0284C7" strokeWidth="1.6" />
              <text x="203" y="59" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0F172A">
                {isRtl ? 'مخمد الارتداد' : 'RECOIL BRAKE'}
              </text>

              {/* Barrel & Breech */}
              <rect x="104" y="70" width="66" height="50" fill="#1A1B1E" />
              <rect x="170" y="82" width="330" height="24" fill="#9CA3AF" stroke="#1A1B1E" strokeWidth="1.8" />
              <text x="137" y="99" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FFFFFF">
                {isRtl ? 'المؤخرة' : 'BREECH'}
              </text>

              {/* Lower Recuperator Cylinder */}
              <rect x="148" y="126" width="110" height="16" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.6" />
              <text x="203" y="137" textAnchor="middle" fontSize="8" fontWeight="700" fill="#92400E">
                {isRtl ? 'المرجع الهوائي' : 'RECUPERATOR'}
              </text>
            </g>
          </svg>
        </div>

        <div className="p-3 border-t border-[#D8D5CC] bg-[#F4F3EF] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#5C5E64]">
          <span>
            {isRtl
              ? 'تمثيل مفاهيمي توضيحي — مسافة الشوط الفعلية وضغط المخمد غير موثقين ولا تُعرض حسابات إطلاق.'
              : 'Conceptual illustrative cycle only — exact recoil millimeter travel and hydraulic bar pressures are not documented; no firing calculations are modeled.'}
          </span>
          <button
            type="button"
            onClick={() => onInspect3D('gun-breech', { isolate: true })}
            className="px-2.5 py-1 font-mono-tech text-[11px] border border-[#0284C7] text-[#0284C7] hover:bg-[#0284C7] hover:text-white"
            dir="ltr"
          >
            {t.academyInspectIn3D}: gun-breech
          </button>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // LESSON 04 — AUTOLOADER ARCHITECTURE (CONCEPTUAL CAROUSEL & HOIST)
  // -------------------------------------------------------------------------
  if (visualMode === 'autoloader-carousel') {
    const rotDeg = -(cassetteIndex * (360 / 22));
    const hoistLift = Math.sin(phase * Math.PI); // 0 -> up -> 0 conceptual cycle

    return (
      <div className="border border-[#D8D5CC] bg-[#FAF9F6]">
        <div className="p-2.5 border-b border-[#D8D5CC] bg-[#F4F3EF] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold border border-[#1A1B1E] bg-[#1A1B1E] text-white"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{playing ? t.academyPause : t.academyPlay}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setCassetteIndex((c) => (c + 1) % 22);
                setPhase(0.5);
              }}
              className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium border border-[#D8D5CC] bg-[#FAF9F6]"
            >
              <SkipForward className="w-3.5 h-3.5 text-[#FF4D1C]" />
              <span>{isRtl ? 'تدوير الحاوية التالية' : 'Index Cassette'}</span>
            </button>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono-tech text-[11px] text-[#5C5E64]" dir="ltr">
              SLOT {String(cassetteIndex + 1).padStart(2, '0')} / 22
            </span>
            <button
              type="button"
              onClick={() => onInspect3D('autoloader', { isolate: true, explode: 0.45 })}
              className="px-2.5 py-1 text-[11px] font-semibold border border-[#0284C7] text-[#0284C7] hover:bg-[#0284C7] hover:text-white"
            >
              {isRtl ? 'عرض الصينية ثلاثية الأبعاد' : 'Open 3D Carousel'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Top-Down 22-Slot Carousel */}
          <div className="lg:col-span-6 p-3 cad-grid-bg border-b lg:border-b-0 lg:border-e border-[#D8D5CC] flex flex-col items-center">
            <svg viewBox="0 0 240 230" className="w-full max-w-[235px] h-auto select-none">
              <circle cx="120" cy="115" r="88" fill="#ECEAE3" stroke="#1A1B1E" strokeWidth="2" />
              <g transform={`rotate(${rotDeg}, 120, 115)`}>
                {Array.from({ length: 22 }).map((_, idx) => {
                  const deg = idx * (360 / 22) - 90;
                  const rad = (deg * Math.PI) / 180;
                  const x1 = 120 + 36 * Math.cos(rad);
                  const y1 = 115 + 36 * Math.sin(rad);
                  const x2 = 120 + 82 * Math.cos(rad);
                  const y2 = 115 + 82 * Math.sin(rad);
                  const isSel = idx === cassetteIndex;
                  return (
                    <line
                      key={idx}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke={isSel ? '#FF4D1C' : '#5C5E64'}
                      strokeWidth={isSel ? '4.5' : '2.2'}
                    />
                  );
                })}
              </g>
              <circle cx="120" cy="115" r="28" fill="#FAF9F6" stroke="#1A1B1E" strokeWidth="1.6" />
              <text x="120" y="118" textAnchor="middle" fontSize="9" fontWeight="700" fill="#1A1B1E">
                AZ-184 (22)
              </text>
              {/* Rear Hoist Gate Indicator */}
              <rect x="108" y="12" width="24" height="16" fill="#0284C7" />
              <text x="120" y="220" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0284C7">
                {isRtl ? 'أعلى: بوابة الرافعة الخلفية' : 'TOP: REAR HOIST ALIGNMENT'}
              </text>
            </svg>
          </div>

          {/* Side Abstract Elevation Principle */}
          <div className="lg:col-span-6 p-3 cad-grid-bg flex flex-col justify-between gap-2">
            <svg viewBox="0 0 280 185" className="w-full h-auto select-none">
              <rect x="26" y="142" width="228" height="24" fill="#ECEAE3" stroke="#1A1B1E" strokeWidth="1.5" />
              <text x="140" y="158" textAnchor="middle" fontSize="9" fontWeight="700" fill="#1A1B1E">
                {isRtl ? 'صينية أرضية البدن' : 'HULL FLOOR CAROUSEL'}
              </text>
              {/* Hoist Rail */}
              <rect x="44" y="42" width="16" height="100" fill="#D8D5CC" stroke="#1A1B1E" strokeWidth="1.4" />
              {/* Breech Plane */}
              <rect x="88" y="54" width="150" height="32" fill="#1A1B1E" />
              <text x="163" y="74" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FFFFFF">
                {isRtl ? 'محور مؤخرة المدفع' : 'TURRET BREECH PLANE'}
              </text>
              {/* Abstract Lifting Cassette */}
              <rect
                x="42"
                y={122 - hoistLift * 62}
                width="38"
                height="16"
                fill="#FF4D1C"
                stroke="#1A1B1E"
                strokeWidth="1.4"
              />
              <text x="155" y="116" textAnchor="middle" fontSize="8.5" fill="#5C5E64">
                {isRtl
                  ? 'مبدأ رفع مفاهيمي مجرد (دون خطوات تشغيل)'
                  : 'Abstract elevation concept (no operational sequence)'}
              </text>
            </svg>
            <div className="p-2 border border-[#D8D5CC] bg-[#F4F3EF] text-[11px] text-[#5C5E64]">
              {t.academySafetyBoundaryNote}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // LESSON 05 — AMMUNITION COMPARTMENT ARCHITECTURE
  // -------------------------------------------------------------------------
  const zones = [
    {
      key: 'carousel',
      asmId: 'autoloader-carousel',
      titleEn: 'Ready-Use Floor Carousel (22 Rounds)',
      titleAr: 'صينية أرضية البدن الجاهزة (22 طلقة)',
      descEn: '22 two-piece rounds sit flat in radially oriented cassettes at the lowest centerline zone behind front hull armor.',
      descAr: 'تستقر 22 طلقة مجزأة أفقياً في حاويات شعاعية بأدنى مستوى في البدن خلف درع المقدمة.',
    },
    {
      key: 'aux',
      asmId: 'hull',
      titleEn: 'Auxiliary Hull Compartment Racks (~20–21 Rounds)',
      titleAr: 'حوامل الذخيرة الإضافية في البدن (~20–21 طلقة)',
      descEn: 'Secondary stationary stowage recesses inside the hull fighting bay bringing total capacity to approx. 42–43 rounds (variant dependent).',
      descAr: 'حوامل ثابتة ثانوية داخل حيز البدن ترفع السعة الكلية إلى نحو 42–43 طلقة حسب النسخة.',
    },
    {
      key: 'basket',
      asmId: 'crew-bulkheads',
      titleEn: 'Turret Basket Separation Ceiling',
      titleAr: 'فاصل أرضية سلة البرج',
      descEn: 'Separates gunner/commander workspace above from rotating floor cassettes below.',
      descAr: 'يعزل حيز عمل الرامي والقائد في الأعلى عن دوران حاويات الذخيرة بالأسفل.',
    },
  ];
  const activeZone = zones.find((z) => z.key === selectedKey) ?? zones[0];

  return (
    <div className="border border-[#D8D5CC] bg-[#FAF9F6]">
      <div className="p-2.5 border-b border-[#D8D5CC] bg-[#F4F3EF] flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-tech text-[11px] text-[#5C5E64]" dir="ltr">
          CAROUSEL: 22 · TOTAL STOWAGE: ~42–43 (VARIANT-DEPENDENT)
        </span>
        <button
          type="button"
          onClick={() => onInspect3D('autoloader-carousel', { xrayHull: true })}
          className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold border border-[#1A1B1E] bg-[#1A1B1E] text-white hover:bg-[#FF4D1C] hover:border-[#FF4D1C]"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>{t.academyXrayHullIn3D}</span>
        </button>
      </div>

      <div className="p-3 cad-grid-bg border-b border-[#D8D5CC]">
        <svg viewBox="0 0 540 200" className="w-full h-auto select-none">
          <rect x="28" y="24" width="484" height="152" fill="#F4F3EF" stroke="#1A1B1E" strokeWidth="1.6" />
          <g className="cursor-pointer" onClick={() => setSelectedKey('basket')}>
            <rect
              x="120"
              y="38"
              width="250"
              height="38"
              fill={activeZone.key === 'basket' ? '#1A1B1E' : '#FAF9F6'}
              stroke={activeZone.key === 'basket' ? '#FF4D1C' : '#1A1B1E'}
              strokeWidth="1.6"
            />
            <text x="245" y="61" textAnchor="middle" fontSize="10" fontWeight="700" fill={activeZone.key === 'basket' ? '#FFFFFF' : '#1A1B1E'}>
              {isRtl ? 'سلة البرج والطاقم (أعلى)' : 'TURRET BASKET & CREW ZONE (UPPER)'}
            </text>
          </g>

          <g className="cursor-pointer" onClick={() => setSelectedKey('carousel')}>
            <rect
              x="120"
              y="98"
              width="250"
              height="60"
              fill={activeZone.key === 'carousel' ? '#FF4D1C' : '#FEF3C7'}
              stroke="#1A1B1E"
              strokeWidth="1.8"
            />
            <text x="245" y="124" textAnchor="middle" fontSize="10" fontWeight="700" fill={activeZone.key === 'carousel' ? '#FFFFFF' : '#1A1B1E'}>
              {isRtl ? 'صينية الذخيرة الدوارة (22 حاوية)' : 'FLOOR CAROUSEL MAGAZINE (22 ROUNDS)'}
            </text>
            <text x="245" y="142" textAnchor="middle" fontSize="8.5" fill={activeZone.key === 'carousel' ? '#FFFFFF' : '#92400E'}>
              {isRtl ? 'تخزين أفقي ثنائي القطع أسفل حلقة البرج' : 'Two-Piece Horizontal Stowed Cassettes'}
            </text>
          </g>

          <g className="cursor-pointer" onClick={() => setSelectedKey('aux')}>
            <rect
              x="390"
              y="62"
              width="102"
              height="96"
              fill={activeZone.key === 'aux' ? '#0284C7' : '#E0F2FE'}
              stroke="#0284C7"
              strokeWidth="1.8"
            />
            <text x="441" y="106" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={activeZone.key === 'aux' ? '#FFFFFF' : '#0F172A'}>
              {isRtl ? 'حوامل إضافية' : 'AUXILIARY'}
            </text>
            <text x="441" y="122" textAnchor="middle" fontSize="8.5" fill={activeZone.key === 'aux' ? '#FFFFFF' : '#0284C7'}>
              ~20–21
            </text>
          </g>
        </svg>
      </div>

      <div className="p-3.5 flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="text-[12px] font-semibold text-[#1A1B1E]">
            {isRtl ? activeZone.titleAr : activeZone.titleEn}
          </div>
          <p className="text-[12px] text-[#5C5E64]">
            {isRtl ? activeZone.descAr : activeZone.descEn}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onInspect3D(activeZone.asmId, { isolate: true })}
          className="px-2.5 py-1.5 text-[11px] font-semibold border border-[#0284C7] text-[#0284C7] hover:bg-[#0284C7] hover:text-white shrink-0"
          dir="ltr"
        >
          {t.academyInspectIn3D}: {activeZone.asmId}
        </button>
      </div>
    </div>
  );
};
