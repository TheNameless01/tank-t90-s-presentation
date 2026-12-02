import React, { useEffect, useState } from 'react';
import { Flame, Pause, Play, ShieldAlert } from 'lucide-react';
import type { TranslationDictionary } from '../../i18n';
import type { Language } from '../../types';

interface Props {
  lang: Language;
  t: TranslationDictionary;
  onInspect3D: (assemblyId: string, opts?: { isolate?: boolean; xrayHull?: boolean }) => void;
}

type ThermalLoadLevel = 'idle' | 'cruise' | 'heavy';

export const CoolingSystemVisual: React.FC<Props> = ({ lang, t, onInspect3D }) => {
  const isRtl = lang === 'ar';
  const [playing, setPlaying] = useState(true);
  const [load, setLoad] = useState<ThermalLoadLevel>('cruise');
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const speed = load === 'heavy' ? 1.85 : load === 'cruise' ? 1.05 : 0.52;
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      setPhase((p) => (p + dt * speed) % 1);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, load]);

  const fanRot = phase * 360;
  const loadLabel =
    load === 'heavy'
      ? isRtl
        ? 'حمل شاق · تبديد حراري مرتفع'
        : 'Heavy Load · Elevated Heat Rejection'
      : load === 'cruise'
      ? isRtl
        ? 'سير قياسي · تدفق مستقر'
        : 'Cruising · Nominal Circulation'
      : isRtl
      ? 'خمول · تدفق منخفض'
      : 'Idle · Low Thermal Load';

  const hotStroke = load === 'heavy' ? '#FF4D1C' : load === 'cruise' ? '#EA580C' : '#D97706';

  return (
    <div className="border border-[#D8D5CC] bg-[#FAF9F6]">
      <div className="p-3 border-b border-[#D8D5CC] bg-[#F4F3EF] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold border border-[#1A1B1E] bg-[#1A1B1E] text-white hover:bg-[#FF4D1C] hover:border-[#FF4D1C]"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{playing ? t.academyPause : t.academyPlay}</span>
          </button>

          <div className="flex items-center border border-[#D8D5CC] bg-[#FAF9F6]">
            {(['idle', 'cruise', 'heavy'] as ThermalLoadLevel[]).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLoad(lvl)}
                className={`px-2.5 py-1.5 text-[11px] font-medium border-e last:border-e-0 border-[#D8D5CC] ${
                  load === lvl ? 'bg-[#0284C7] text-white' : 'text-[#1A1B1E] hover:bg-[#ECEAE3]'
                }`}
              >
                {lvl === 'idle'
                  ? isRtl
                    ? 'خمول'
                    : 'Idle'
                  : lvl === 'cruise'
                  ? isRtl
                    ? 'سير قياسي'
                    : 'Cruising'
                  : isRtl
                  ? 'حمل شاق'
                  : 'Heavy Load'}
              </button>
            ))}
          </div>
        </div>

        <span className="font-mono-tech text-[11px] text-[#5C5E64]">{loadLabel}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-8 p-3 cad-grid-bg border-b lg:border-b-0 lg:border-e border-[#D8D5CC]">
          <svg viewBox="0 0 540 280" className="w-full h-auto select-none">
            {/* Hull Roof Louvers */}
            <rect x="65" y="16" width="410" height="32" fill="#ECEAE3" stroke="#1A1B1E" strokeWidth="1.6" />
            {[100, 140, 180, 220, 260, 300, 340, 380, 420].map((x) => (
              <line key={x} x1={x} y1="22" x2={x + 14} y2="42" stroke="#5C5E64" strokeWidth="2.5" />
            ))}
            <text x="270" y="34" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1A1B1E">
              {isRtl ? 'شبكات السقف الخلفي (hull-roof)' : 'REAR DECK LOUVERS (hull-roof)'}
            </text>

            {/* Cooling Air Arrows Entering */}
            {[135, 225, 315, 405].map((x, idx) => {
              const offsetY = ((phase + idx * 0.2) % 1) * 18;
              return (
                <g key={x} stroke="#0284C7" strokeWidth="2" opacity={0.85}>
                  <line x1={x} y1={48 + offsetY} x2={x} y2={62 + offsetY} />
                  <polygon points={`${x},${67 + offsetY} ${x - 4},${60 + offsetY} ${x + 4},${60 + offsetY}`} fill="#0284C7" stroke="none" />
                </g>
              );
            })}

            {/* Overhead Radiator + Centrifugal Fan Box (cooling) */}
            <rect x="78" y="72" width="384" height="74" fill="#FAF9F6" stroke="#1A1B1E" strokeWidth="1.8" />
            <rect x="92" y="84" width="240" height="50" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
            {[115, 138, 161, 184, 207, 230, 253, 276, 299].map((x) => (
              <line key={x} x1={x} y1="86" x2={x} y2="132" stroke="#0284C7" strokeWidth="1" opacity="0.65" />
            ))}
            <text x="212" y="106" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0F172A">
              {isRtl ? 'قلب المشع العلوي (cooling)' : 'OVERHEAD RADIATOR CORE (cooling)'}
            </text>
            <text x="212" y="122" textAnchor="middle" fontSize="9" fill="#5C5E64">
              {isRtl ? 'تبادل حراري بين السائل والهواء' : 'Liquid-to-Air Heat Exchanger'}
            </text>

            {/* Centrifugal Fan Impeller */}
            <circle cx="395" cy="109" r="28" fill="#ECEAE3" stroke="#1A1B1E" strokeWidth="1.6" />
            <g transform={`rotate(${fanRot}, 395, 109)`}>
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <line
                  key={deg}
                  x1="395"
                  y1="109"
                  x2={395 + 22 * Math.cos((deg * Math.PI) / 180)}
                  y2={109 + 22 * Math.sin((deg * Math.PI) / 180)}
                  stroke="#1A1B1E"
                  strokeWidth="2.2"
                />
              ))}
            </g>
            <circle cx="395" cy="109" r="7" fill="#FF4D1C" stroke="#1A1B1E" strokeWidth="1.2" />

            {/* Hot Coolant Pipe (Engine -> Radiator) */}
            <path d="M 155 186 L 155 134" stroke={hotStroke} strokeWidth="7" fill="none" />
            <circle cx="155" cy={186 - phase * 50} r="4.5" fill="#FFFFFF" stroke={hotStroke} strokeWidth="2" />
            <text x="142" y="164" textAnchor="end" fontSize="9.5" fontWeight="600" fill={hotStroke}>
              {isRtl ? 'سائل ساخن' : 'HOT COOLANT'}
            </text>

            {/* Cooled Coolant Return Pipe (Radiator -> Engine) */}
            <path d="M 285 134 L 285 186" stroke="#0284C7" strokeWidth="7" fill="none" />
            <circle cx="285" cy={134 + phase * 50} r="4.5" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
            <text x="298" y="164" textAnchor="start" fontSize="9.5" fontWeight="600" fill="#0284C7">
              {isRtl ? 'سائل مبرد' : 'COOLED RETURN'}
            </text>

            {/* V-92S2 Engine Heat Source Block */}
            <rect x="92" y="186" width="356" height="72" fill="#ECEAE3" stroke="#1A1B1E" strokeWidth="1.8" />
            <text x="270" y="216" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1A1B1E">
              {isRtl ? 'كتلة المحرك V-92S2 وقمصان التبريد (engine)' : 'V-92S2 ENGINE BLOCK & WATER JACKETS (engine)'}
            </text>
            <text x="270" y="236" textAnchor="middle" fontSize="9.5" fill="#5C5E64">
              {isRtl
                ? 'تمتص قمصان التبريد حرارة الاحتراق وتدفعها للمشع العلوي'
                : 'Water jackets absorb combustion heat and circulate liquid upward to the radiator'}
            </text>
          </svg>
        </div>

        <div className="lg:col-span-4 p-4 flex flex-col justify-between gap-3">
          <div className="space-y-2.5">
            <div className="text-[11px] font-semibold text-[#5C5E64]">
              {t.academyComponents3D}
            </div>
            <button
              type="button"
              onClick={() => onInspect3D('cooling', { isolate: true })}
              className="w-full text-start p-2.5 border border-[#D8D5CC] bg-[#F4F3EF] hover:border-[#0284C7] transition-colors"
            >
              <div className="font-mono-tech text-[10px] text-[#0284C7]" dir="ltr">cooling</div>
              <div className="text-[12px] font-semibold text-[#1A1B1E]">
                {isRtl ? 'مجموعة التبريد والمروحة الطاردة' : 'Cooling Radiator & Centrifugal Fan'}
              </div>
            </button>

            <button
              type="button"
              onClick={() => onInspect3D('hull-roof', { xrayHull: true })}
              className="w-full text-start p-2.5 border border-[#D8D5CC] bg-[#F4F3EF] hover:border-[#1A1B1E] transition-colors"
            >
              <div className="font-mono-tech text-[10px] text-[#FF4D1C]" dir="ltr">hull-roof</div>
              <div className="text-[12px] font-semibold text-[#1A1B1E]">
                {isRtl ? 'شبكات السقف الخلفي' : 'Rear Engine Deck Louvers'}
              </div>
            </button>
          </div>

          <div className="p-2.5 border border-[#D8D5CC] bg-[#F4F3EF] text-[11px] text-[#5C5E64]">
            {isRtl
              ? 'ملاحظة توثيقية: معدل تدفق السائل ودرجات فتح الثرموستات غير موثقة وتُعرض مفاهيمياً.'
              : 'Accuracy note: Exact coolant flow rate and thermostat thresholds are not documented and are illustrated conceptually.'}
          </div>
        </div>
      </div>
    </div>
  );
};

export const LubricationSystemVisual: React.FC<Props> = ({ lang, t, onInspect3D }) => {
  const isRtl = lang === 'ar';
  const [playing, setPlaying] = useState(true);
  const [highlightFriction, setHighlightFriction] = useState(true);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      setPhase((p) => (p + dt * 0.85) % 1);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const consumers = [
    {
      x: 78,
      titleEn: 'Crank & Rod Bearings',
      titleAr: 'محامل المرفق والذراع',
      subEn: 'Hydrodynamic load cushion',
      subAr: 'غشاء ضغط يحمي المحامل',
    },
    {
      x: 196,
      titleEn: 'Piston Skirts & Liners',
      titleAr: 'جدران الأسطوانة والمكابس',
      subEn: 'Cooling & ring seal film',
      subAr: 'تزييت وتبريد وإحكام',
    },
    {
      x: 314,
      titleEn: 'Valvetrain & Cams',
      titleAr: 'الكامات وآلية الصمامات',
      subEn: 'Sliding cam contact relief',
      subAr: 'تقليل احتكاك الكامات',
    },
    {
      x: 432,
      titleEn: 'Turbocharger Shaft',
      titleAr: 'عمود الشاحن التوربيني',
      subEn: 'High-RPM thermal film',
      subAr: 'حماية الدوران السريع',
    },
  ];

  return (
    <div className="border border-[#D8D5CC] bg-[#FAF9F6]">
      <div className="p-3 border-b border-[#D8D5CC] bg-[#F4F3EF] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold border border-[#1A1B1E] bg-[#1A1B1E] text-white hover:bg-[#FF4D1C] hover:border-[#FF4D1C]"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{playing ? t.academyPause : t.academyPlay}</span>
          </button>

          <button
            type="button"
            onClick={() => setHighlightFriction((v) => !v)}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium border transition-colors ${
              highlightFriction
                ? 'border-[#FF4D1C] bg-[#FF4D1C]/10 text-[#1A1B1E]'
                : 'border-[#D8D5CC] bg-[#FAF9F6] text-[#5C5E64]'
            }`}
          >
            <Flame className="w-3.5 h-3.5 text-[#FF4D1C]" />
            <span>
              {isRtl ? 'إبراز مناطق الاحتكاك الحرجة' : 'Highlight Friction-Critical Zones'}
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => onInspect3D('engine', { isolate: true })}
          className="px-2.5 py-1 text-[11px] font-mono-tech border border-[#0284C7] text-[#0284C7] hover:bg-[#0284C7] hover:text-white"
          dir="ltr"
        >
          {t.academyInspectIn3D}: engine
        </button>
      </div>

      <div className="p-3 cad-grid-bg">
        <svg viewBox="0 0 540 275" className="w-full h-auto select-none">
          {/* Pressurized Distribution Gallery */}
          <line x1="78" y1="112" x2="432" y2="112" stroke="#D97706" strokeWidth="5" />
          {/* Rising Feed from Filter/Cooler */}
          <path d="M 190 198 L 190 156 L 255 156 L 255 112" stroke="#D97706" strokeWidth="5" fill="none" />
          {/* Animated Oil Feed Pulse */}
          <circle
            cx={190 + Math.min(65, Math.max(0, (phase * 110) - 42))}
            cy={phase < 0.38 ? 198 - (phase / 0.38) * 42 : phase < 0.72 ? 156 : 156 - ((phase - 0.72) / 0.28) * 44}
            r="4.5"
            fill="#FEF3C7"
            stroke="#D97706"
            strokeWidth="2"
          />

          {/* Consumer Branches & Gravity Return */}
          {consumers.map((c, idx) => (
            <g key={c.titleEn}>
              <line x1={c.x} y1="112" x2={c.x} y2="82" stroke="#D97706" strokeWidth="3.5" />
              <circle
                cx={c.x}
                cy={112 - ((phase + idx * 0.22) % 1) * 30}
                r="3.2"
                fill="#FEF3C7"
                stroke="#B45309"
                strokeWidth="1.5"
              />
              <rect
                x={c.x - 52}
                y="22"
                width="104"
                height="58"
                fill="#FAF9F6"
                stroke={highlightFriction ? '#FF4D1C' : '#1A1B1E'}
                strokeWidth={highlightFriction ? '2.2' : '1.4'}
              />
              {highlightFriction && (
                <circle cx={c.x + 42} cy="32" r="4" fill="#FF4D1C" />
              )}
              <text x={c.x} y="44" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1A1B1E">
                {isRtl ? c.titleAr : c.titleEn}
              </text>
              <text x={c.x} y="60" textAnchor="middle" fontSize="8" fill="#5C5E64">
                {isRtl ? c.subAr : c.subEn}
              </text>
            </g>
          ))}

          {/* Gravity Drain Return Line */}
          <path d="M 485 80 L 485 228 L 415 228" stroke="#64748B" strokeWidth="3" strokeDasharray="5 4" fill="none" />
          <text x="480" y="156" textAnchor="end" fontSize="9" fill="#5C5E64">
            {isRtl ? 'عودة بالجاذبية للحوض' : 'Gravity Drain Return'}
          </text>

          {/* Lower Oil Sump */}
          <rect x="65" y="198" width="110" height="52" fill="#ECEAE3" stroke="#1A1B1E" strokeWidth="1.6" />
          <text x="120" y="220" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1A1B1E">
            {isRtl ? 'حوض الزيت (مفاهيمي)' : 'Oil Sump (Concept)'}
          </text>
          <text x="120" y="236" textAnchor="middle" fontSize="8.5" fill="#5C5E64">
            {isRtl ? 'تخزين الزيت وتبريده' : 'Reservoir & De-aeration'}
          </text>

          {/* Pump & Filter/Cooler Conceptual Boxes */}
          <rect x="195" y="198" width="102" height="52" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.6" />
          <text x="246" y="220" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1A1B1E">
            {isRtl ? 'مضخة الزيت' : 'Oil Pump'}
          </text>
          <text x="246" y="236" textAnchor="middle" fontSize="8.5" fill="#5C5E64">
            {isRtl ? 'دفع مضغوط' : 'Pressurized Feed'}
          </text>

          <rect x="315" y="198" width="100" height="52" fill="#FAF9F6" stroke="#1A1B1E" strokeWidth="1.6" />
          <text x="365" y="220" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1A1B1E">
            {isRtl ? 'مرشح ومبرد' : 'Filter & Cooler'}
          </text>
          <text x="365" y="236" textAnchor="middle" fontSize="8.5" fill="#5C5E64">
            {isRtl ? 'تنقية وضبط حرارة' : 'Filtration & Cooling'}
          </text>
          <line x1="175" y1="224" x2="195" y2="224" stroke="#D97706" strokeWidth="3.5" />
          <line x1="297" y1="224" x2="315" y2="224" stroke="#D97706" strokeWidth="3.5" />
        </svg>
      </div>

      <div className="p-3 border-t border-[#D8D5CC] bg-[#F4F3EF] flex items-start gap-2 text-[11px] text-[#5C5E64]">
        <ShieldAlert className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
        <span>
          {isRtl
            ? 'تمثيل توضيحي/تقريبي: المسارات الداخلية للزيت، وسعة الحوض، وضغط المضخة الدقيقة في المحرك V-92S2 غير موثقة هنا وتُعرض لشرح مبدأ التزييت العام.'
            : 'Illustrative / Not Documented: Exact V-92S2 oil pump pressure, sump volume, and internal gallery routing are not documented and are represented conceptually.'}
        </span>
      </div>
    </div>
  );
};
