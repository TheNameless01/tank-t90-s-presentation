import React from 'react';
import {
  Crosshair,
  Eye,
  Focus,
  GitBranch,
  RotateCcw,
  Scan,
  ShieldCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { METADATA_BY_ID, SUBSYSTEM_CATEGORIES } from '../registryData';
import type { Language, LearningChapter } from '../types';
import type { TranslationDictionary } from '../i18n';

interface Props {
  lang: Language;
  t: TranslationDictionary;
  selectedId: string | null;
  isolatedId: string | null;
  xrayIds: Set<string>;
  relationshipMode: boolean;
  activeChapter: LearningChapter | null;
  isGuidedTour: boolean;
  isSpeaking: boolean;
  onSelect: (id: string | null) => void;
  onFocusCamera: (id: string) => void;
  onToggleIsolate: (id: string) => void;
  onToggleXray: (id: string) => void;
  onToggleRelationshipMode: () => void;
  onReturnComplete: () => void;
  onSpeakSelection: (text: string) => void;
  onStopSpeaking: () => void;
}

export const InspectorSidebar: React.FC<Props> = ({
  lang,
  t,
  selectedId,
  isolatedId,
  xrayIds,
  relationshipMode,
  activeChapter,
  isGuidedTour,
  isSpeaking,
  onSelect,
  onFocusCamera,
  onToggleIsolate,
  onToggleXray,
  onToggleRelationshipMode,
  onReturnComplete,
  onSpeakSelection,
  onStopSpeaking,
}) => {
  const isRtl = lang === 'ar';
  const meta = selectedId ? METADATA_BY_ID[selectedId] : null;
  const parentMeta = meta?.parentId ? METADATA_BY_ID[meta.parentId] : null;
  const category = meta ? SUBSYSTEM_CATEGORIES.find((c) => c.id === meta.categoryId) : null;

  const buildNarrationText = () => {
    if (meta) {
      return isRtl
        ? `${meta.nameAr}. ${meta.overviewAr} ${meta.functionAr}`
        : `${meta.nameEn}. ${meta.overviewEn} ${meta.functionEn}`;
    }
    if (activeChapter) {
      return isRtl
        ? `${activeChapter.titleAr}. ${activeChapter.introAr} ${activeChapter.keyTakeawayAr}`
        : `${activeChapter.titleEn}. ${activeChapter.introEn} ${activeChapter.keyTakeawayEn}`;
    }
    return '';
  };

  return (
    <aside
      className="w-[330px] shrink-0 h-full flex flex-col bg-[#FAF9F6] border-s border-[#D8D5CC] overflow-hidden"
      aria-label={t.inspector}
    >
      <div className="px-3.5 py-2.5 border-b border-[#D8D5CC] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Scan className="w-4 h-4 text-[#FF4D1C] shrink-0" />
          <h2 className="text-[12px] font-semibold tracking-tight text-[#1A1B1E] truncate">
            {t.inspector}
          </h2>
        </div>
        {(meta || activeChapter) && (
          <button
            type="button"
            onClick={() => (isSpeaking ? onStopSpeaking() : onSpeakSelection(buildNarrationText()))}
            className="flex items-center gap-1 px-2 py-1 text-[11px] border border-[#D8D5CC] bg-[#F4F3EF] hover:border-[#FF4D1C] text-[#1A1B1E] whitespace-nowrap shrink-0"
            title={isSpeaking ? t.stopNarration : t.playNarration}
          >
            {isSpeaking ? <VolumeX className="w-3.5 h-3.5 text-[#FF4D1C]" /> : <Volume2 className="w-3.5 h-3.5" />}
            <span>{isSpeaking ? t.stopNarration : t.playNarration}</span>
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto divide-y divide-[#ECEAE3]">
        {/* Active Guided Chapter Summary */}
        {isGuidedTour && activeChapter && (
          <section className="p-3.5 bg-[#F4F3EF]">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="font-mono-tech text-[11px] font-semibold text-[#FF4D1C]">
                {t.chapterLabel} {activeChapter.number}
              </span>
              <span className="text-[11px] text-[#7E8087]">{t.guidedTour}</span>
            </div>
            <h3 className="text-[14px] font-semibold text-[#1A1B1E] mb-1.5">
              {isRtl ? activeChapter.titleAr : activeChapter.titleEn}
            </h3>
            <p className="text-[12px] leading-relaxed text-[#5C5E64] mb-2">
              {isRtl ? activeChapter.introAr : activeChapter.introEn}
            </p>
            <div className="pt-2 border-t border-[#D8D5CC] text-[11px] text-[#1A1B1E]">
              {isRtl ? activeChapter.keyTakeawayAr : activeChapter.keyTakeawayEn}
            </div>
          </section>
        )}

        {!meta ? (
          <div className="p-5 space-y-3">
            <div className="w-8 h-8 border border-[#D8D5CC] bg-[#F4F3EF] flex items-center justify-center">
              <Crosshair className="w-4 h-4 text-[#FF4D1C]" />
            </div>
            <h3 className="text-[14px] font-semibold text-[#1A1B1E]">{t.selectPromptTitle}</h3>
            <p className="text-[12px] leading-relaxed text-[#5C5E64]">{t.selectPromptBody}</p>
          </div>
        ) : (
          <>
            {/* 1. Identification */}
            <section className="p-3.5 space-y-2.5">
              <div className="text-[11px] font-semibold text-[#7E8087]">{t.identification}</div>
              <div>
                <h3 className="text-[15px] font-semibold text-[#1A1B1E] leading-snug">
                  {isRtl ? meta.nameAr : meta.nameEn}
                </h3>
                <div className="text-[12px] text-[#5C5E64] mt-0.5" dir={isRtl ? 'ltr' : 'rtl'}>
                  {isRtl ? meta.nameEn : meta.nameAr}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 pt-1 text-[11px]">
                <div>
                  <div className="text-[#7E8087]">{t.componentId}</div>
                  <div className="font-mono-tech text-[#1A1B1E] font-medium" dir="ltr">
                    {meta.id}
                  </div>
                </div>
                <div>
                  <div className="text-[#7E8087]">{t.parentSubsystem}</div>
                  {parentMeta ? (
                    <button
                      type="button"
                      onClick={() => onSelect(parentMeta.id)}
                      className="text-start text-[#FF4D1C] hover:underline font-medium truncate max-w-full"
                    >
                      {isRtl ? parentMeta.nameAr : parentMeta.nameEn}
                    </button>
                  ) : (
                    <div className="text-[#1A1B1E]">{t.rootAssembly}</div>
                  )}
                </div>
                <div className="col-span-2">
                  <div className="text-[#7E8087]">{t.category}</div>
                  <div className="text-[#1A1B1E]">
                    {category ? (isRtl ? category.nameAr : category.nameEn) : ''}
                  </div>
                </div>
              </div>
            </section>

            {/* 2. Overview & Mechanical Function */}
            <section className="p-3.5 space-y-2.5">
              <div>
                <div className="text-[11px] font-semibold text-[#7E8087] mb-1">{t.overview}</div>
                <p className="text-[12px] leading-relaxed text-[#1A1B1E]">
                  {isRtl ? meta.overviewAr : meta.overviewEn}
                </p>
              </div>
              <div>
                <div className="text-[11px] font-semibold text-[#7E8087] mb-1">
                  {t.mechanicalFunction}
                </div>
                <p className="text-[12px] leading-relaxed text-[#5C5E64]">
                  {isRtl ? meta.functionAr : meta.functionEn}
                </p>
              </div>
            </section>

            {/* 3. Technical Specifications */}
            <section className="p-3.5 space-y-2">
              <div className="text-[11px] font-semibold text-[#7E8087]">{t.technicalSpecs}</div>
              <div className="border border-[#D8D5CC] divide-y divide-[#ECEAE3] bg-[#F4F3EF]">
                {meta.specs.map((sp, idx) => (
                  <div key={idx} className="px-2.5 py-1.5 flex items-baseline justify-between gap-3 text-[11px]">
                    <span className="text-[#5C5E64]">{isRtl ? sp.labelAr : sp.labelEn}</span>
                    <span
                      className={`font-mono-tech text-end ${
                        sp.isDocumented ? 'text-[#1A1B1E] font-medium' : 'text-[#7E8087] italic'
                      }`}
                    >
                      {isRtl ? sp.valueAr : sp.valueEn}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* 4. Mechanical Relationships */}
            <section className="p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-[#7E8087]">{t.relationships}</span>
                <button
                  type="button"
                  onClick={onToggleRelationshipMode}
                  className={`text-[11px] px-2 py-0.5 border transition-colors whitespace-nowrap shrink-0 ${
                    relationshipMode
                      ? 'bg-[#0284C7] text-white border-[#0284C7]'
                      : 'bg-[#F4F3EF] text-[#1A1B1E] border-[#D8D5CC] hover:border-[#0284C7]'
                  }`}
                >
                  {relationshipMode ? t.hideRelationships : t.showRelationships}
                </button>
              </div>

              {meta.relations.length === 0 ? (
                <p className="text-[12px] text-[#7E8087]">{t.noRelationships}</p>
              ) : (
                <div className="space-y-1.5">
                  {meta.relations.map((rel) => {
                    const target = METADATA_BY_ID[rel.targetId];
                    if (!target) return null;
                    return (
                      <button
                        key={rel.targetId}
                        type="button"
                        onClick={() => onSelect(target.id)}
                        className="w-full text-start p-2 border border-[#D8D5CC] bg-[#F4F3EF] hover:border-[#0284C7] transition-colors"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[12px] font-medium text-[#1A1B1E] truncate">
                            {isRtl ? target.nameAr : target.nameEn}
                          </span>
                          <span className="font-mono-tech text-[10px] text-[#0284C7] shrink-0" dir="ltr">
                            {target.id}
                          </span>
                        </div>
                        <div className="text-[11px] text-[#5C5E64] mt-0.5">
                          {isRtl ? rel.relationAr : rel.relationEn}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </section>

            {/* 5. Accuracy Classification */}
            <section className="p-3.5 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-[#7E8087]">
                  {t.accuracyClassification}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1A1B1E]">
                  <ShieldCheck
                    className={`w-3.5 h-3.5 ${
                      meta.accuracy === 'documented'
                        ? 'text-emerald-700'
                        : meta.accuracy === 'illustrative'
                        ? 'text-amber-700'
                        : 'text-[#5C5E64]'
                    }`}
                  />
                  {t.accuracyLabels[meta.accuracy]}
                </span>
              </div>
              <p className="text-[11px] leading-relaxed text-[#5C5E64]">
                {isRtl ? meta.accuracyNoteAr : meta.accuracyNoteEn}
              </p>
            </section>

            {/* 6. Actions */}
            <section className="p-3.5 space-y-2 bg-[#F4F3EF]">
              <div className="text-[11px] font-semibold text-[#7E8087]">{t.actions}</div>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => onFocusCamera(meta.id)}
                  className="flex items-center justify-center gap-1.5 px-2.5 py-2 text-[11px] font-medium border border-[#D8D5CC] bg-[#FAF9F6] hover:border-[#FF4D1C] text-[#1A1B1E] whitespace-nowrap shrink-0"
                >
                  <Focus className="w-3.5 h-3.5 text-[#FF4D1C]" />
                  <span>{t.focusCamera}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleIsolate(meta.id)}
                  className={`flex items-center justify-center gap-1.5 px-2.5 py-2 text-[11px] font-medium border whitespace-nowrap shrink-0 ${
                    isolatedId === meta.id
                      ? 'bg-[#FF4D1C] text-white border-[#FF4D1C]'
                      : 'border-[#D8D5CC] bg-[#FAF9F6] hover:border-[#FF4D1C] text-[#1A1B1E]'
                  }`}
                >
                  <Crosshair className="w-3.5 h-3.5" />
                  <span>{isolatedId === meta.id ? t.exitIsolate : t.isolate}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleXray(meta.id)}
                  className={`flex items-center justify-center gap-1.5 px-2.5 py-2 text-[11px] font-medium border whitespace-nowrap shrink-0 ${
                    xrayIds.has(meta.id)
                      ? 'bg-[#1A1B1E] text-white border-[#1A1B1E]'
                      : 'border-[#D8D5CC] bg-[#FAF9F6] hover:border-[#1A1B1E] text-[#1A1B1E]'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{t.xrayToggle}</span>
                </button>
                <button
                  type="button"
                  onClick={onToggleRelationshipMode}
                  className={`flex items-center justify-center gap-1.5 px-2.5 py-2 text-[11px] font-medium border whitespace-nowrap shrink-0 ${
                    relationshipMode
                      ? 'bg-[#0284C7] text-white border-[#0284C7]'
                      : 'border-[#D8D5CC] bg-[#FAF9F6] hover:border-[#0284C7] text-[#1A1B1E]'
                  }`}
                >
                  <GitBranch className="w-3.5 h-3.5" />
                  <span>{t.relationshipMode}</span>
                </button>
                <button
                  type="button"
                  onClick={onReturnComplete}
                  className="col-span-2 flex items-center justify-center gap-1.5 px-2.5 py-2 text-[11px] font-medium border border-[#B8B4A8] bg-[#ECEAE3] hover:bg-[#E2DFD5] text-[#1A1B1E] whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t.returnComplete}</span>
                </button>
              </div>
            </section>
          </>
        )}
      </div>
    </aside>
  );
};
