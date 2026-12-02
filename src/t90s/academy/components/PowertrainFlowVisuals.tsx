import React, { useEffect, useState } from 'react';
import { ArrowRight, Compass, Pause, Play, SkipForward } from 'lucide-react';
import type { TranslationDictionary } from '../../i18n';
import type { AcademyVisualMode, Language } from '../../types';

interface Props {
  visualMode: Exclude<AcademyVisualMode, 'four-stroke' | 'cooling-flow' | 'lubrication-flow'>;
  lang: Language;
  t: TranslationDictionary;
  onInspect3D: (assemblyId: string, opts?: { isolate?: boolean; xrayHull?: boolean }) => void;
}

type SteeringMode = 'straight' | 'left' | 'right';

export const PowertrainFlowVisuals: React.FC<Props> = ({
  visualMode,
  lang,
  t,
  onInspect3D,
}) => {
  const isRtl = lang === 'ar';
  const [playing, setPlaying] = useState(true);
  const [phase, setPhase] = useState(0);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [flowStage, setFlowStage] = useState(0);
  const [steeringMode, setSteeringMode] = useState<SteeringMode>('straight');
  const [reverseTrack, setReverseTrack] = useState(false);

  // Reset node selection cleanly on lesson visual mode switch
  useEffect(() => {
    setSelectedNode(null);
    setFlowStage(0);
    setPlaying(true);
  }, [visualMode]);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      setPhase((p) => (p + dt * 0.9) % 1);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  // Auto-cycle highlighted stage in complete-power-flow when playing
  useEffect(() => {
    if (visualMode !== 'complete-power-flow' || !playing) return;
    const timer = window.setInterval(() => {
      setFlowStage((s) => (s + 1) % 6);
    }, 1700);
    return () => window.clearInterval(timer);
  }, [visualMode, playing]);

  // -------------------------------------------------------------------------
  // 1. POWERPACK OVERVIEW (Lesson 01)
  // -------------------------------------------------------------------------
  if (visualMode === 'powerpack-overview') {
    const blocks = [
      {
        id: 'crew-bulkheads',
        x: 34,
        y: 50,
        w: 44,
        h: 150,
        labelEn: 'Firewall',
        labelAr: 'الحاجز الفاصل',
        noteEn: 'Armored partition separating crew fighting compartment from engine heat.',
        noteAr: 'حاجز مدرع يفصل طاقم الدبابة عن حرارة المحرك.',
      },
      {
        id: 'engine',
        x: 96,
        y: 52,
        w: 158,
        h: 146,
        labelEn: 'V-92S2 (Transverse)',
        labelAr: 'المحرك V-92S2 عرضياً',
        noteEn: '1,000 hp V-12 diesel mounted across the hull beam to shorten rear bay length.',
        noteAr: 'محرك V-12 بقدرة 1,000 حصان مثبت عرضياً لاختصار طول الحجرة.',
      },
      {
        id: 'transmission',
        x: 274,
        y: 54,
        w: 130,
        h: 142,
        labelEn: 'Planetary Gearbox & Final Drives',
        labelAr: 'ناقل الحركة والنقل النهائي',
        noteEn: 'Dual-side 7F/1R planetary transmissions driving left & right rear sprockets.',
        noteAr: 'ناقل كوكبي جانبي (7 أمام / 1 خلف) يدير العجلات المسننة الخلفية.',
      },
      {
        id: 'hull-rear-equipment',
        x: 422,
        y: 66,
        w: 76,
        h: 118,
        labelEn: 'Rear Fuel Drums (200L)',
        labelAr: 'براميل الوقود الخلفية',
        noteEn: 'External supplementary fuel drums mounted aft of the armor transom.',
        noteAr: 'براميل وقود إضافية خارجية مثبتة في مؤخرة البدن.',
      },
    ];
    const activeBlock = blocks.find((b) => b.id === selectedNode) ?? blocks[1];

    return (
      <div className="border border-[#D8D5CC] bg-[#FAF9F6]">
        <div className="p-3 cad-grid-bg border-b border-[#D8D5CC]">
          <svg viewBox="0 0 530 250" className="w-full h-auto select-none">
            {/* Hull Perimeter */}
            <rect x="20" y="34" width="490" height="182" fill="#F4F3EF" stroke="#1A1B1E" strokeWidth="1.8" />
            <text x="34" y="25" fontSize="10" fontWeight="700" fill="#5C5E64">
              {isRtl ? '← مقدمة الدبابة (طاقم القتال)' : '← FRONT HULL (CREW COMPARTMENT)'}
            </text>
            <text x="496" y="25" textAnchor="end" fontSize="10" fontWeight="700" fill="#5C5E64">
              {isRtl ? 'مؤخرة البدن →' : 'REAR TRANSOM →'}
            </text>

            {/* Sprockets Top/Bottom */}
            <rect x="316" y="16" width="48" height="16" fill="#1A1B1E" />
            <rect x="316" y="218" width="48" height="16" fill="#1A1B1E" />
            <text x="340" y="12" textAnchor="middle" fontSize="8.5" fill="#0284C7" fontWeight="700">
              {isRtl ? 'المسنن الأيسر (+X)' : 'LEFT SPROCKET'}
            </text>
            <text x="340" y="246" textAnchor="middle" fontSize="8.5" fill="#0284C7" fontWeight="700">
              {isRtl ? 'المسنن الأيمن (-X)' : 'RIGHT SPROCKET'}
            </text>

            {/* Clickable Rear Compartment Blocks */}
            {blocks.map((b) => {
              const isSel = activeBlock.id === b.id;
              return (
                <g key={b.id} className="cursor-pointer" onClick={() => setSelectedNode(b.id)}>
                  <rect
                    x={b.x}
                    y={b.y}
                    width={b.w}
                    height={b.h}
                    fill={isSel ? '#1A1B1E' : '#FAF9F6'}
                    stroke={isSel ? '#FF4D1C' : '#1A1B1E'}
                    strokeWidth={isSel ? '2.4' : '1.4'}
                  />
                  <text
                    x={b.x + b.w / 2}
                    y={b.y + b.h / 2 - 4}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fill={isSel ? '#FFFFFF' : '#1A1B1E'}
                  >
                    {isRtl ? b.labelAr : b.labelEn}
                  </text>
                  <text
                    x={b.x + b.w / 2}
                    y={b.y + b.h / 2 + 12}
                    textAnchor="middle"
                    fontSize="8.5"
                    fill={isSel ? '#FF4D1C' : '#0284C7'}
                    fontFamily="monospace"
                  >
                    {b.id}
                  </text>
                </g>
              );
            })}

            {/* Coupling Arrows */}
            <line x1="254" y1="125" x2="274" y2="125" stroke="#FF4D1C" strokeWidth="3" />
            <line x1="340" y1="54" x2="340" y2="32" stroke="#0284C7" strokeWidth="2.5" />
            <line x1="340" y1="196" x2="340" y2="218" stroke="#0284C7" strokeWidth="2.5" />
          </svg>
        </div>

        <div className="p-3.5 flex flex-wrap items-center justify-between gap-3 bg-[#FAF9F6]">
          <div className="min-w-0 flex-1">
            <div className="text-[12px] font-semibold text-[#1A1B1E]">
              {isRtl ? activeBlock.labelAr : activeBlock.labelEn}
            </div>
            <p className="text-[12px] text-[#5C5E64]">
              {isRtl ? activeBlock.noteAr : activeBlock.noteEn}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onInspect3D(activeBlock.id, { xrayHull: true })}
            className="px-3 py-1.5 text-[11px] font-semibold border border-[#1A1B1E] bg-[#1A1B1E] text-white hover:bg-[#FF4D1C] hover:border-[#FF4D1C] shrink-0"
          >
            {t.academyXrayHullIn3D}
          </button>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // 2. V-12 ARCHITECTURE (Lesson 02)
  // -------------------------------------------------------------------------
  if (visualMode === 'v12-architecture') {
    const parts = [
      {
        key: 'banks',
        nameEn: '60° V-12 Cylinder Banks',
        nameAr: 'صفي الأسطوانات بزاوية 60°',
        descEn: 'Two banks of 6 cylinders angled at 60° share one crankcase, cutting longitudinal length in half.',
        descAr: 'صفان من 6 أسطوانات بزاوية 60° يتشاركان علبة مرفق واحدة لتقليص طول المحرك.',
      },
      {
        key: 'heads',
        nameEn: 'Cylinder Heads & Valve Covers',
        nameAr: 'رؤوس الأسطوانات وأغطية الصمامات',
        descEn: 'Seal combustion chambers, support intake/exhaust valves, and house fuel injectors.',
        descAr: 'تغلق غرف الاحتراق وتحمل صمامات السحب والعادم وحاقنات الوقود.',
      },
      {
        key: 'crank',
        nameEn: 'Crankcase & Crankshaft',
        nameAr: 'علبة وعمود المرفق',
        descEn: 'Converts reciprocating piston strokes into smooth rotational torque delivered to the gearbox.',
        descAr: 'يحوّل الحركة الترددية للمكابس إلى عزم دوران منتظم ينتقل لناقل الحركة.',
      },
      {
        key: 'turbo',
        nameEn: 'Centrifugal Turbocharger',
        nameAr: 'الشاحن التوربيني الطارد',
        descEn: 'Driven by exhaust gas flow to pack denser compressed air into the 12 cylinders.',
        descAr: 'يدار بغازات العادم لضغط كمية أكبر من الهواء داخل الأسطوانات الـ 12.',
      },
    ];
    const activePart = parts.find((p) => p.key === selectedNode) ?? parts[0];

    return (
      <div className="border border-[#D8D5CC] bg-[#FAF9F6]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-3 cad-grid-bg border-b lg:border-b-0 lg:border-e border-[#D8D5CC] flex items-center justify-center">
            <svg viewBox="0 0 380 260" className="w-full max-w-[380px] h-auto select-none">
              {/* 60 deg V Angle Arc */}
              <path d="M 164 115 A 55 55 0 0 1 216 115" fill="none" stroke="#FF4D1C" strokeWidth="1.8" strokeDasharray="3 2" />
              <text x="190" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FF4D1C">60° V-12</text>

              {/* Left Bank (6 cyl) */}
              <g transform="rotate(-30, 190, 178)" className="cursor-pointer" onClick={() => setSelectedNode('banks')}>
                <rect
                  x="136"
                  y="74"
                  width="46"
                  height="96"
                  fill={activePart.key === 'banks' ? '#1A1B1E' : '#ECEAE3'}
                  stroke="#1A1B1E"
                  strokeWidth="1.8"
                />
                <rect
                  x="133"
                  y="56"
                  width="52"
                  height="18"
                  fill={activePart.key === 'heads' ? '#0284C7' : '#D1D5DB'}
                  stroke="#1A1B1E"
                  strokeWidth="1.6"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedNode('heads');
                  }}
                />
              </g>

              {/* Right Bank (6 cyl) */}
              <g transform="rotate(30, 190, 178)" className="cursor-pointer" onClick={() => setSelectedNode('banks')}>
                <rect
                  x="198"
                  y="74"
                  width="46"
                  height="96"
                  fill={activePart.key === 'banks' ? '#1A1B1E' : '#ECEAE3'}
                  stroke="#1A1B1E"
                  strokeWidth="1.8"
                />
                <rect
                  x="195"
                  y="56"
                  width="52"
                  height="18"
                  fill={activePart.key === 'heads' ? '#0284C7' : '#D1D5DB'}
                  stroke="#1A1B1E"
                  strokeWidth="1.6"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedNode('heads');
                  }}
                />
              </g>

              {/* Crankcase & Crankshaft */}
              <g className="cursor-pointer" onClick={() => setSelectedNode('crank')}>
                <rect
                  x="134"
                  y="168"
                  width="112"
                  height="64"
                  fill={activePart.key === 'crank' ? '#1A1B1E' : '#D8D5CC'}
                  stroke="#1A1B1E"
                  strokeWidth="1.8"
                />
                <circle cx="190" cy="198" r="18" fill="#FAF9F6" stroke="#FF4D1C" strokeWidth="2.5" />
                <text x="190" y="201" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#1A1B1E">CRANK</text>
              </g>

              {/* Side Turbocharger */}
              <g className="cursor-pointer" onClick={() => setSelectedNode('turbo')}>
                <circle
                  cx="312"
                  cy="146"
                  r="26"
                  fill={activePart.key === 'turbo' ? '#FF4D1C' : '#FAF9F6'}
                  stroke="#1A1B1E"
                  strokeWidth="1.8"
                />
                <text
                  x="312"
                  y="149"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  fill={activePart.key === 'turbo' ? '#FFFFFF' : '#1A1B1E'}
                >
                  TURBO
                </text>
              </g>
            </svg>
          </div>

          <div className="lg:col-span-5 p-4 flex flex-col justify-between gap-3">
            <div className="space-y-1.5">
              {parts.map((p) => (
                <button
                  key={p.key}
                  type="button"
                  onClick={() => setSelectedNode(p.key)}
                  className={`w-full text-start px-3 py-2 border text-[12px] transition-colors ${
                    activePart.key === p.key
                      ? 'border-[#FF4D1C] bg-[#1A1B1E] text-white'
                      : 'border-[#D8D5CC] bg-[#F4F3EF] text-[#1A1B1E] hover:border-[#1A1B1E]'
                  }`}
                >
                  <div className="font-semibold">{isRtl ? p.nameAr : p.nameEn}</div>
                </button>
              ))}
            </div>
            <div className="p-3 border border-[#D8D5CC] bg-[#F4F3EF]">
              <p className="text-[12px] text-[#1A1B1E] mb-2">
                {isRtl ? activePart.descAr : activePart.descEn}
              </p>
              <button
                type="button"
                onClick={() => onInspect3D('engine', { isolate: true })}
                className="px-2.5 py-1 text-[11px] font-semibold border border-[#0284C7] text-[#0284C7] hover:bg-[#0284C7] hover:text-white"
              >
                {t.academyInspectIn3D}: engine
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // 3. AIR INTAKE & TURBOCHARGING (Lesson 04)
  // -------------------------------------------------------------------------
  if (visualMode === 'air-turbo') {
    const rot = phase * 360;
    return (
      <div className="border border-[#D8D5CC] bg-[#FAF9F6]">
        <div className="p-2.5 border-b border-[#D8D5CC] bg-[#F4F3EF] flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold border border-[#1A1B1E] bg-[#1A1B1E] text-white hover:bg-[#FF4D1C] hover:border-[#FF4D1C]"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{playing ? t.academyPause : t.academyPlay}</span>
          </button>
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
          <svg viewBox="0 0 540 245" className="w-full h-auto select-none">
            {/* Air Filter Box */}
            <rect x="24" y="34" width="112" height="60" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.6" />
            <text x="80" y="60" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1A1B1E">
              {isRtl ? 'منقي الهواء' : 'AIR FILTER'}
            </text>
            <text x="80" y="76" textAnchor="middle" fontSize="8.5" fill="#5C5E64">
              {isRtl ? 'تنقية الغبار' : 'Dust Filtration'}
            </text>

            {/* Cold Intake Flow Arrow */}
            <line x1="136" y1="64" x2="210" y2="64" stroke="#0284C7" strokeWidth="5" />
            <circle cx={136 + phase * 72} cy="64" r="4" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />

            {/* Turbocharger Compressor Wheel (Cold) */}
            <circle cx="242" cy="64" r="30" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.8" />
            <g transform={`rotate(${rot}, 242, 64)`}>
              {[0, 60, 120, 180, 240, 300].map((d) => (
                <line
                  key={d}
                  x1="242"
                  y1="64"
                  x2={242 + 22 * Math.cos((d * Math.PI) / 180)}
                  y2={64 + 22 * Math.sin((d * Math.PI) / 180)}
                  stroke="#0F172A"
                  strokeWidth="2"
                />
              ))}
            </g>
            <text x="242" y="106" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0284C7">
              {isRtl ? 'الضاغط (بارد)' : 'COMPRESSOR'}
            </text>

            {/* Shared High-Speed Turbo Shaft */}
            <line x1="242" y1="94" x2="242" y2="152" stroke="#1A1B1E" strokeWidth="5" />

            {/* Turbocharger Turbine Wheel (Hot Exhaust) */}
            <circle cx="242" cy="182" r="30" fill="#FED7AA" stroke="#FF4D1C" strokeWidth="1.8" />
            <g transform={`rotate(${rot}, 242, 182)`}>
              {[0, 60, 120, 180, 240, 300].map((d) => (
                <line
                  key={d}
                  x1="242"
                  y1="182"
                  x2={242 + 22 * Math.cos((d * Math.PI) / 180)}
                  y2={182 + 22 * Math.sin((d * Math.PI) / 180)}
                  stroke="#9A3412"
                  strokeWidth="2"
                />
              ))}
            </g>
            <text x="242" y="228" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FF4D1C">
              {isRtl ? 'التوربينة (عادم)' : 'EXHAUST TURBINE'}
            </text>

            {/* Boosted Air to Engine */}
            <path d="M 272 64 L 352 64 L 352 94" stroke="#0284C7" strokeWidth="6" fill="none" />
            <circle cx={272 + phase * 80} cy="64" r="4" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
            <text x="312" y="52" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0284C7">
              {isRtl ? 'هواء مضغوط' : 'BOOSTED AIR'}
            </text>

            {/* V-92S2 Combustion Cylinders */}
            <rect x="330" y="94" width="180" height="72" fill="#ECEAE3" stroke="#1A1B1E" strokeWidth="1.8" />
            <text x="420" y="126" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1A1B1E">
              {isRtl ? 'أسطوانات المحرك V-92S2' : 'V-92S2 CYLINDERS (x12)'}
            </text>
            <text x="420" y="144" textAnchor="middle" fontSize="9" fill="#5C5E64">
              {isRtl ? 'أكسجين أكثف ← قدرة أعلى' : 'Higher Air Density -> Higher Power'}
            </text>

            {/* Exhaust Gas Driving Turbine */}
            <path d="M 352 166 L 352 182 L 272 182" stroke="#FF4D1C" strokeWidth="5.5" fill="none" />
            <circle cx={352 - phase * 80} cy="182" r="4" fill="#FEF3C7" stroke="#FF4D1C" strokeWidth="2" />
            <text x="316" y="198" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FF4D1C">
              {isRtl ? 'طاقة العادم' : 'EXHAUST ENERGY'}
            </text>

            {/* Exhaust Exit */}
            <line x1="212" y1="182" x2="36" y2="182" stroke="#4B5563" strokeWidth="5" />
            <polygon points="28,182 40,176 40,188" fill="#4B5563" />
            <text x="115" y="172" textAnchor="middle" fontSize="9" fontWeight="700" fill="#4B5563">
              {isRtl ? 'إلى مخرج العادم الأيسر' : 'TO LEFT HULL EXHAUST'}
            </text>
          </svg>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // 4. EXHAUST PATH (Lesson 07)
  // -------------------------------------------------------------------------
  if (visualMode === 'exhaust-path') {
    return (
      <div className="border border-[#D8D5CC] bg-[#FAF9F6]">
        <div className="p-2.5 border-b border-[#D8D5CC] bg-[#F4F3EF] flex items-center justify-between gap-2">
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
            onClick={() => onInspect3D('engine', { xrayHull: true })}
            className="px-2.5 py-1 text-[11px] font-semibold border border-[#0284C7] text-[#0284C7] hover:bg-[#0284C7] hover:text-white"
          >
            {t.academyXrayHullIn3D}
          </button>
        </div>

        <div className="p-3 cad-grid-bg">
          <svg viewBox="0 0 540 230" className="w-full h-auto select-none">
            {/* Hull Exhaust Port on Left Side */}
            <rect x="24" y="54" width="66" height="122" fill="#ECEAE3" stroke="#1A1B1E" strokeWidth="1.8" />
            <text x="57" y="108" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1A1B1E">
              {isRtl ? 'مخرج العادم' : 'LEFT-SIDE'}
            </text>
            <text x="57" y="123" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FF4D1C">
              {isRtl ? 'الجانب الأيسر' : 'HULL OUTLET'}
            </text>

            {/* Armored Exhaust Collector Duct */}
            <line x1="205" y1="115" x2="90" y2="115" stroke="#4B5563" strokeWidth="12" />
            <circle cx={205 - phase * 115} cy="115" r="4.5" fill="#FF4D1C" />

            {/* Turbine Housing */}
            <rect x="205" y="82" width="102" height="66" fill="#FED7AA" stroke="#FF4D1C" strokeWidth="1.8" />
            <text x="256" y="112" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1A1B1E">
              {isRtl ? 'توربينة الشاحن' : 'TURBO TURBINE'}
            </text>
            <text x="256" y="128" textAnchor="middle" fontSize="8.5" fill="#9A3412">
              {isRtl ? 'استخلاص الطاقة' : 'Gas Expansion'}
            </text>

            {/* Left & Right Manifold Branches */}
            <path d="M 380 68 L 307 104" stroke="#FF4D1C" strokeWidth="5.5" />
            <path d="M 380 162 L 307 126" stroke="#FF4D1C" strokeWidth="5.5" />
            <circle cx={380 - phase * 70} cy={68 + phase * 35} r="4" fill="#FEF3C7" stroke="#FF4D1C" strokeWidth="1.5" />
            <circle cx={380 - phase * 70} cy={162 - phase * 35} r="4" fill="#FEF3C7" stroke="#FF4D1C" strokeWidth="1.5" />

            <rect x="380" y="38" width="134" height="58" fill="#FAF9F6" stroke="#1A1B1E" strokeWidth="1.6" />
            <text x="447" y="70" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1A1B1E">
              {isRtl ? 'مجمع العادم (صف 1)' : 'EXHAUST MANIFOLD (BANK A)'}
            </text>
            <rect x="380" y="134" width="134" height="58" fill="#FAF9F6" stroke="#1A1B1E" strokeWidth="1.6" />
            <text x="447" y="166" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1A1B1E">
              {isRtl ? 'مجمع العادم (صف 2)' : 'EXHAUST MANIFOLD (BANK B)'}
            </text>

            {/* Plume */}
            <path d="M 22 105 C 8 100, 8 128, 22 125" stroke="#6B7280" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
          </svg>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // 5. TRANSMISSION PLANETARY ARCHITECTURE (Lesson 08)
  // -------------------------------------------------------------------------
  if (visualMode === 'transmission-planetary') {
    const sunRot = phase * 360;
    const planetOrbit = steeringMode === 'straight' ? phase * 160 : phase * 240;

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
            <div className="flex border border-[#D8D5CC] bg-[#FAF9F6]">
              <button
                type="button"
                onClick={() => setSteeringMode('straight')}
                className={`px-2.5 py-1 text-[11px] font-medium border-e border-[#D8D5CC] ${
                  steeringMode === 'straight' ? 'bg-[#0284C7] text-white' : 'text-[#1A1B1E]'
                }`}
              >
                {isRtl ? 'سير مستقيم' : 'Straight Drive'}
              </button>
              <button
                type="button"
                onClick={() => setSteeringMode('left')}
                className={`px-2.5 py-1 text-[11px] font-medium ${
                  steeringMode === 'left' ? 'bg-[#FF4D1C] text-white' : 'text-[#1A1B1E]'
                }`}
              >
                {isRtl ? 'تفاضل توجيه' : 'Steering Differential'}
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onInspect3D('transmission', { isolate: true })}
            className="px-2.5 py-1 text-[11px] font-mono-tech border border-[#0284C7] text-[#0284C7] hover:bg-[#0284C7] hover:text-white"
            dir="ltr"
          >
            {t.academyInspectIn3D}: transmission
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Conceptual Planetary Gearset */}
          <div className="lg:col-span-5 p-3 cad-grid-bg border-b lg:border-b-0 lg:border-e border-[#D8D5CC] flex flex-col items-center justify-center">
            <svg viewBox="0 0 220 215" className="w-full max-w-[220px] h-auto select-none">
              <circle cx="110" cy="100" r="78" fill="#ECEAE3" stroke="#1A1B1E" strokeWidth="6" strokeDasharray="7 4" />
              <circle cx="110" cy="100" r="68" fill="#FAF9F6" stroke="#B8B4A8" strokeWidth="1" />
              {/* Planets orbiting */}
              <g transform={`rotate(${planetOrbit}, 110, 100)`}>
                {[0, 120, 240].map((deg) => {
                  const px = 110 + 44 * Math.cos((deg * Math.PI) / 180);
                  const py = 100 + 44 * Math.sin((deg * Math.PI) / 180);
                  return (
                    <g key={deg}>
                      <circle cx={px} cy={py} r="17" fill="#0284C7" fillOpacity="0.2" stroke="#0284C7" strokeWidth="2" />
                      <circle cx={px} cy={py} r="4" fill="#0284C7" />
                    </g>
                  );
                })}
              </g>
              {/* Sun Gear */}
              <g transform={`rotate(${sunRot}, 110, 100)`}>
                <circle cx="110" cy="100" r="24" fill="#FF4D1C" fillOpacity="0.2" stroke="#FF4D1C" strokeWidth="2.4" />
                <line x1="92" y1="100" x2="128" y2="100" stroke="#FF4D1C" strokeWidth="2" />
                <line x1="110" y1="82" x2="110" y2="118" stroke="#FF4D1C" strokeWidth="2" />
              </g>
              <text x="110" y="200" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1A1B1E">
                {isRtl ? 'ترس شمس · كواكب · حلقة خارجية' : 'SUN · PLANET CARRIER · RING GEAR'}
              </text>
            </svg>
          </div>

          {/* Right: Dual-Side Gearbox Flow */}
          <div className="lg:col-span-7 p-3 cad-grid-bg flex flex-col justify-center">
            <svg viewBox="0 0 360 215" className="w-full h-auto select-none">
              <rect x="115" y="14" width="130" height="36" fill="#1A1B1E" />
              <text x="180" y="36" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">
                {isRtl ? 'خرج المحرك V-92S2' : 'V-92S2 INPUT SHAFT'}
              </text>
              <line x1="180" y1="50" x2="180" y2="82" stroke="#FF4D1C" strokeWidth="4" />
              <line x1="92" y1="82" x2="268" y2="82" stroke="#1A1B1E" strokeWidth="4" />

              {/* Left Side Gearbox */}
              <rect x="26" y="82" width="124" height="58" fill="#FAF9F6" stroke="#1A1B1E" strokeWidth="1.6" />
              <text x="88" y="106" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1A1B1E">
                {isRtl ? 'ناقل جانبي أيسر' : 'LEFT PLANETARY BOX'}
              </text>
              <text x="88" y="122" textAnchor="middle" fontSize="8.5" fill="#0284C7">
                {steeringMode === 'left'
                  ? isRtl ? 'سرعة مخفضة (توجيه)' : 'Reduced Ratio (Turn)'
                  : '7F / 1R'}
              </text>

              {/* Right Side Gearbox */}
              <rect x="210" y="82" width="124" height="58" fill="#FAF9F6" stroke="#1A1B1E" strokeWidth="1.6" />
              <text x="272" y="106" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1A1B1E">
                {isRtl ? 'ناقل جانبي أيمن' : 'RIGHT PLANETARY BOX'}
              </text>
              <text x="272" y="122" textAnchor="middle" fontSize="8.5" fill="#0284C7">
                {steeringMode === 'left'
                  ? isRtl ? 'سرعة كاملة' : 'Full Ratio'
                  : '7F / 1R'}
              </text>

              {/* Final Drives */}
              <line x1="88" y1="140" x2="88" y2="164" stroke="#0284C7" strokeWidth="4" />
              <line x1="272" y1="140" x2="272" y2="164" stroke="#0284C7" strokeWidth="4" />
              <rect x="26" y="164" width="124" height="36" fill="#ECEAE3" stroke="#0284C7" strokeWidth="1.6" />
              <text x="88" y="186" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1A1B1E">
                {isRtl ? 'نقل نهائي أيسر' : 'LEFT FINAL DRIVE'}
              </text>
              <rect x="210" y="164" width="124" height="36" fill="#ECEAE3" stroke="#0284C7" strokeWidth="1.6" />
              <text x="272" y="186" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1A1B1E">
                {isRtl ? 'نقل نهائي أيمن' : 'RIGHT FINAL DRIVE'}
              </text>
            </svg>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // 6. TRACK ENGAGEMENT (Lesson 09)
  // -------------------------------------------------------------------------
  if (visualMode === 'track-engagement') {
    const dir = reverseTrack ? -1 : 1;
    const wheelRot = phase * 360 * dir;
    const trackShift = (phase * 36 * dir + 36) % 36;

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
              onClick={() => setReverseTrack((r) => !r)}
              className="px-2.5 py-1 text-[11px] font-medium border border-[#D8D5CC] bg-[#FAF9F6] hover:border-[#1A1B1E]"
            >
              {reverseTrack
                ? isRtl ? 'الاتجاه: للخلف' : 'Direction: Reverse'
                : isRtl ? 'الاتجاه: للأمام' : 'Direction: Forward'}
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onInspect3D('track-assemblies', { isolate: true })}
              className="px-2 py-1 text-[11px] font-mono-tech border border-[#0284C7] text-[#0284C7] hover:bg-[#0284C7] hover:text-white"
              dir="ltr"
            >
              track-assemblies
            </button>
            <button
              type="button"
              onClick={() => onInspect3D('road-wheels-right', { isolate: true })}
              className="px-2 py-1 text-[11px] font-mono-tech border border-[#0284C7] text-[#0284C7] hover:bg-[#0284C7] hover:text-white"
              dir="ltr"
            >
              road-wheels-right
            </button>
          </div>
        </div>

        <div className="p-3 cad-grid-bg">
          <svg viewBox="0 0 540 220" className="w-full h-auto select-none">
            {/* Hull Motion Arrow */}
            <text x="270" y="24" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1A1B1E">
              {reverseTrack
                ? isRtl ? 'اندفاع الدبابة للخلف ←' : 'HULL MOTION: REVERSE →'
                : isRtl ? '→ اندفاع الدبابة للأمام' : '← HULL MOTION: FORWARD'}
            </text>

            {/* Continuous Track Loop */}
            <rect
              x="54"
              y="102"
              width="430"
              height="74"
              rx="34"
              fill="none"
              stroke="#1A1B1E"
              strokeWidth="8"
            />
            {/* Moving Track Pad Links */}
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => {
              const lx = 70 + ((i * 36 - trackShift + 432) % 404);
              return (
                <g key={i}>
                  <rect x={lx} y="97" width="12" height="10" fill="#FF4D1C" />
                  <rect x={474 - (lx - 70)} y="171" width="12" height="10" fill="#FF4D1C" />
                </g>
              );
            })}

            {/* Front Idler Wheel (Left side of diagram) */}
            <circle cx="88" cy="134" r="24" fill="#ECEAE3" stroke="#1A1B1E" strokeWidth="2.2" />
            <g transform={`rotate(${wheelRot}, 88, 134)`}>
              <line x1="68" y1="134" x2="108" y2="134" stroke="#1A1B1E" strokeWidth="2" />
              <line x1="88" y1="114" x2="88" y2="154" stroke="#1A1B1E" strokeWidth="2" />
            </g>
            <text x="88" y="86" textAnchor="middle" fontSize="9" fontWeight="700" fill="#5C5E64">
              {isRtl ? 'عجلة التوجيه' : 'IDLER WHEEL'}
            </text>

            {/* Road Wheels (6 Dual Wheels conceptual) */}
            {[155, 205, 255, 305, 355, 405].map((wx, i) => (
              <g key={wx}>
                <circle cx={wx} cy="146" r="21" fill="#D8D5CC" stroke="#1A1B1E" strokeWidth="1.8" />
                <g transform={`rotate(${wheelRot}, ${wx}, 146)`}>
                  <line x1={wx - 12} y1="146" x2={wx + 12} y2="146" stroke="#1A1B1E" strokeWidth="1.6" />
                </g>
                {i === 2 && (
                  <text x={wx} y="202" textAnchor="middle" fontSize="9" fontWeight="700" fill="#1A1B1E">
                    {isRtl ? 'عجلات السير (6 لكل جانب)' : 'ROAD WHEELS (6 PER SIDE)'}
                  </text>
                )}
              </g>
            ))}

            {/* Rear Toothed Drive Sprocket */}
            <circle cx="452" cy="136" r="28" fill="#FEF3C7" stroke="#FF4D1C" strokeWidth="2.6" />
            <g transform={`rotate(${wheelRot}, 452, 136)`}>
              {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg) => (
                <line
                  key={deg}
                  x1={452 + 24 * Math.cos((deg * Math.PI) / 180)}
                  y1={136 + 24 * Math.sin((deg * Math.PI) / 180)}
                  x2={452 + 32 * Math.cos((deg * Math.PI) / 180)}
                  y2={136 + 32 * Math.sin((deg * Math.PI) / 180)}
                  stroke="#FF4D1C"
                  strokeWidth="3"
                />
              ))}
            </g>
            <text x="452" y="86" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FF4D1C">
              {isRtl ? 'المسنن الدافع' : 'DRIVE SPROCKET'}
            </text>
          </svg>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // 7. COMPLETE ENGINE-TO-TRACK POWER FLOW (Lesson 10)
  // -------------------------------------------------------------------------
  const stages = [
    {
      index: 0,
      id: 'engine',
      titleEn: '1. Engine (V-92S2)',
      titleAr: '1. المحرك (V-92S2)',
      descEn: 'Generates mechanical crankshaft torque (~1,000 hp @ 2,000 rpm) via 4-stroke V-12 diesel combustion.',
      descAr: 'يولّد عزم الدوران (~1,000 حصان عند 2,000 د/د) عبر احتراق الديزل رباعي الأشواط.',
    },
    {
      index: 1,
      id: 'transmission',
      titleEn: '2. Transmission',
      titleAr: '2. ناقل الحركة الكوكبي',
      descEn: 'Adapts speed/torque across 7 forward and 1 reverse planetary gear ratios and splits torque laterally.',
      descAr: 'يعدل السرعة والعزم عبر 7 تروس أمامية وترس خلفي ويقسم العزم للجانبين.',
    },
    {
      index: 2,
      id: 'transmission',
      titleEn: '3. Final Drives',
      titleAr: '3. التروس النهائية',
      descEn: 'Applies final torque multiplication at the rear left and right hull exit flanges.',
      descAr: 'يضاعف العزم النهائي عند مخارج المحاور الخلفية اليسرى واليمنى للبدن.',
    },
    {
      index: 3,
      id: 'running-gear-left',
      titleEn: '4. Drive Sprockets',
      titleAr: '4. العجلات المسننة الدافعة',
      descEn: 'Toothed rear sprockets on left and right sides positively engage track shoe end-connectors.',
      descAr: 'تتعاشق الأسنان الخلفية على الجانبين ميكانيكياً مع حلقات الجنزير.',
    },
    {
      index: 4,
      id: 'track-assemblies',
      titleEn: '5. Tracks',
      titleAr: '5. الجنازير',
      descEn: 'Continuous steel-and-rubber-bushed track loops lay down a high-traction ground bridge.',
      descAr: 'تشكل حلقات الجنزير مساراً مستمراً عالي التماسك لتوزيع الوزن ونقل الدفع للأرض.',
    },
    {
      index: 5,
      id: 'running-gear-right',
      titleEn: '6. Vehicle Movement',
      titleAr: '6. حركة الدبابة',
      descEn: 'Equal sprocket speed drives the tank straight; asymmetric left/right gearing turns the hull smoothly.',
      descAr: 'تساوي سرعة الجانبين يدفع الدبابة باستقامة؛ وتفاوتهما عبر التفاضل ينفذ الالتفاف.',
    },
  ];
  const activeFlow = stages[flowStage] ?? stages[0];

  const leftSpeed = steeringMode === 'left' ? 0.55 : 1.0;
  const rightSpeed = steeringMode === 'right' ? 0.55 : 1.0;

  return (
    <div className="border border-[#D8D5CC] bg-[#FAF9F6]">
      {/* Controls */}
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
            onClick={() => {
              setPlaying(false);
              setFlowStage((s) => (s + 1) % 6);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium border border-[#D8D5CC] bg-[#FAF9F6] hover:border-[#1A1B1E]"
          >
            <SkipForward className="w-3.5 h-3.5 text-[#FF4D1C]" />
            <span>{t.academyNextStage}</span>
          </button>
        </div>

        <div className="flex items-center gap-1 border border-[#D8D5CC] bg-[#FAF9F6]">
          <Compass className="w-3.5 h-3.5 text-[#0284C7] ms-2" />
          {(['straight', 'left', 'right'] as SteeringMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setSteeringMode(mode)}
              className={`px-2.5 py-1.5 text-[11px] font-medium border-s border-[#D8D5CC] ${
                steeringMode === mode ? 'bg-[#0284C7] text-white' : 'text-[#1A1B1E] hover:bg-[#ECEAE3]'
              }`}
            >
              {mode === 'straight'
                ? isRtl ? 'مستقيم' : 'Straight'
                : mode === 'left'
                ? isRtl ? 'التفاف يسار' : 'Left Turn'
                : isRtl ? 'التفاف يمين' : 'Right Turn'}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive 6-Stage Kinematic Sequence */}
      <div className="p-3 border-b border-[#D8D5CC] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5 bg-[#FAF9F6]">
        {stages.map((st, idx) => {
          const active = idx === flowStage;
          return (
            <button
              key={st.titleEn}
              type="button"
              onClick={() => {
                setPlaying(false);
                setFlowStage(idx);
              }}
              className={`p-2 text-start border transition-colors ${
                active
                  ? 'border-[#FF4D1C] bg-[#1A1B1E] text-white'
                  : 'border-[#D8D5CC] bg-[#F4F3EF] text-[#1A1B1E] hover:border-[#1A1B1E]'
              }`}
            >
              <div className="text-[11px] font-semibold leading-tight flex items-center justify-between gap-1">
                <span>{isRtl ? st.titleAr : st.titleEn}</span>
                {idx < 5 && <ArrowRight className={`w-3 h-3 shrink-0 opacity-60 ${isRtl ? 'rotate-180' : ''}`} />}
              </div>
            </button>
          );
        })}
      </div>

      {/* Animated Kinematic Diagram */}
      <div className="p-3 cad-grid-bg border-b border-[#D8D5CC]">
        <svg viewBox="0 0 560 220" className="w-full h-auto select-none">
          {/* Left Track & Sprocket */}
          <rect x="34" y="24" width="490" height="32" fill="#ECEAE3" stroke={flowStage >= 4 ? '#FF4D1C' : '#1A1B1E'} strokeWidth="2" />
          <circle cx={490 - ((phase * leftSpeed * 440) % 440)} cy="40" r="5" fill="#0284C7" />
          <text x="278" y="44" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1A1B1E">
            {isRtl ? `الجنزير الأيسر · السرعة ${Math.round(leftSpeed * 100)}%` : `LEFT TRACK · DRIVE ${Math.round(leftSpeed * 100)}%`}
          </text>

          {/* Right Track & Sprocket */}
          <rect x="34" y="164" width="490" height="32" fill="#ECEAE3" stroke={flowStage >= 4 ? '#FF4D1C' : '#1A1B1E'} strokeWidth="2" />
          <circle cx={490 - ((phase * rightSpeed * 440) % 440)} cy="180" r="5" fill="#0284C7" />
          <text x="278" y="184" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1A1B1E">
            {isRtl ? `الجنزير الأيمن · السرعة ${Math.round(rightSpeed * 100)}%` : `RIGHT TRACK · DRIVE ${Math.round(rightSpeed * 100)}%`}
          </text>

          {/* Center Engine -> Transmission -> Final Drives -> Sprockets */}
          <rect
            x="48"
            y="84"
            width="124"
            height="52"
            fill={flowStage === 0 ? '#1A1B1E' : '#FAF9F6'}
            stroke={flowStage === 0 ? '#FF4D1C' : '#1A1B1E'}
            strokeWidth="2"
          />
          <text x="110" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill={flowStage === 0 ? '#FFFFFF' : '#1A1B1E'}>
            {isRtl ? 'المحرك V-92S2' : 'V-92S2 ENGINE'}
          </text>

          <line x1="172" y1="110" x2="212" y2="110" stroke="#FF4D1C" strokeWidth="4.5" />
          <circle cx={172 + phase * 40} cy="110" r="4" fill="#FEF3C7" stroke="#FF4D1C" strokeWidth="1.5" />

          <rect
            x="212"
            y="84"
            width="136"
            height="52"
            fill={flowStage === 1 ? '#1A1B1E' : '#FAF9F6'}
            stroke={flowStage === 1 ? '#FF4D1C' : '#1A1B1E'}
            strokeWidth="2"
          />
          <text x="280" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill={flowStage === 1 ? '#FFFFFF' : '#1A1B1E'}>
            {isRtl ? 'ناقل الحركة' : 'TRANSMISSION'}
          </text>

          <line x1="348" y1="110" x2="386" y2="110" stroke="#0284C7" strokeWidth="4.5" />
          <rect
            x="386"
            y="84"
            width="102"
            height="52"
            fill={flowStage === 2 ? '#1A1B1E' : '#FAF9F6'}
            stroke={flowStage === 2 ? '#FF4D1C' : '#1A1B1E'}
            strokeWidth="2"
          />
          <text x="437" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill={flowStage === 2 ? '#FFFFFF' : '#1A1B1E'}>
            {isRtl ? 'التروس النهائية' : 'FINAL DRIVES'}
          </text>

          {/* Branch Out to Left & Right Sprockets */}
          <line x1="437" y1="84" x2="437" y2="56" stroke="#0284C7" strokeWidth="4" />
          <line x1="437" y1="136" x2="437" y2="164" stroke="#0284C7" strokeWidth="4" />
        </svg>
      </div>

      {/* Active Stage Footer with Direct 3D Inspect & Isolate */}
      <div className="p-3.5 flex flex-wrap items-center justify-between gap-3 bg-[#FAF9F6]">
        <div className="min-w-0 flex-1">
          <div className="text-[12px] font-semibold text-[#1A1B1E]">
            {isRtl ? activeFlow.titleAr : activeFlow.titleEn}
          </div>
          <p className="text-[12px] text-[#5C5E64]">
            {isRtl ? activeFlow.descAr : activeFlow.descEn}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onInspect3D(activeFlow.id, { xrayHull: true })}
            className="px-2.5 py-1.5 text-[11px] font-semibold border border-[#1A1B1E] bg-[#1A1B1E] text-white hover:bg-[#FF4D1C] hover:border-[#FF4D1C]"
          >
            {t.academyInspectIn3D}
          </button>
          <button
            type="button"
            onClick={() => onInspect3D(activeFlow.id, { isolate: true })}
            className="px-2.5 py-1.5 text-[11px] font-semibold border border-[#0284C7] text-[#0284C7] hover:bg-[#0284C7] hover:text-white"
          >
            {t.academyIsolateIn3D}
          </button>
        </div>
      </div>
    </div>
  );
};
