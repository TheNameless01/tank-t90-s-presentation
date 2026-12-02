import React, { useEffect, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Box,
  CheckCircle2,
  Circle,
  Cpu,
  Eye,
  Focus,
  GraduationCap,
  Layers,
  ListChecks,
  ScrollText,
  ShieldCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { METADATA_BY_ID } from '../../registryData';
import type { TranslationDictionary } from '../../i18n';
import type { AcademyCategoryId, AccuracyLevel, Language } from '../../types';
import { ENGINE_POWERTRAIN_LESSONS } from '../lessonsData';
import { TURRET_WEAPON_LESSONS } from '../turretLessonsData';
import { CoolingSystemVisual, LubricationSystemVisual } from './CoolingLubricationVisuals';
import { FourStrokeAnimation } from './FourStrokeAnimation';
import { KnowledgeCheckCard } from './KnowledgeCheckCard';
import { PowertrainFlowVisuals } from './PowertrainFlowVisuals';
import { TurretOverviewVisuals } from './TurretOverviewVisuals';
import { TurretWeaponVisuals, type Inspect3DOptions } from './TurretWeaponVisuals';

interface Props {
  lang: Language;
  t: TranslationDictionary;
  categoryId: AcademyCategoryId;
  lessonIndex: number;
  completedIds: Set<string>;
  isSpeaking: boolean;
  onSelectCategory: (cat: AcademyCategoryId) => void;
  onSelectLesson: (index: number) => void;
  onToggleComplete: (lessonId: string) => void;
  onMarkComplete: (lessonId: string) => void;
  onInspectIn3D: (assemblyId: string, opts?: Inspect3DOptions) => void;
  onSpeakText: (text: string) => void;
  onStopSpeaking: () => void;
}

const ACCURACY_STYLES: Record<AccuracyLevel, string> = {
  documented: 'border-[#0284C7] text-[#0284C7] bg-[#E0F2FE]/60',
  illustrative: 'border-[#D97706] text-[#B45309] bg-[#FEF3C7]/70',
  approximate: 'border-[#7E8087] text-[#5C5E64] bg-[#ECEAE3]',
  'variant-dependent': 'border-[#9333EA] text-[#7E22CE] bg-[#F3E8FF]/70',
  'not-documented': 'border-[#B91C1C] text-[#991B1B] bg-[#FEE2E2]/60',
};

export const TechnicalAcademyView: React.FC<Props> = ({
  lang,
  t,
  categoryId,
  lessonIndex,
  completedIds,
  isSpeaking,
  onSelectCategory,
  onSelectLesson,
  onToggleComplete,
  onMarkComplete,
  onInspectIn3D,
  onSpeakText,
  onStopSpeaking,
}) => {
  const isRtl = lang === 'ar';
  const mainScrollRef = useRef<HTMLDivElement | null>(null);
  const lessons =
    categoryId === 'turret-weapons'
      ? TURRET_WEAPON_LESSONS
      : ENGINE_POWERTRAIN_LESSONS;
  const lesson = lessons[lessonIndex] ?? lessons[0];
  const isDone = completedIds.has(lesson.id);
  const totalLessons = lessons.length;

  const phase1DoneCount = ENGINE_POWERTRAIN_LESSONS.filter((l) =>
    completedIds.has(l.id)
  ).length;
  const phase2DoneCount = TURRET_WEAPON_LESSONS.filter((l) =>
    completedIds.has(l.id)
  ).length;
  const moduleDoneCount =
    categoryId === 'turret-weapons' ? phase2DoneCount : phase1DoneCount;
  const progressPct = Math.round((moduleDoneCount / totalLessons) * 100);
  const totalAllLessons =
    ENGINE_POWERTRAIN_LESSONS.length + TURRET_WEAPON_LESSONS.length;
  const totalDoneCount = phase1DoneCount + phase2DoneCount;

  useEffect(() => {
    mainScrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [categoryId, lessonIndex]);

  const buildNarration = () => {
    const title = isRtl ? lesson.titleAr : lesson.titleEn;
    const sub = isRtl ? lesson.subtitleAr : lesson.subtitleEn;
    const body = lesson.explanations
      .map((ex) => (isRtl ? `${ex.headingAr}. ${ex.bodyAr}` : `${ex.headingEn}. ${ex.bodyEn}`))
      .join(' ');
    return `${title}. ${sub}. ${body}`;
  };

  return (
    <div className="flex-1 min-h-0 flex overflow-hidden bg-[#F4F3EF]">
      {/* LEFT LESSON CURRICULUM RAIL */}
      <aside
        className="w-[216px] md:w-[288px] shrink-0 h-full flex flex-col bg-[#FAF9F6] border-e border-[#D8D5CC] overflow-hidden"
        aria-label={t.academyLessonsLabel}
      >
        <div className="p-3 border-b border-[#D8D5CC] bg-[#F4F3EF] space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
            <div className="flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-[#FF4D1C] shrink-0" />
              <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-wide text-[#0284C7]">
                {t.academyTitle}
              </span>
            </div>
            <span className="font-mono-tech text-[10px] font-semibold text-[#1A1B1E] bg-[#ECEAE3] border border-[#D8D5CC] px-1.5 py-0.5 shrink-0" dir="ltr">
              {t.academyOverallProgress}: {totalDoneCount}/{totalAllLessons}
            </span>
          </div>

          {/* CATEGORY SWITCHER: PHASE 1 vs PHASE 2 */}
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => onSelectCategory('engine-powertrain')}
              className={`w-full text-start px-2.5 py-1.5 border text-[11px] font-semibold flex items-center justify-between gap-2 transition-colors ${
                categoryId === 'engine-powertrain'
                  ? 'border-[#1A1B1E] bg-[#1A1B1E] text-white'
                  : 'border-[#D8D5CC] bg-[#FAF9F6] text-[#1A1B1E] hover:border-[#1A1B1E]'
              }`}
            >
              <span className="truncate">{t.academyPhase1Label}</span>
              <span className="font-mono-tech text-[10px] opacity-80 shrink-0" dir="ltr">
                {phase1DoneCount}/10
              </span>
            </button>
            <button
              type="button"
              onClick={() => onSelectCategory('turret-weapons')}
              className={`w-full text-start px-2.5 py-1.5 border text-[11px] font-semibold flex items-center justify-between gap-2 transition-colors ${
                categoryId === 'turret-weapons'
                  ? 'border-[#FF4D1C] bg-[#1A1B1E] text-white'
                  : 'border-[#D8D5CC] bg-[#FAF9F6] text-[#1A1B1E] hover:border-[#1A1B1E]'
              }`}
            >
              <span className="truncate">{t.academyPhase2Label}</span>
              <span className="font-mono-tech text-[10px] opacity-80 shrink-0" dir="ltr">
                {phase2DoneCount}/10
              </span>
            </button>
          </div>

          {/* Active Module Progress Bar */}
          <div className="space-y-1 pt-0.5">
            <div className="flex items-center justify-between text-[11px] text-[#5C5E64]">
              <span>{t.academyProgressLabel}</span>
              <span className="font-mono-tech font-semibold text-[#1A1B1E]" dir="ltr">
                {moduleDoneCount}/{totalLessons} ({progressPct}%)
              </span>
            </div>
            <div className="w-full h-1.5 bg-[#ECEAE3] border border-[#D8D5CC] overflow-hidden">
              <div
                className="h-full bg-[#FF4D1C] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        <div className="px-3.5 py-2 border-b border-[#ECEAE3] text-[10px] font-semibold uppercase tracking-wide text-[#7E8087]">
          {t.academyLessonsLabel}
        </div>

        {/* Lesson List */}
        <nav className="flex-1 overflow-y-auto divide-y divide-[#ECEAE3]">
          {lessons.map((item, idx) => {
            const active = idx === lessonIndex;
            const completed = completedIds.has(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectLesson(idx)}
                className={`w-full text-start px-3.5 py-2.5 flex items-start gap-2.5 transition-colors ${
                  active
                    ? 'bg-[#1A1B1E] text-white'
                    : 'bg-[#FAF9F6] text-[#1A1B1E] hover:bg-[#ECEAE3]'
                }`}
              >
                <span
                  className={`font-mono-tech text-[11px] font-semibold shrink-0 mt-0.5 ${
                    active ? 'text-[#FF4D1C]' : 'text-[#7E8087]'
                  }`}
                  dir="ltr"
                >
                  {item.number}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-[12px] font-semibold leading-snug">
                    {isRtl ? item.titleAr : item.titleEn}
                  </div>
                  <div
                    className={`text-[10.5px] leading-tight mt-0.5 line-clamp-1 ${
                      active ? 'text-[#D8D5CC]' : 'text-[#5C5E64]'
                    }`}
                  >
                    {isRtl ? item.subtitleAr : item.subtitleEn}
                  </div>
                </div>
                {completed ? (
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      active ? 'text-[#4ADE80]' : 'text-[#15803D]'
                    }`}
                  />
                ) : (
                  <Circle
                    className={`w-3.5 h-3.5 shrink-0 mt-1 ${
                      active ? 'text-[#7E8087]' : 'text-[#D8D5CC]'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* MAIN LESSON WORKSPACE */}
      <main ref={mainScrollRef} className="flex-1 min-w-0 h-full overflow-y-auto cad-grid-bg">
        <div className="max-w-[980px] mx-auto p-5 space-y-5">
          {/* LESSON HEADER CARD */}
          <header className="border border-[#D8D5CC] bg-[#FAF9F6] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-mono-tech text-[11px] font-semibold px-2 py-0.5 bg-[#1A1B1E] text-white" dir="ltr">
                  {lesson.number} / {String(totalLessons).padStart(2, '0')}
                </span>
                <span className="text-[11px] font-semibold text-[#0284C7]">
                  {categoryId === 'turret-weapons'
                    ? t.academyPhase2ModuleBadge
                    : t.academyModuleBadge}
                </span>
                {isDone && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10.5px] font-semibold border border-[#15803D] bg-[#F0FDF4] text-[#15803D]">
                    <CheckCircle2 className="w-3 h-3" />
                    {t.academyCompletedBadge}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => (isSpeaking ? onStopSpeaking() : onSpeakText(buildNarration()))}
                  className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium border border-[#D8D5CC] bg-[#F4F3EF] hover:border-[#FF4D1C] text-[#1A1B1E]"
                >
                  {isSpeaking ? (
                    <VolumeX className="w-3.5 h-3.5 text-[#FF4D1C]" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5" />
                  )}
                  <span>{isSpeaking ? t.stopNarration : t.playNarration}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleComplete(lesson.id)}
                  className={`flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold border transition-colors ${
                    isDone
                      ? 'border-[#15803D] bg-[#15803D] text-white'
                      : 'border-[#1A1B1E] bg-[#FAF9F6] text-[#1A1B1E] hover:bg-[#1A1B1E] hover:text-white'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{isDone ? t.academyCompletedAction : t.academyMarkComplete}</span>
                </button>
              </div>
            </div>

            <h1 className="text-[20px] font-bold tracking-tight text-[#1A1B1E] mb-1">
              {isRtl ? lesson.titleAr : lesson.titleEn}
            </h1>
            <p className="text-[13px] text-[#5C5E64]">
              {isRtl ? lesson.subtitleAr : lesson.subtitleEn}
            </p>
          </header>

          {/* INTERACTIVE TECHNICAL DEMONSTRATION */}
          <section className="space-y-2">
            <div className="flex items-center gap-2 text-[12px] font-semibold text-[#1A1B1E]">
              <Cpu className="w-4 h-4 text-[#FF4D1C]" />
              <h2>{t.academyVisualDemo}</h2>
            </div>

            {lesson.visualMode === 'four-stroke' ? (
              <FourStrokeAnimation lang={lang} t={t} onInspect3D={onInspectIn3D} />
            ) : lesson.visualMode === 'cooling-flow' ? (
              <CoolingSystemVisual lang={lang} t={t} onInspect3D={onInspectIn3D} />
            ) : lesson.visualMode === 'lubrication-flow' ? (
              <LubricationSystemVisual lang={lang} t={t} onInspect3D={onInspectIn3D} />
            ) : lesson.visualMode === 'turret-architecture' ||
              lesson.visualMode === 'main-gun-cutaway' ||
              lesson.visualMode === 'recoil-system' ||
              lesson.visualMode === 'autoloader-carousel' ||
              lesson.visualMode === 'ammunition-storage' ? (
              <TurretWeaponVisuals
                visualMode={lesson.visualMode}
                lang={lang}
                t={t}
                onInspect3D={onInspectIn3D}
              />
            ) : lesson.visualMode === 'turret-drive-stab' ||
              lesson.visualMode === 'fire-control-arch' ||
              lesson.visualMode === 'observation-sights' ||
              lesson.visualMode === 'turret-integration' ||
              lesson.visualMode === 'turret-complete-overview' ? (
              <TurretOverviewVisuals
                visualMode={lesson.visualMode}
                lang={lang}
                t={t}
                onInspect3D={onInspectIn3D}
              />
            ) : (
              <PowertrainFlowVisuals
                visualMode={lesson.visualMode}
                lang={lang}
                t={t}
                onInspect3D={onInspectIn3D}
              />
            )}
          </section>

          {/* LEARNING OBJECTIVES + EXPLANATIONS */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <section className="lg:col-span-4 border border-[#D8D5CC] bg-[#FAF9F6] flex flex-col">
              <div className="px-3.5 py-2.5 border-b border-[#D8D5CC] bg-[#F4F3EF] flex items-center gap-2">
                <ListChecks className="w-4 h-4 text-[#0284C7]" />
                <h2 className="text-[12px] font-semibold text-[#1A1B1E]">
                  {t.academyObjectives}
                </h2>
              </div>
              <ul className="p-3.5 space-y-2.5 text-[12px] leading-relaxed text-[#1A1B1E]">
                {(isRtl ? lesson.objectivesAr : lesson.objectivesEn).map((obj) => (
                  <li key={obj} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#FF4D1C] mt-1.5 shrink-0" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="lg:col-span-8 border border-[#D8D5CC] bg-[#FAF9F6] flex flex-col">
              <div className="px-3.5 py-2.5 border-b border-[#D8D5CC] bg-[#F4F3EF] flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#FF4D1C]" />
                <h2 className="text-[12px] font-semibold text-[#1A1B1E]">
                  {t.academyExplanation}
                </h2>
              </div>
              <div className="divide-y divide-[#ECEAE3]">
                {lesson.explanations.map((block) => (
                  <article key={block.headingEn} className="p-3.5 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-[13px] font-semibold text-[#1A1B1E]">
                        {isRtl ? block.headingAr : block.headingEn}
                      </h3>
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-semibold border ${
                          ACCURACY_STYLES[block.classification]
                        }`}
                      >
                        <ShieldCheck className="w-3 h-3" />
                        {t.accuracyLabels[block.classification]}
                      </span>
                    </div>
                    <p className="text-[12.5px] leading-relaxed text-[#5C5E64]">
                      {isRtl ? block.bodyAr : block.bodyEn}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          </div>

          {/* LINKED 3D VEHICLE ASSEMBLIES */}
          <section className="border border-[#D8D5CC] bg-[#FAF9F6]">
            <div className="px-4 py-2.5 border-b border-[#D8D5CC] bg-[#F4F3EF] flex items-center gap-2">
              <Box className="w-4 h-4 text-[#0284C7]" />
              <h2 className="text-[12px] font-semibold text-[#1A1B1E]">
                {t.academyComponents3D}
              </h2>
            </div>

            <div className="divide-y divide-[#ECEAE3]">
              {lesson.linkedAssemblies.map((link) => {
                const meta = METADATA_BY_ID[link.assemblyId];
                const title = meta
                  ? isRtl
                    ? meta.nameAr
                    : meta.nameEn
                  : link.assemblyId;

                return (
                  <div
                    key={link.assemblyId}
                    className="p-3.5 flex flex-wrap items-start justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[13px] font-semibold text-[#1A1B1E]">
                          {title}
                        </span>
                        <span
                          className="font-mono-tech text-[10.5px] px-1.5 py-0.5 bg-[#ECEAE3] text-[#5C5E64]"
                          dir="ltr"
                        >
                          {link.assemblyId}
                        </span>
                        <span className="text-[10.5px] font-medium px-1.5 py-0.5 border border-[#0284C7]/40 text-[#0284C7] bg-[#E0F2FE]/50">
                          {link.modeledIn3D ? t.academyModeled3D : t.academySchematicOnly}
                        </span>
                        {link.classification && (
                          <span
                            className={`text-[10px] font-semibold px-1.5 py-0.5 border ${
                              ACCURACY_STYLES[link.classification]
                            }`}
                          >
                            {t.accuracyLabels[link.classification]}
                          </span>
                        )}
                      </div>
                      <p className="text-[12px] text-[#5C5E64]">
                        {isRtl ? link.roleAr : link.roleEn}
                      </p>
                      {(link.limitationEn || link.limitationAr) && (
                        <p className="text-[11px] text-[#B45309] bg-[#FEF3C7]/50 border border-[#D97706]/30 px-2 py-1">
                          {isRtl ? link.limitationAr : link.limitationEn}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0 flex-wrap">
                      <button
                        type="button"
                        onClick={() => onInspectIn3D(link.assemblyId)}
                        className="flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-semibold border border-[#1A1B1E] bg-[#1A1B1E] text-white hover:bg-[#FF4D1C] hover:border-[#FF4D1C] transition-colors"
                      >
                        <Focus className="w-3.5 h-3.5" />
                        <span>{t.academyInspectIn3D}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onInspectIn3D(link.assemblyId, { isolate: true })}
                        className="flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-medium border border-[#0284C7] text-[#0284C7] bg-[#FAF9F6] hover:bg-[#0284C7] hover:text-white transition-colors"
                      >
                        <Layers className="w-3.5 h-3.5" />
                        <span>{t.academyIsolateIn3D}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onInspectIn3D(link.assemblyId, { xrayHull: true })}
                        className="flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-medium border border-[#D8D5CC] bg-[#F4F3EF] text-[#1A1B1E] hover:border-[#1A1B1E]"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>{t.academyXrayHullIn3D}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* BILINGUAL KEY TERMINOLOGY TABLE */}
          <section className="border border-[#D8D5CC] bg-[#FAF9F6]">
            <div className="px-4 py-2.5 border-b border-[#D8D5CC] bg-[#F4F3EF] text-[12px] font-semibold text-[#1A1B1E]">
              {t.academyTerminology}
            </div>
            <div className="divide-y divide-[#ECEAE3]">
              {lesson.terminology.map((term) => (
                <div
                  key={term.termEn}
                  className="p-3 grid grid-cols-1 md:grid-cols-12 gap-2 items-baseline text-[12px]"
                >
                  <div className="md:col-span-3 font-semibold text-[#1A1B1E]" dir="ltr">
                    {term.termEn}
                  </div>
                  <div className="md:col-span-3 font-semibold text-[#0284C7]" dir="rtl">
                    {term.termAr}
                  </div>
                  <div className="md:col-span-6 text-[#5C5E64]">
                    {isRtl ? term.definitionAr : term.definitionEn}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* LESSON SUMMARY (WHEN PRESENT) */}
          {(lesson.summaryEn || lesson.summaryAr) && (
            <section className="border border-[#D8D5CC] bg-[#F4F3EF] p-3.5 space-y-1">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-[#0284C7]">
                {t.academyLessonSummary}
              </div>
              <p className="text-[12.5px] leading-relaxed text-[#1A1B1E]">
                {isRtl ? lesson.summaryAr : lesson.summaryEn}
              </p>
            </section>
          )}

          {/* KNOWLEDGE CHECK QUIZ */}
          <KnowledgeCheckCard
            key={lesson.id}
            lessonId={lesson.id}
            quiz={lesson.quiz}
            lang={lang}
            t={t}
            onAllCorrect={onMarkComplete}
          />

          {/* TECHNICAL REFERENCES & VERIFICATION SCOPE */}
          {lesson.references && lesson.references.length > 0 && (
            <section className="border border-[#D8D5CC] bg-[#FAF9F6]">
              <div className="px-4 py-2 border-b border-[#D8D5CC] bg-[#F4F3EF] flex items-center gap-2 text-[11.5px] font-semibold text-[#1A1B1E]">
                <ScrollText className="w-3.5 h-3.5 text-[#5C5E64]" />
                <span>{t.academyReferences}</span>
              </div>
              <div className="divide-y divide-[#ECEAE3]">
                {lesson.references.map((ref) => (
                  <div key={ref.sourceEn} className="p-3 text-[11.5px] space-y-0.5">
                    <div className="font-semibold text-[#1A1B1E]">
                      {isRtl ? ref.sourceAr : ref.sourceEn}
                    </div>
                    <div className="text-[#5C5E64]">
                      {isRtl ? ref.scopeAr : ref.scopeEn}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* PREVIOUS / NEXT LESSON FOOTER */}
          <footer className="flex items-center justify-between gap-3 pt-1 pb-4">
            <button
              type="button"
              disabled={lessonIndex === 0}
              onClick={() => onSelectLesson(Math.max(0, lessonIndex - 1))}
              className={`flex items-center gap-1.5 px-3 py-2 text-[12px] font-semibold border ${
                lessonIndex === 0
                  ? 'border-[#D8D5CC] bg-[#ECEAE3] text-[#7E8087] cursor-not-allowed'
                  : 'border-[#D8D5CC] bg-[#FAF9F6] text-[#1A1B1E] hover:border-[#1A1B1E]'
              }`}
            >
              {isRtl ? <ArrowRight className="w-3.5 h-3.5" /> : <ArrowLeft className="w-3.5 h-3.5" />}
              <span>{t.academyPrevLesson}</span>
            </button>

            <button
              type="button"
              disabled={lessonIndex >= totalLessons - 1}
              onClick={() => onSelectLesson(Math.min(totalLessons - 1, lessonIndex + 1))}
              className={`flex items-center gap-1.5 px-3 py-2 text-[12px] font-semibold border ${
                lessonIndex >= totalLessons - 1
                  ? 'border-[#D8D5CC] bg-[#ECEAE3] text-[#7E8087] cursor-not-allowed'
                  : 'border-[#1A1B1E] bg-[#1A1B1E] text-white hover:bg-[#FF4D1C] hover:border-[#FF4D1C]'
              }`}
            >
              <span>{t.academyNextLesson}</span>
              {isRtl ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
            </button>
          </footer>
        </div>
      </main>
    </div>
  );
};
