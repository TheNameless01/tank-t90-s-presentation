import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, SkipForward } from 'lucide-react';
import type { TranslationDictionary } from '../../i18n';
import type { Language } from '../../types';

interface Props {
  lang: Language;
  t: TranslationDictionary;
  onInspect3D: (assemblyId: string, opts?: { isolate?: boolean; xrayHull?: boolean }) => void;
}

interface StrokeStage {
  index: number;
  startDeg: number;
  endDeg: number;
  nameEn: string;
  nameAr: string;
  badgeEn: string;
  badgeAr: string;
  summaryEn: string;
  summaryAr: string;
  intakeOpen: boolean;
  exhaustOpen: boolean;
  injectorActive: boolean;
  pistonDirEn: string;
  pistonDirAr: string;
  activePartsEn: string[];
  activePartsAr: string[];
  accentHex: string;
}

const STAGES: StrokeStage[] = [
  {
    index: 0,
    startDeg: 0,
    endDeg: 180,
    nameEn: 'Stage 1 · Intake Stroke',
    nameAr: 'المرحلة 1 · شوط السحب',
    badgeEn: '0° – 180°',
    badgeAr: '0° – 180°',
    summaryEn:
      'The intake valve opens while the crankshaft pulls the piston downward toward bottom dead center, drawing fresh filtered (turbo-boosted) air into the cylinder.',
    summaryAr:
      'ينفتح صمام السحب بينما يسحب عمود المرفق المكبس للأسفل نحو النقطة الميتة السفلى، مما يملأ الأسطوانة بهواء نقي (مضغوط توربينياً).',
    intakeOpen: true,
    exhaustOpen: false,
    injectorActive: false,
    pistonDirEn: 'Downward (TDC → BDC)',
    pistonDirAr: 'لأسفل (من العليا إلى السفلى)',
    activePartsEn: ['Intake Valve (Open)', 'Piston Descending', 'Crankshaft Rotating'],
    activePartsAr: ['صمام السحب (مفتوح)', 'المكبس هابط', 'دوران عمود المرفق'],
    accentHex: '#0284C7',
  },
  {
    index: 1,
    startDeg: 180,
    endDeg: 360,
    nameEn: 'Stage 2 · Compression Stroke',
    nameAr: 'المرحلة 2 · شوط الانضغاط',
    badgeEn: '180° – 360°',
    badgeAr: '180° – 360°',
    summaryEn:
      'Both intake and exhaust valves seal shut as the piston rises. Trapped air is compressed sharply, raising its temperature high enough for diesel auto-ignition.',
    summaryAr:
      'ينغلق صماما السحب والعادم بإحكام أثناء صعود المكبس. ينضغط الهواء المحبوس بشدة فترتفع حرارته لتكفي للاشتعال الذاتي للديزل.',
    intakeOpen: false,
    exhaustOpen: false,
    injectorActive: false,
    pistonDirEn: 'Upward (BDC → TDC)',
    pistonDirAr: 'لأعلى (من السفلى إلى العليا)',
    activePartsEn: ['Intake & Exhaust Valves (Closed)', 'Piston Compressing Air', 'Cylinder Pressure Rising'],
    activePartsAr: ['الصمامان مغلقان', 'المكبس يضغط الهواء', 'ارتفاع حرارة وضغط الأسطوانة'],
    accentHex: '#D97706',
  },
  {
    index: 2,
    startDeg: 360,
    endDeg: 540,
    nameEn: 'Stage 3 · Power Stroke',
    nameAr: 'المرحلة 3 · شوط القدرة',
    badgeEn: '360° – 540°',
    badgeAr: '360° – 540°',
    summaryEn:
      'Atomized diesel fuel injects near top dead center and self-ignites in the hot air. Expanding combustion gases drive the piston downward, turning the crankshaft to deliver torque.',
    summaryAr:
      'يُحقن وقود الديزل المذرر قرب النقطة الميتة العليا فيشتعل ذاتياً بالهواء الساخن. تدفع الغازات المتمددة المكبس لأسفل لتوليد عزم الدوران على عمود المرفق.',
    intakeOpen: false,
    exhaustOpen: false,
    injectorActive: true,
    pistonDirEn: 'Downward Power Impulse',
    pistonDirAr: 'دفع قوي لأسفل (توليد القدرة)',
    activePartsEn: ['Fuel Injector Spraying', 'Combustion Gas Expansion', 'Connecting Rod & Crankshaft Torque'],
    activePartsAr: ['بخاخ الوقود يحقن', 'تمدد غازات الاحتراق', 'نقل العزم عبر ذراع التوصيل للمرفق'],
    accentHex: '#FF4D1C',
  },
  {
    index: 3,
    startDeg: 540,
    endDeg: 720,
    nameEn: 'Stage 4 · Exhaust Stroke',
    nameAr: 'المرحلة 4 · شوط العادم',
    badgeEn: '540° – 720°',
    badgeAr: '540° – 720°',
    summaryEn:
      'The exhaust valve opens while the rising piston sweeps spent combustion gases out into the exhaust manifold and toward the turbocharger turbine.',
    summaryAr:
      'ينفتح صمام العادم بينما يصعد المكبس لطرد غازات الاحتراق المستهلكة نحو مجمع العادم ومنه إلى توربينة الشاحن.',
    intakeOpen: false,
    exhaustOpen: true,
    injectorActive: false,
    pistonDirEn: 'Upward (BDC → TDC)',
    pistonDirAr: 'لأعلى (من السفلى إلى العليا)',
    activePartsEn: ['Exhaust Valve (Open)', 'Piston Scavenging Gases', 'Exhaust Manifold Flow'],
    activePartsAr: ['صمام العادم (مفتوح)', 'المكبس يطرد الغازات', 'تدفق مجمع العادم'],
    accentHex: '#4B5563',
  },
];

export const FourStrokeAnimation: React.FC<Props> = ({ lang, t, onInspect3D }) => {
  const isRtl = lang === 'ar';
  const [angleDeg, setAngleDeg] = useState(42);
  const [playing, setPlaying] = useState(true);
  const lastTsRef = useRef<number | null>(null);

  useEffect(() => {
    if (!playing) {
      lastTsRef.current = null;
      return;
    }
    let raf = 0;
    const tick = (now: number) => {
      if (lastTsRef.current !== null) {
        const dt = Math.min((now - lastTsRef.current) / 1000, 0.05);
        setAngleDeg((prev) => (prev + dt * 115) % 720);
      }
      lastTsRef.current = now;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const currentStageIndex = Math.min(3, Math.floor(angleDeg / 180));
  const activeStage = STAGES[currentStageIndex];

  // Slider-crank mechanical geometry
  const geom = useMemo(() => {
    const cx = 190;
    const crankCenterY = 278;
    const crankRadius = 38;
    const rodLen = 104;
    const rad = (angleDeg * Math.PI) / 180;

    // theta=0 -> TDC (crankpin at top)
    const pinX = cx + crankRadius * Math.sin(rad);
    const pinY = crankCenterY - crankRadius * Math.cos(rad);
    const dx = pinX - cx;
    const wristY = pinY - Math.sqrt(Math.max(1, rodLen * rodLen - dx * dx));
    const pistonTopY = wristY - 22;
    const chamberTopY = 78;
    const chamberHeight = Math.max(18, pistonTopY - chamberTopY);

    // Smooth valve lift profile
    let intakeLift = 0;
    if (angleDeg < 180) {
      intakeLift = Math.sin((angleDeg / 180) * Math.PI) * 11;
    }
    let exhaustLift = 0;
    if (angleDeg >= 540) {
      exhaustLift = Math.sin(((angleDeg - 540) / 180) * Math.PI) * 11;
    }

    // Heat/pressure color blend per stroke
    let gasColor = '#38BDF8';
    let gasOpacity = 0.25;
    if (angleDeg >= 0 && angleDeg < 180) {
      gasColor = '#0284C7';
      gasOpacity = 0.22 + 0.12 * Math.sin((angleDeg / 180) * Math.PI);
    } else if (angleDeg >= 180 && angleDeg < 360) {
      const p = (angleDeg - 180) / 180;
      gasColor = p > 0.68 ? '#EA580C' : '#D97706';
      gasOpacity = 0.22 + p * 0.45;
    } else if (angleDeg >= 360 && angleDeg < 540) {
      const p = (angleDeg - 360) / 180;
      gasColor = p < 0.38 ? '#FF4D1C' : '#F59E0B';
      gasOpacity = Math.max(0.24, 0.78 - p * 0.52);
    } else {
      gasColor = '#6B7280';
      gasOpacity = 0.34;
    }

    const sprayIntensity = angleDeg >= 352 && angleDeg <= 415 ? Math.sin(((angleDeg - 352) / 63) * Math.PI) : 0;
    const flashIntensity = angleDeg >= 360 && angleDeg <= 445 ? Math.sin(((angleDeg - 360) / 85) * Math.PI) : 0;

    return {
      cx,
      crankCenterY,
      crankRadius,
      pinX,
      pinY,
      wristY,
      pistonTopY,
      chamberTopY,
      chamberHeight,
      intakeLift,
      exhaustLift,
      gasColor,
      gasOpacity,
      sprayIntensity,
      flashIntensity,
      camDeg: angleDeg / 2,
    };
  }, [angleDeg]);

  const handleRestart = () => {
    setAngleDeg(15);
    setPlaying(true);
  };

  const handleNextStage = () => {
    const nextIdx = (currentStageIndex + 1) % STAGES.length;
    setAngleDeg(nextIdx * 180 + 38);
  };

  return (
    <div className="border border-[#D8D5CC] bg-[#FAF9F6]">
      {/* Controls & Stage Timeline Header */}
      <div className="p-3 border-b border-[#D8D5CC] flex flex-wrap items-center justify-between gap-2 bg-[#F4F3EF]">
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold border border-[#1A1B1E] bg-[#1A1B1E] text-white hover:bg-[#FF4D1C] hover:border-[#FF4D1C] transition-colors"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{playing ? t.academyPause : t.academyPlay}</span>
          </button>

          <button
            type="button"
            onClick={handleRestart}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium border border-[#D8D5CC] bg-[#FAF9F6] hover:border-[#1A1B1E] text-[#1A1B1E]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.academyRestart}</span>
          </button>

          <button
            type="button"
            onClick={handleNextStage}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium border border-[#D8D5CC] bg-[#FAF9F6] hover:border-[#1A1B1E] text-[#1A1B1E]"
          >
            <SkipForward className="w-3.5 h-3.5 text-[#FF4D1C]" />
            <span>{t.academyNextStage}</span>
          </button>
        </div>

        <div className="flex items-center gap-2 font-mono-tech text-[11px]" dir="ltr">
          <span className="px-2 py-0.5 border border-[#D8D5CC] bg-[#FAF9F6] text-[#1A1B1E]">
            CRANK {Math.round(angleDeg)}° / 720°
          </span>
          <button
            type="button"
            onClick={() => onInspect3D('engine', { isolate: true })}
            className="px-2 py-0.5 border border-[#0284C7] text-[#0284C7] hover:bg-[#0284C7] hover:text-white transition-colors"
          >
            {t.academyInspectIn3D}: engine
          </button>
        </div>
      </div>

      {/* Clickable 4-Stage Timeline */}
      <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-[#D8D5CC] bg-[#FAF9F6]">
        {STAGES.map((st, idx) => {
          const isCurrent = idx === currentStageIndex;
          return (
            <button
              key={st.index}
              type="button"
              onClick={() => {
                setPlaying(false);
                setAngleDeg(st.startDeg + 45);
              }}
              className={`px-3 py-2 text-start border-e last:border-e-0 border-b lg:border-b-0 border-[#D8D5CC] transition-colors ${
                isCurrent ? 'bg-[#1A1B1E] text-white' : 'hover:bg-[#ECEAE3] text-[#1A1B1E]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-0.5">
                <span
                  className="font-mono-tech text-[10px] font-semibold"
                  style={{ color: isCurrent ? st.accentHex : '#7E8087' }}
                  dir="ltr"
                >
                  {st.badgeEn}
                </span>
                {isCurrent && (
                  <span
                    className="w-2 h-2 inline-block shrink-0"
                    style={{ backgroundColor: st.accentHex }}
                  />
                )}
              </div>
              <div className="text-[11px] font-semibold leading-tight">
                {isRtl ? st.nameAr : st.nameEn}
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Split: Animated Cylinder SVG + Live Stage Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-6 p-3 border-b lg:border-b-0 lg:border-e border-[#D8D5CC] cad-grid-bg flex items-center justify-center">
          <svg
            viewBox="0 0 380 350"
            className="w-full max-w-[380px] h-auto select-none"
            role="img"
            aria-label={isRtl ? activeStage.nameAr : activeStage.nameEn}
          >
            {/* Cylinder Head & Block Cutaway */}
            <rect x="82" y="28" width="216" height="50" fill="#ECEAE3" stroke="#1A1B1E" strokeWidth="1.8" />
            {/* Intake Port (Left) */}
            <path
              d="M 24 44 L 136 44 L 148 78 L 122 78 L 116 58 L 24 58 Z"
              fill={activeStage.intakeOpen ? '#BAE6FD' : '#E5E7EB'}
              stroke="#1A1B1E"
              strokeWidth="1.5"
            />
            {/* Exhaust Port (Right) */}
            <path
              d="M 356 44 L 244 44 L 232 78 L 258 78 L 264 58 L 356 58 Z"
              fill={activeStage.exhaustOpen ? '#CBD5E1' : '#E5E7EB'}
              stroke="#1A1B1E"
              strokeWidth="1.5"
            />

            {/* Cylinder Liner */}
            <rect x="128" y="78" width="124" height="170" fill="#FAF9F6" stroke="#1A1B1E" strokeWidth="2" />
            {/* Crankcase Arc */}
            <circle cx={geom.cx} cy={geom.crankCenterY} r="58" fill="#ECEAE3" stroke="#B8B4A8" strokeWidth="1.5" />

            {/* Cylinder Gas Charge Fill */}
            <rect
              x="130"
              y={geom.chamberTopY}
              width="120"
              height={geom.chamberHeight}
              fill={geom.gasColor}
              fillOpacity={geom.gasOpacity}
            />

            {/* Intake Air Arrows when Intake Valve Open */}
            {activeStage.intakeOpen && (
              <g stroke="#0284C7" strokeWidth="2.2" fill="none">
                <path d="M 32 51 L 122 51 L 136 74 L 142 104" strokeDasharray="5 4" />
                <polygon points="142,109 137,99 147,99" fill="#0284C7" stroke="none" />
              </g>
            )}

            {/* Exhaust Gas Arrows when Exhaust Valve Open */}
            {activeStage.exhaustOpen && (
              <g stroke="#4B5563" strokeWidth="2.2" fill="none">
                <path d="M 238 106 L 244 74 L 258 51 L 348 51" strokeDasharray="5 4" />
                <polygon points="354,51 344,46 344,56" fill="#4B5563" stroke="none" />
              </g>
            )}

            {/* Combustion Flash & Fuel Injector Spray */}
            {geom.sprayIntensity > 0.05 && (
              <g opacity={geom.sprayIntensity}>
                <line x1="190" y1="78" x2="165" y2="105" stroke="#FF4D1C" strokeWidth="2" strokeDasharray="3 2" />
                <line x1="190" y1="78" x2="190" y2="112" stroke="#FF4D1C" strokeWidth="2.4" strokeDasharray="3 2" />
                <line x1="190" y1="78" x2="215" y2="105" stroke="#FF4D1C" strokeWidth="2" strokeDasharray="3 2" />
              </g>
            )}
            {geom.flashIntensity > 0.05 && (
              <ellipse
                cx="190"
                cy={geom.chamberTopY + Math.min(26, geom.chamberHeight * 0.45)}
                rx={38 * (0.6 + geom.flashIntensity * 0.5)}
                ry={14 * (0.6 + geom.flashIntensity * 0.5)}
                fill="#FF4D1C"
                fillOpacity={geom.flashIntensity * 0.65}
              />
            )}

            {/* Central Diesel Fuel Injector */}
            <rect
              x="184"
              y="14"
              width="12"
              height="65"
              fill={activeStage.injectorActive ? '#FF4D1C' : '#374151'}
              stroke="#1A1B1E"
              strokeWidth="1.4"
            />
            <polygon points="186,79 194,79 190,85" fill={activeStage.injectorActive ? '#FF4D1C' : '#374151'} />

            {/* Intake Valve (Left) */}
            <g transform={`translate(0, ${geom.intakeLift})`}>
              <rect x="136" y="18" width="5" height="60" fill="#1A1B1E" />
              <polygon points="124,78 153,78 147,73 130,73" fill={activeStage.intakeOpen ? '#0284C7' : '#1A1B1E'} />
            </g>

            {/* Exhaust Valve (Right) */}
            <g transform={`translate(0, ${geom.exhaustLift})`}>
              <rect x="239" y="18" width="5" height="60" fill="#1A1B1E" />
              <polygon points="227,78 256,78 250,73 233,73" fill={activeStage.exhaustOpen ? '#FF4D1C' : '#1A1B1E'} />
            </g>

            {/* Connecting Rod */}
            <line
              x1={geom.cx}
              y1={geom.wristY}
              x2={geom.pinX}
              y2={geom.pinY}
              stroke="#4B5563"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <line
              x1={geom.cx}
              y1={geom.wristY}
              x2={geom.pinX}
              y2={geom.pinY}
              stroke="#1A1B1E"
              strokeWidth="1.5"
            />

            {/* Piston & Rings */}
            <rect
              x="132"
              y={geom.pistonTopY}
              width="116"
              height="44"
              fill="#D1D5DB"
              stroke="#1A1B1E"
              strokeWidth="1.8"
            />
            <line x1="132" y1={geom.pistonTopY + 7} x2="248" y2={geom.pistonTopY + 7} stroke="#1A1B1E" strokeWidth="1.5" />
            <line x1="132" y1={geom.pistonTopY + 13} x2="248" y2={geom.pistonTopY + 13} stroke="#1A1B1E" strokeWidth="1.5" />
            <circle cx={geom.cx} cy={geom.wristY} r="7" fill="#FAF9F6" stroke="#1A1B1E" strokeWidth="1.8" />

            {/* Crankshaft & Counterweight */}
            <g transform={`rotate(${angleDeg}, ${geom.cx}, ${geom.crankCenterY})`}>
              <path
                d={`M ${geom.cx - 24} ${geom.crankCenterY + 6} A 34 34 0 1 0 ${geom.cx + 24} ${geom.crankCenterY + 6} L ${geom.cx + 10} ${geom.crankCenterY - 10} L ${geom.cx - 10} ${geom.crankCenterY - 10} Z`}
                fill="#9CA3AF"
                stroke="#1A1B1E"
                strokeWidth="1.5"
              />
            </g>
            <circle cx={geom.cx} cy={geom.crankCenterY} r="10" fill="#1A1B1E" />
            <circle cx={geom.pinX} cy={geom.pinY} r="8" fill="#FF4D1C" stroke="#1A1B1E" strokeWidth="1.5" />

            {/* Schematic Labels */}
            <g className="font-mono-tech" fontSize="9.5" fill="#1A1B1E" fontWeight="600">
              <text x="26" y="37">{isRtl ? 'مدخل الهواء' : 'INTAKE AIR'}</text>
              <text x="292" y="37">{isRtl ? 'مخرج العادم' : 'EXHAUST'}</text>
              <text x="190" y="11" textAnchor="middle">{isRtl ? 'حاقن الوقود' : 'INJECTOR'}</text>
              <text x="262" y={geom.pistonTopY + 24}>{isRtl ? 'المكبس' : 'PISTON'}</text>
              <text x="256" y={geom.crankCenterY + 4}>{isRtl ? 'عمود المرفق' : 'CRANK'}</text>
            </g>
          </svg>
        </div>

        {/* Live Stage Readout & Highlighted Active Components */}
        <div className="lg:col-span-6 p-4 flex flex-col justify-between gap-3 bg-[#FAF9F6]">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span
                className="px-2 py-0.5 text-[11px] font-semibold text-white"
                style={{ backgroundColor: activeStage.accentHex }}
              >
                {isRtl ? activeStage.nameAr : activeStage.nameEn}
              </span>
              <span className="font-mono-tech text-[11px] text-[#5C5E64]">
                {isRtl ? activeStage.pistonDirAr : activeStage.pistonDirEn}
              </span>
            </div>

            <p className="text-[13px] leading-relaxed text-[#1A1B1E] mb-3">
              {isRtl ? activeStage.summaryAr : activeStage.summaryEn}
            </p>

            {/* Active Component Badges */}
            <div className="border-t border-[#ECEAE3] pt-3">
              <div className="text-[11px] font-semibold text-[#5C5E64] mb-2">
                {isRtl ? 'المكونات النشطة في هذه المرحلة' : 'Active Components in This Stage'}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(isRtl ? activeStage.activePartsAr : activeStage.activePartsEn).map((part) => (
                  <span
                    key={part}
                    className="px-2 py-1 text-[11px] font-medium border border-[#D8D5CC] bg-[#F4F3EF] text-[#1A1B1E]"
                  >
                    {part}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="p-2.5 border border-[#D8D5CC] bg-[#F4F3EF] text-[11px] text-[#5C5E64]">
            {t.academyConceptualNotice}
          </div>
        </div>
      </div>
    </div>
  );
};
