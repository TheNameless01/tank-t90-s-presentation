import React, { useEffect, useState } from 'react';
import { Eye, Layers, Pause, Play, Scissors, ShieldCheck } from 'lucide-react';
import type { TranslationDictionary } from '../../i18n';
import type { AcademyVisualMode, Language } from '../../types';
import type { Inspect3DOptions } from './TurretWeaponVisuals';

interface Props {
  visualMode: Extract<
    AcademyVisualMode,
    | 'turret-drive-stab'
    | 'fire-control-arch'
    | 'observation-sights'
    | 'turret-integration'
    | 'turret-complete-overview'
  >;
  lang: Language;
  t: TranslationDictionary;
  onInspect3D: (assemblyId: string, opts?: Inspect3DOptions) => void;
}

export const TurretOverviewVisuals: React.FC<Props> = ({
  visualMode,
  lang,
  t,
  onInspect3D,
}) => {
  const isRtl = lang === 'ar';
  const [playing, setPlaying] = useState(true);
  const [phase, setPhase] = useState(0);
  const [stabEnabled, setStabEnabled] = useState(true);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [thermalMode, setThermalMode] = useState<'day' | 'thermal'>('thermal');
  const [localExplode, setLocalExplode] = useState(false);
  const [localXray, setLocalXray] = useState(false);

  useEffect(() => {
    setSelectedKey(null);
    setPlaying(true);
    setPhase(0);
    setLocalExplode(false);
    setLocalXray(false);
  }, [visualMode]);

  useEffect(() => {
    if (!playing) return;
    if (
      visualMode !== 'turret-drive-stab' &&
      visualMode !== 'turret-integration'
    ) {
      return;
    }
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      setPhase((p) => (p + dt * 0.45) % 1);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, visualMode]);

  // -------------------------------------------------------------------------
  // LESSON 06 — TURRET DRIVE AND STABILIZATION (TRAVERSE + ELEVATION + STAB)
  // -------------------------------------------------------------------------
  if (visualMode === 'turret-drive-stab') {
    const turretYaw = Math.sin(phase * Math.PI * 2) * 34;
    const hullPitch = Math.sin(phase * Math.PI * 4) * 5.5;
    const gunRelativeAngle = stabEnabled ? -hullPitch : Math.sin(phase * Math.PI * 2) * 3;
    const worldGunTilt = hullPitch + gunRelativeAngle;

    return (
      <div className="border border-[#D8D5CC] bg-[#FAF9F6]">
        <div className="p-2.5 border-b border-[#D8D5CC] bg-[#F4F3EF] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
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
              onClick={() => setStabEnabled((s) => !s)}
              className={`px-2.5 py-1 text-[11px] font-semibold border transition-colors ${
                stabEnabled
                  ? 'border-[#0284C7] bg-[#0284C7] text-white'
                  : 'border-[#B91C1C] bg-[#FEF2F2] text-[#7F1D1D]'
              }`}
            >
              {stabEnabled
                ? isRtl ? 'الاستقرار ثنائي المحور: مفعّل' : 'Two-Plane Stabilization: ON'
                : isRtl ? 'الاستقرار ثنائي المحور: متوقف' : 'Two-Plane Stabilization: OFF'}
            </button>
          </div>

          <button
            type="button"
            onClick={() => onInspect3D('turret', { isolate: true })}
            className="px-2.5 py-1 text-[11px] font-mono-tech border border-[#0284C7] text-[#0284C7] hover:bg-[#0284C7] hover:text-white"
            dir="ltr"
          >
            {t.academyInspectIn3D}: turret
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Top-Down Azimuth Traverse */}
          <div className="lg:col-span-5 p-3 cad-grid-bg border-b lg:border-b-0 lg:border-e border-[#D8D5CC] flex flex-col items-center">
            <svg viewBox="0 0 240 210" className="w-full max-w-[230px] h-auto select-none">
              <rect x="65" y="42" width="110" height="145" fill="#ECEAE3" stroke="#1A1B1E" strokeWidth="1.6" />
              <circle cx="120" cy="112" r="46" fill="none" stroke="#0284C7" strokeWidth="1.4" strokeDasharray="4 3" />
              <g transform={`rotate(${turretYaw}, 120, 112)`}>
                <polygon points="94,132 102,78 138,78 146,132" fill="#1A1B1E" />
                <rect x="116" y="18" width="8" height="64" fill="#FF4D1C" />
              </g>
              <text x="120" y="200" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1A1B1E">
                {isRtl ? 'الدوران الأفقي للبرج (360°)' : 'AZIMUTH TRAVERSE (ELECTRIC DRIVE)'}
              </text>
            </svg>
          </div>

          {/* Right: Side Hull Pitch vs Stabilized Gun Elevation */}
          <div className="lg:col-span-7 p-3 cad-grid-bg flex flex-col justify-between">
            <svg viewBox="0 0 360 190" className="w-full h-auto select-none">
              <line x1="20" y1="154" x2="340" y2="154" stroke="#B8B4A8" strokeWidth="2" />
              {/* Reference Horizon Line */}
              <line x1="40" y1="68" x2="340" y2="68" stroke="#0284C7" strokeWidth="1" strokeDasharray="4 4" />
              <text x="336" y="60" textAnchor="end" fontSize="8.5" fill="#0284C7">
                {isRtl ? 'المرجع الجيروسكوبي المستقر' : 'INERTIAL HORIZON REFERENCE'}
              </text>

              {/* Pitching Hull & Turret */}
              <g transform={`rotate(${hullPitch}, 150, 128)`}>
                <rect x="54" y="106" width="192" height="34" fill="#D8D5CC" stroke="#1A1B1E" strokeWidth="1.8" />
                <polygon points="96,106 116,66 196,66 212,106" fill="#ECEAE3" stroke="#1A1B1E" strokeWidth="1.8" />
              </g>

              {/* Gun Tube Demonstrating Stabilization Counter-Compensation */}
              <g transform={`rotate(${worldGunTilt}, 192, 82)`}>
                <rect x="192" y="76" width="136" height="11" fill={stabEnabled ? '#0284C7' : '#FF4D1C'} stroke="#1A1B1E" strokeWidth="1.5" />
              </g>
            </svg>
            <div className="p-2 border border-[#D8D5CC] bg-[#F4F3EF] text-[11px] text-[#5C5E64]">
              {stabEnabled
                ? isRtl
                  ? 'الاستقرار مفعّل: تقيس الحساسات ميلان البدن وتعوض السبطانة فوراً للحفاظ على ثباتها.'
                  : 'Stabilization ON: gyro sensors measure hull pitch and command opposite elevation compensation.'
                : isRtl
                ? 'الاستقرار متوقف: تتأرجح السبطانة مباشرة مع كل مطب أو ميلان في البدن.'
                : 'Stabilization OFF: barrel pitches directly with every hull oscillation.'}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // LESSON 07 — FIRE-CONTROL SYSTEM ARCHITECTURE (BLOCK DIAGRAM)
  // -------------------------------------------------------------------------
  if (visualMode === 'fire-control-arch') {
    const blocks = [
      {
        key: 'sights',
        asmId: 'observation-equipment',
        titleEn: 'Optical & Thermal Sights (1G46 / ESSA / TKN-4S)',
        titleAr: 'المناظير البصرية والحرارية (1G46 / ESSA / TKN-4S)',
        badge: t.accuracyLabels['variant-dependent'],
        descEn: 'Collects day/thermal visual feeds and range data; thermal imager hardware varies by export batch.',
        descAr: 'تجمع القنوات النهارية والحرارية؛ وتختلف الكاميرا الحرارية حسب دفعة التصدير.',
      },
      {
        key: 'sensors',
        asmId: 'turret',
        titleEn: 'Environmental & Inertial Sensors (DVE-BS Mast + Gyros)',
        titleAr: 'الحساسات البيئية والجيروسكوبية (سارية الرياح والجيرو)',
        badge: t.accuracyLabels.documented,
        descEn: 'Supplies crosswind, cant, and hull motion rate signals to the central processing unit.',
        descAr: 'تزود وحدة المعالجة بإشارات الرياح والميلان ومعدل حركة البدن.',
      },
      {
        key: 'computer',
        asmId: 'gunner-station',
        titleEn: 'Electronic Processor (1V528-1 / Batch Upgrades)',
        titleAr: 'المعالج الإلكتروني (1V528-1 / ترقيات الدفعات)',
        badge: t.accuracyLabels['variant-dependent'],
        descEn: 'Integrates sensor feeds with stabilizer commands conceptually; internal circuit & software specs not documented.',
        descAr: 'يدمج الحساسات مع أوامر الاستقرار؛ المواصفات البرمجية والدوائر الداخلية غير موثقة.',
      },
      {
        key: 'crew',
        asmId: 'commander-station',
        titleEn: 'Crew Consoles (Gunner & Commander Interfaces)',
        titleAr: 'واجهات الطاقم (لوحتا الرامي والقائد)',
        badge: t.accuracyLabels.approximate,
        descEn: 'Allows mode selection, sight display supervision, and system monitoring inside the turret basket.',
        descAr: 'تتيح اختيار أوضاع التشغيل ومراقبة الأنظمة داخل سلة البرج.',
      },
      {
        key: 'drives',
        asmId: 'gun-breech',
        titleEn: 'Two-Plane Stabilizer & Gun/Turret Drives',
        titleAr: 'منظومة الاستقرار ثنائية المحور والمشغلات',
        badge: t.accuracyLabels.documented,
        descEn: 'Actuates turret azimuth motor and cradle elevation piston smoothly.',
        descAr: 'تحرك محرك تدوير البرج ومشغل رفع المدفع بسلاسة.',
      },
    ];
    const active = blocks.find((b) => b.key === selectedKey) ?? blocks[2];

    return (
      <div className="border border-[#D8D5CC] bg-[#FAF9F6]">
        <div className="p-3 cad-grid-bg border-b border-[#D8D5CC]">
          <svg viewBox="0 0 560 220" className="w-full h-auto select-none">
            {/* Connection Lines */}
            <line x1="160" y1="54" x2="215" y2="94" stroke="#0284C7" strokeWidth="2.5" />
            <line x1="160" y1="166" x2="215" y2="126" stroke="#0284C7" strokeWidth="2.5" />
            <line x1="345" y1="110" x2="400" y2="54" stroke="#FF4D1C" strokeWidth="2.5" />
            <line x1="345" y1="110" x2="400" y2="166" stroke="#FF4D1C" strokeWidth="2.5" />

            {/* Left Column: Sights + Sensors */}
            <g className="cursor-pointer" onClick={() => setSelectedKey('sights')}>
              <rect x="20" y="24" width="144" height="58" fill={active.key === 'sights' ? '#1A1B1E' : '#FAF9F6'} stroke="#0284C7" strokeWidth="1.8" />
              <text x="92" y="50" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={active.key === 'sights' ? '#FFFFFF' : '#1A1B1E'}>
                {isRtl ? 'المناظير 1G46 / ESSA' : 'SIGHTS (1G46 / ESSA)'}
              </text>
              <text x="92" y="66" textAnchor="middle" fontSize="8" fill="#0284C7">
                {t.accuracyLabels['variant-dependent']}
              </text>
            </g>

            <g className="cursor-pointer" onClick={() => setSelectedKey('sensors')}>
              <rect x="20" y="138" width="144" height="58" fill={active.key === 'sensors' ? '#1A1B1E' : '#FAF9F6'} stroke="#0284C7" strokeWidth="1.8" />
              <text x="92" y="164" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={active.key === 'sensors' ? '#FFFFFF' : '#1A1B1E'}>
                {isRtl ? 'الحساسات والجيروسكوب' : 'MAST & GYRO SENSORS'}
              </text>
              <text x="92" y="180" textAnchor="middle" fontSize="8" fill="#0284C7">
                {t.accuracyLabels.documented}
              </text>
            </g>

            {/* Center: Electronic Computer */}
            <g className="cursor-pointer" onClick={() => setSelectedKey('computer')}>
              <rect x="210" y="72" width="140" height="76" fill={active.key === 'computer' ? '#1A1B1E' : '#ECEAE3'} stroke="#FF4D1C" strokeWidth="2.2" />
              <text x="280" y="106" textAnchor="middle" fontSize="10" fontWeight="700" fill={active.key === 'computer' ? '#FFFFFF' : '#1A1B1E'}>
                {isRtl ? 'المعالج الإلكتروني' : 'FCS COMPUTER'}
              </text>
              <text x="280" y="124" textAnchor="middle" fontSize="8.5" fill="#FF4D1C">
                1V528-1 / {t.accuracyLabels['variant-dependent']}
              </text>
            </g>

            {/* Right Column: Crew + Stabilizer Drives */}
            <g className="cursor-pointer" onClick={() => setSelectedKey('crew')}>
              <rect x="396" y="24" width="144" height="58" fill={active.key === 'crew' ? '#1A1B1E' : '#FAF9F6'} stroke="#1A1B1E" strokeWidth="1.8" />
              <text x="468" y="50" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={active.key === 'crew' ? '#FFFFFF' : '#1A1B1E'}>
                {isRtl ? 'واجهات الرامي والقائد' : 'CREW CONSOLES'}
              </text>
              <text x="468" y="66" textAnchor="middle" fontSize="8" fill="#5C5E64">
                {t.accuracyLabels.approximate}
              </text>
            </g>

            <g className="cursor-pointer" onClick={() => setSelectedKey('drives')}>
              <rect x="396" y="138" width="144" height="58" fill={active.key === 'drives' ? '#1A1B1E' : '#FAF9F6'} stroke="#FF4D1C" strokeWidth="1.8" />
              <text x="468" y="164" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={active.key === 'drives' ? '#FFFFFF' : '#1A1B1E'}>
                {isRtl ? 'الاستقرار والمشغلات' : 'STABILIZER & DRIVES'}
              </text>
              <text x="468" y="180" textAnchor="middle" fontSize="8" fill="#FF4D1C">
                {t.accuracyLabels.documented}
              </text>
            </g>
          </svg>
        </div>

        <div className="p-3.5 flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[12px] font-semibold text-[#1A1B1E]">
                {isRtl ? active.titleAr : active.titleEn}
              </span>
              <span className="px-1.5 py-0.5 text-[10px] font-semibold border border-[#D97706] text-[#B45309] bg-[#FEF3C7]/60">
                {active.badge}
              </span>
            </div>
            <p className="text-[12px] text-[#5C5E64]">
              {isRtl ? active.descAr : active.descEn}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onInspect3D(active.asmId, { isolate: true })}
            className="px-2.5 py-1.5 text-[11px] font-semibold border border-[#0284C7] text-[#0284C7] hover:bg-[#0284C7] hover:text-white shrink-0"
            dir="ltr"
          >
            {t.academyInspectIn3D}: {active.asmId}
          </button>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // LESSON 08 — OBSERVATION AND SIGHTING EQUIPMENT
  // -------------------------------------------------------------------------
  if (visualMode === 'observation-sights') {
    const optics = [
      {
        key: 'essa',
        nameEn: 'ESSA Thermal Sight (Gunner)',
        nameAr: 'منظار ESSA الحراري (للرامي)',
        descEn: 'Passive long-wave infrared imaging channel allowing day/night and obscurant observation.',
        descAr: 'قناة تصوير حراري سلبي بالأشعة تحت الحمراء للرصد الليلي والنهاري وعبر الدخان.',
      },
      {
        key: '1g46',
        nameEn: '1G46 Periscopic Day Sight',
        nameAr: 'المنظار النهاري 1G46',
        descEn: 'Stabilized direct-view optical telescope providing sharp daylight clarity.',
        descAr: 'منظار بصري نهاري مستقر بالعدسات والموشورات للرؤية المباشرة.',
      },
      {
        key: 'tkn',
        nameEn: 'Commander Cupola & TKN-4S',
        nameAr: 'قبة القائد ومنظار TKN-4S',
        descEn: '360° periscopic ring + commander day/night station for wide situational awareness.',
        descAr: 'حلقة مناظير محيطية 360° مع محطة القائد للوعي الميداني.',
      },
      {
        key: 'tshu',
        nameEn: 'TShU-1-7 Pods (Variant-Dependent)',
        nameAr: 'حاضنات TShU-1-7 (حسب التكوين)',
        descEn: 'Installed on baseline T-90S flanks; omitted and replaced with ERA on some upgraded export batches.',
        descAr: 'تظهر في النسخة القياسية T-90S وقد تُستبدل بوحدات ERA في بعض العقود اللاحقة.',
      },
    ];
    const active = optics.find((o) => o.key === selectedKey) ?? optics[0];

    return (
      <div className="border border-[#D8D5CC] bg-[#FAF9F6]">
        <div className="p-2.5 border-b border-[#D8D5CC] bg-[#F4F3EF] flex flex-wrap items-center justify-between gap-2">
          <div className="flex border border-[#D8D5CC] bg-[#FAF9F6]">
            <button
              type="button"
              onClick={() => setThermalMode('day')}
              className={`px-2.5 py-1 text-[11px] font-semibold border-e border-[#D8D5CC] ${
                thermalMode === 'day' ? 'bg-[#1A1B1E] text-white' : 'text-[#1A1B1E]'
              }`}
            >
              {isRtl ? 'مفهوم الرؤية النهارية' : 'Daylight Optics Concept'}
            </button>
            <button
              type="button"
              onClick={() => setThermalMode('thermal')}
              className={`px-2.5 py-1 text-[11px] font-semibold ${
                thermalMode === 'thermal' ? 'bg-[#0284C7] text-white' : 'text-[#1A1B1E]'
              }`}
            >
              {isRtl ? 'مفهوم التصوير الحراري' : 'Thermal Imaging Concept'}
            </button>
          </div>
          <button
            type="button"
            onClick={() => onInspect3D('observation-equipment', { isolate: true })}
            className="px-2.5 py-1 text-[11px] font-mono-tech border border-[#0284C7] text-[#0284C7] hover:bg-[#0284C7] hover:text-white"
            dir="ltr"
          >
            {t.academyInspectIn3D}: observation-equipment
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-3 cad-grid-bg border-b lg:border-b-0 lg:border-e border-[#D8D5CC]">
            <svg viewBox="0 0 360 190" className="w-full h-auto select-none">
              <rect x="18" y="16" width="324" height="158" fill={thermalMode === 'thermal' ? '#0F172A' : '#E2E8F0'} stroke="#1A1B1E" strokeWidth="1.6" />
              {/* Conceptual Terrain Silhouette */}
              <polygon
                points="20,145 95,112 185,134 265,105 340,140 340,172 20,172"
                fill={thermalMode === 'thermal' ? '#1E293B' : '#94A3B8'}
              />
              {/* Warm Vehicle/Engine Signature Box vs Daylight Box */}
              <rect
                x="148"
                y="102"
                width="64"
                height="30"
                fill={thermalMode === 'thermal' ? '#F8FAFC' : '#475569'}
                stroke={thermalMode === 'thermal' ? '#FF4D1C' : '#1E293B'}
                strokeWidth="1.6"
              />
              {thermalMode === 'thermal' && (
                <ellipse cx="180" cy="117" rx="18" ry="8" fill="#FF4D1C" fillOpacity="0.65" />
              )}
              <text x="180" y="38" textAnchor="middle" fontSize="10" fontWeight="700" fill={thermalMode === 'thermal' ? '#38BDF8' : '#1E293B'}>
                {thermalMode === 'thermal'
                  ? isRtl ? 'التصوير الحراري: يرصد التباين الحراري ليلاً وعبر الدخان' : 'THERMAL CHANNEL: DETECTS EMITTED HEAT CONTRAST'
                  : isRtl ? 'البصريات النهارية: تنقل الضوء المرئي عبر العدسات والموشورات' : 'DAY OPTICS: RELAYS REFLECTED VISIBLE LIGHT'}
              </text>
            </svg>
          </div>

          <div className="lg:col-span-5 p-3.5 space-y-2">
            <div className="grid grid-cols-2 gap-1.5">
              {optics.map((op) => (
                <button
                  key={op.key}
                  type="button"
                  onClick={() => setSelectedKey(op.key)}
                  className={`p-2 text-start border text-[11px] font-semibold ${
                    active.key === op.key
                      ? 'border-[#FF4D1C] bg-[#1A1B1E] text-white'
                      : 'border-[#D8D5CC] bg-[#F4F3EF] text-[#1A1B1E]'
                  }`}
                >
                  {isRtl ? op.nameAr : op.nameEn}
                </button>
              ))}
            </div>
            <p className="text-[12px] text-[#5C5E64] p-2.5 border border-[#D8D5CC] bg-[#F4F3EF]">
              {isRtl ? active.descAr : active.descEn}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // LESSON 09 — TURRET ELECTRONICS & INTERNAL INTEGRATION
  // -------------------------------------------------------------------------
  if (visualMode === 'turret-integration') {
    const nodes = [
      {
        key: 'hull-power',
        asmId: 'hull',
        titleEn: 'Hull Power Generation & Driver Station',
        titleAr: 'مصدر الطاقة في البدن ومحطة السائق',
        descEn: 'Engine generator & batteries supply DC power toward the central turret ring interface and intercom.',
        descAr: 'يغذي المولد والبطاريات واجهة حلقة البرج بالطاقة المستمرة والاتصال الداخلي.',
      },
      {
        key: 'slip-ring',
        asmId: 'crew-bulkheads',
        titleEn: 'Rotary Slip Ring (360° Interface)',
        titleAr: 'حلقة الانزلاق الدوارة (واجهة 360°)',
        descEn: 'Passes electrical power and intercom/control signals seamlessly across continuous turret rotation.',
        descAr: 'تنقل الطاقة الكهربائية وإشارات التحكم والاتصال باستمرار دون التواء الأسلاك.',
      },
      {
        key: 'turret-net',
        asmId: 'gunner-station',
        titleEn: 'Turret Consoles, Sights & Stabilizer Hub',
        titleAr: 'لوحات البرج والمناظير ونظام الاستقرار',
        descEn: 'Coordinates electrical interlocks across crew seats, roof optics, and cradle drives.',
        descAr: 'تنسق الترابط الكهربائي بين مقاعد الطاقم والمناظير العلوية ومشغلات المهد.',
      },
    ];
    const active = nodes.find((n) => n.key === selectedKey) ?? nodes[1];

    return (
      <div className="border border-[#D8D5CC] bg-[#FAF9F6]">
        <div className="p-2.5 border-b border-[#D8D5CC] bg-[#F4F3EF] flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold border border-[#1A1B1E] bg-[#1A1B1E] text-white"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{playing ? t.academyPause : t.academyPlay}</span>
          </button>
          <span className="font-mono-tech text-[10.5px] text-[#7E8087]">
            {t.accuracyLabels['not-documented']}: Exact Wiring / Connector Pinouts
          </span>
        </div>

        <div className="p-3 cad-grid-bg border-b border-[#D8D5CC]">
          <svg viewBox="0 0 560 205" className="w-full h-auto select-none">
            {/* Hull Level */}
            <g className="cursor-pointer" onClick={() => setSelectedKey('hull-power')}>
              <rect x="34" y="136" width="210" height="52" fill={active.key === 'hull-power' ? '#1A1B1E' : '#ECEAE3'} stroke="#1A1B1E" strokeWidth="1.6" />
              <text x="139" y="160" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={active.key === 'hull-power' ? '#FFFFFF' : '#1A1B1E'}>
                {isRtl ? 'طاقة البدن / محطة السائق' : 'HULL POWER & DRIVER STATION'}
              </text>
              <text x="139" y="176" textAnchor="middle" fontSize="8" fill="#0284C7">hull · engine · driver-station</text>
            </g>

            <rect x="316" y="136" width="210" height="52" fill="#ECEAE3" stroke="#1A1B1E" strokeWidth="1.6" />
            <text x="421" y="160" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1A1B1E">
              {isRtl ? 'صينية الملقم الآلي بالبدن' : 'FLOOR AUTOLOADER CAROUSEL'}
            </text>
            <text x="421" y="176" textAnchor="middle" fontSize="8" fill="#5C5E64">autoloader-carousel</text>

            {/* Central Slip Ring */}
            <line x1="244" y1="162" x2="280" y2="128" stroke="#FF4D1C" strokeWidth="3.5" />
            <line x1="316" y1="162" x2="280" y2="128" stroke="#0284C7" strokeWidth="3.5" />
            <line x1="280" y1="100" x2="280" y2="70" stroke="#FF4D1C" strokeWidth="4" />
            <circle cx="280" cy={162 - phase * 92} r="4.5" fill="#FF4D1C" />

            <g className="cursor-pointer" onClick={() => setSelectedKey('slip-ring')}>
              <rect x="206" y="88" width="148" height="36" fill={active.key === 'slip-ring' ? '#FF4D1C' : '#FEF3C7'} stroke="#1A1B1E" strokeWidth="1.8" />
              <text x="280" y="110" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={active.key === 'slip-ring' ? '#FFFFFF' : '#1A1B1E'}>
                {isRtl ? 'حلقة الانزلاق (360°)' : 'ROTARY SLIP RING (360°)'}
              </text>
            </g>

            {/* Turret Consoles & Optics */}
            <g className="cursor-pointer" onClick={() => setSelectedKey('turret-net')}>
              <rect x="76" y="18" width="408" height="52" fill={active.key === 'turret-net' ? '#1A1B1E' : '#FAF9F6'} stroke="#0284C7" strokeWidth="1.8" />
              <text x="280" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill={active.key === 'turret-net' ? '#FFFFFF' : '#1A1B1E'}>
                {isRtl
                  ? 'لوحات الرامي والقائد · المناظير · الاستقرار'
                  : 'TURRET CONSOLES · SIGHTS · TWO-PLANE STABILIZER'}
              </text>
              <text x="280" y="58" textAnchor="middle" fontSize="8" fill="#0284C7">
                gunner-station · commander-station · observation-equipment
              </text>
            </g>
          </svg>
        </div>

        <div className="p-3.5 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[12px] text-[#5C5E64] flex-1 min-w-0">
            {isRtl ? active.descAr : active.descEn}
          </p>
          <button
            type="button"
            onClick={() => onInspect3D(active.asmId, { xrayHull: true })}
            className="px-2.5 py-1.5 text-[11px] font-semibold border border-[#0284C7] text-[#0284C7] hover:bg-[#0284C7] hover:text-white shrink-0"
            dir="ltr"
          >
            {t.academyInspectIn3D}: {active.asmId}
          </button>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // LESSON 10 — COMPLETE TURRET SYSTEM OVERVIEW
  // -------------------------------------------------------------------------
  const subsystems = [
    { id: 'turret-shell', nameEn: 'Welded Turret Shell', nameAr: 'الهيكل الملحوم للبرج' },
    { id: 'main-gun', nameEn: '125 mm Main Gun', nameAr: 'المدفع الرئيسي 125 ملم' },
    { id: 'gun-breech', nameEn: 'Breech & Recoil System', nameAr: 'المؤخرة ونظام الارتداد' },
    { id: 'autoloader-carousel', nameEn: '22-Round Carousel', nameAr: 'صينية 22 حاوية' },
    { id: 'autoloader-hoist', nameEn: 'Vertical Lift Hoist', nameAr: 'الرافعة العمودية' },
    { id: 'observation-equipment', nameEn: 'Optical & Thermal Sights', nameAr: 'المناظير والحراري' },
    { id: 'commander-cupola', nameEn: 'Commander Cupola', nameAr: 'قبة القائد' },
    { id: 'crew-bulkheads', nameEn: 'Turret Basket & Crew Ring', nameAr: 'سلة البرج وحلقة الطاقم' },
  ];
  const activeSub = subsystems.find((s) => s.id === selectedKey) ?? subsystems[0];
  const ex = localExplode ? 1 : 0;

  return (
    <div className="border border-[#D8D5CC] bg-[#FAF9F6]">
      <div className="p-2.5 border-b border-[#D8D5CC] bg-[#F4F3EF] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            onClick={() => setLocalExplode((v) => !v)}
            className={`flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold border ${
              localExplode ? 'border-[#FF4D1C] bg-[#FF4D1C] text-white' : 'border-[#D8D5CC] bg-[#FAF9F6] text-[#1A1B1E]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{isRtl ? 'تفكيك المخطط' : 'Exploded Schematic'}</span>
          </button>
          <button
            type="button"
            onClick={() => setLocalXray((v) => !v)}
            className={`flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold border ${
              localXray ? 'border-[#0284C7] bg-[#0284C7] text-white' : 'border-[#D8D5CC] bg-[#FAF9F6] text-[#1A1B1E]'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{isRtl ? 'شفافية الغلاف (X-Ray)' : 'X-Ray Shell'}</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            onClick={() => onInspect3D(activeSub.id, { explode: 0.65 })}
            className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold border border-[#1A1B1E] bg-[#1A1B1E] text-white hover:bg-[#FF4D1C] hover:border-[#FF4D1C]"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{t.academyExplode3D}</span>
          </button>
          <button
            type="button"
            onClick={() => onInspect3D(activeSub.id, { xrayHull: true })}
            className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold border border-[#0284C7] text-[#0284C7] hover:bg-[#0284C7] hover:text-white"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{t.academyXrayHullIn3D}</span>
          </button>
          <button
            type="button"
            onClick={() => onInspect3D(activeSub.id, { cutaway: true })}
            className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium border border-[#D8D5CC] bg-[#FAF9F6] hover:border-[#1A1B1E]"
          >
            <Scissors className="w-3.5 h-3.5" />
            <span>{t.academyCutaway3D}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-8 p-3 cad-grid-bg border-b lg:border-b-0 lg:border-e border-[#D8D5CC]">
          <svg viewBox="0 0 560 250" className="w-full h-auto select-none">
            {/* Carousel Floor */}
            <g transform={`translate(0, ${ex * 16})`} className="cursor-pointer" onClick={() => setSelectedKey('autoloader-carousel')}>
              <ellipse cx="220" cy="204" rx="115" ry="20" fill={activeSub.id === 'autoloader-carousel' ? '#FF4D1C' : '#FEF3C7'} stroke="#1A1B1E" strokeWidth="1.6" />
              <text x="220" y="208" textAnchor="middle" fontSize="9" fontWeight="700" fill={activeSub.id === 'autoloader-carousel' ? '#FFFFFF' : '#1A1B1E'}>
                AZ-184 CAROUSEL (22)
              </text>
            </g>

            {/* Turret Basket */}
            <g transform={`translate(0, ${ex * 4})`} className="cursor-pointer" onClick={() => setSelectedKey('crew-bulkheads')}>
              <rect x="135" y="146" width="170" height="34" fill={activeSub.id === 'crew-bulkheads' ? '#1A1B1E' : '#ECEAE3'} stroke="#1A1B1E" strokeWidth="1.5" />
              <text x="220" y="167" textAnchor="middle" fontSize="9" fontWeight="700" fill={activeSub.id === 'crew-bulkheads' ? '#FFFFFF' : '#1A1B1E'}>
                {isRtl ? 'سلة البرج (رامي + قائد)' : 'TURRET BASKET · GUNNER / CMDR'}
              </text>
            </g>

            {/* Welded Turret Shell Backdrop (Supports X-Ray) */}
            <g transform={`translate(0, ${-ex * 18})`} className="cursor-pointer" onClick={() => setSelectedKey('turret-shell')}>
              <polygon
                points="88,142 130,72 315,72 356,142"
                fill={activeSub.id === 'turret-shell' ? '#1A1B1E' : '#D8D5CC'}
                fillOpacity={localXray ? 0.16 : activeSub.id === 'turret-shell' ? 0.36 : 0.45}
                stroke={activeSub.id === 'turret-shell' ? '#FF4D1C' : '#1A1B1E'}
                strokeWidth={activeSub.id === 'turret-shell' ? '2.4' : '2'}
              />
            </g>

            {/* Autoloader Hoist */}
            <g transform={`translate(${-ex * 18}, 0)`} className="cursor-pointer" onClick={() => setSelectedKey('autoloader-hoist')}>
              <rect x="122" y="98" width="22" height="82" fill={activeSub.id === 'autoloader-hoist' ? '#FF4D1C' : '#0284C7'} stroke="#1A1B1E" strokeWidth="1.4" />
            </g>

            {/* Gun Breech & Recoil */}
            <g transform={`translate(${ex * 8}, ${-ex * 6})`} className="cursor-pointer" onClick={() => setSelectedKey('gun-breech')}>
              <rect x="150" y="96" width="94" height="36" fill={activeSub.id === 'gun-breech' ? '#FF4D1C' : '#374151'} stroke="#1A1B1E" strokeWidth="1.6" />
              <text x="197" y="118" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FFFFFF">
                {isRtl ? 'المؤخرة والارتداد' : 'BREECH / RECOIL'}
              </text>
            </g>

            {/* Cupola & Optics */}
            <g transform={`translate(${-ex * 10}, ${-ex * 30})`} className="cursor-pointer" onClick={() => setSelectedKey('commander-cupola')}>
              <rect x="148" y="42" width="52" height="24" fill={activeSub.id === 'commander-cupola' ? '#FF4D1C' : '#FAF9F6'} stroke="#1A1B1E" strokeWidth="1.6" />
              <text x="174" y="58" textAnchor="middle" fontSize="8" fontWeight="700" fill="#1A1B1E">CUPOLA</text>
            </g>
            <g transform={`translate(${ex * 10}, ${-ex * 30})`} className="cursor-pointer" onClick={() => setSelectedKey('observation-equipment')}>
              <rect x="234" y="44" width="58" height="22" fill={activeSub.id === 'observation-equipment' ? '#0284C7' : '#E0F2FE'} stroke="#0284C7" strokeWidth="1.6" />
              <text x="263" y="59" textAnchor="middle" fontSize="8" fontWeight="700" fill={activeSub.id === 'observation-equipment' ? '#FFFFFF' : '#0F172A'}>SIGHTS</text>
            </g>

            {/* Main Barrel */}
            <g transform={`translate(${ex * 34}, ${-ex * 12})`} className="cursor-pointer" onClick={() => setSelectedKey('main-gun')}>
              <rect x="336" y="102" width="184" height="14" fill={activeSub.id === 'main-gun' ? '#FF4D1C' : '#9CA3AF'} stroke="#1A1B1E" strokeWidth="1.6" />
              <rect x="404" y="98" width="28" height="22" fill="#ECEAE3" stroke="#1A1B1E" strokeWidth="1.4" />
            </g>
          </svg>
        </div>

        <div className="lg:col-span-4 p-3.5 flex flex-col justify-between gap-2">
          <div className="space-y-1 max-h-[205px] overflow-y-auto">
            {subsystems.map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => setSelectedKey(sub.id)}
                className={`w-full text-start px-2.5 py-1.5 border text-[11px] flex items-center justify-between gap-2 ${
                  activeSub.id === sub.id
                    ? 'border-[#FF4D1C] bg-[#1A1B1E] text-white'
                    : 'border-[#D8D5CC] bg-[#F4F3EF] text-[#1A1B1E] hover:border-[#1A1B1E]'
                }`}
              >
                <span className="font-semibold truncate">{isRtl ? sub.nameAr : sub.nameEn}</span>
                <span className="font-mono-tech text-[9.5px] opacity-80 shrink-0" dir="ltr">
                  {sub.id}
                </span>
              </button>
            ))}
          </div>

          <div className="p-2 border border-[#D8D5CC] bg-[#F4F3EF] flex items-center gap-1.5 text-[11px] text-[#5C5E64]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
            <span>{isRtl ? 'اختر أي مكون لمعاينته في النموذج ثلاثي الأبعاد.' : 'Select any assembly to inspect it in the 3D simulator.'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
