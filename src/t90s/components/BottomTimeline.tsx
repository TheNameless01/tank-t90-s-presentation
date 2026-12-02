import React from 'react';
import { ChevronLeft, ChevronRight, Compass, Pause, Play } from 'lucide-react';
import { LEARNING_CHAPTERS } from '../chapters';
import type { Language } from '../types';
import type { TranslationDictionary } from '../i18n';

interface Props {
  lang: Language;
  t: TranslationDictionary;
  chapterIndex: number;
  isGuidedTour: boolean;
  tourPlaying: boolean;
  onSelectChapter: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleTourPlay: () => void;
  onToggleGuidedMode: () => void;
}

export const BottomTimeline: React.FC<Props> = ({
  lang,
  t,
  chapterIndex,
  isGuidedTour,
  tourPlaying,
  onSelectChapter,
  onPrev,
  onNext,
  onToggleTourPlay,
  onToggleGuidedMode,
}) => {
  const isRtl = lang === 'ar';
  const current = LEARNING_CHAPTERS[chapterIndex] ?? LEARNING_CHAPTERS[0];
  const progressPct = Math.round(((chapterIndex + 1) / LEARNING_CHAPTERS.length) * 100);

  return (
    <footer
      className="h-[68px] shrink-0 bg-[#FAF9F6] border-t border-[#D8D5CC] px-2.5 sm:px-4 flex items-center justify-between gap-2 sm:gap-4 select-none overflow-hidden"
      aria-label={t.learningTimeline}
    >
      {/* Left: Chapter Info + Mode Toggle */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0 max-w-[175px] sm:max-w-[230px] lg:max-w-none lg:w-[290px] shrink-0">
        <button
          type="button"
          onClick={onToggleGuidedMode}
          className={`flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 text-[11px] font-medium border whitespace-nowrap shrink-0 transition-colors ${
            isGuidedTour
              ? 'bg-[#FF4D1C] text-white border-[#FF4D1C]'
              : 'bg-[#F4F3EF] text-[#1A1B1E] border-[#D8D5CC] hover:border-[#FF4D1C]'
          }`}
        >
          <Compass className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{isGuidedTour ? t.guidedTour : t.resumeTour}</span>
        </button>

        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[11px] text-[#7E8087]">
            <span className="font-mono-tech text-[#FF4D1C] font-semibold">
              {current.number} / 0{LEARNING_CHAPTERS.length}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tech">{progressPct}%</span>
          </div>
          <div className="text-[12px] font-semibold text-[#1A1B1E] truncate">
            {isRtl ? current.titleAr : current.titleEn}
          </div>
        </div>
      </div>

      {/* Center: Scrubber & Chapter Step Ticks */}
      <div className="flex-1 flex flex-col gap-1 max-w-[660px] min-w-[140px]">
        <div className="flex items-center justify-between gap-0.5 sm:gap-1">
          {LEARNING_CHAPTERS.map((ch, idx) => {
            const active = idx === chapterIndex;
            const visited = idx <= chapterIndex;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onSelectChapter(idx)}
                title={`${ch.number}. ${isRtl ? ch.titleAr : ch.titleEn}`}
                className={`flex-1 py-0.5 text-center font-mono-tech text-[10px] border transition-colors ${
                  active
                    ? 'bg-[#FF4D1C] text-white border-[#1A1B1E] font-semibold'
                    : visited
                    ? 'bg-[#ECEAE3] text-[#1A1B1E] border-[#D8D5CC] hover:border-[#FF4D1C]'
                    : 'bg-[#F4F3EF] text-[#7E8087] border-[#D8D5CC] hover:border-[#1A1B1E]'
                }`}
              >
                {ch.number}
              </button>
            );
          })}
        </div>

        <input
          type="range"
          min={0}
          max={LEARNING_CHAPTERS.length - 1}
          step={1}
          value={chapterIndex}
          onChange={(e) => onSelectChapter(Number(e.target.value))}
          className="cad-slider w-full"
          aria-label={t.learningTimeline}
        />
      </div>

      {/* Right: Previous / Play-Pause / Next */}
      <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
        <button
          type="button"
          onClick={onPrev}
          disabled={chapterIndex <= 0}
          className="flex items-center gap-1 px-2 sm:px-2.5 py-1.5 text-[11px] font-medium border border-[#D8D5CC] bg-[#F4F3EF] hover:border-[#1A1B1E] disabled:opacity-40 text-[#1A1B1E] whitespace-nowrap shrink-0"
        >
          {isRtl ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
          <span className="hidden lg:inline">{t.previous}</span>
        </button>

        <button
          type="button"
          onClick={onToggleTourPlay}
          title={tourPlaying ? t.pauseTour : t.playTour}
          className={`flex items-center gap-1 px-2 sm:px-3 py-1.5 text-[11px] font-medium border whitespace-nowrap shrink-0 ${
            tourPlaying
              ? 'bg-[#1A1B1E] text-white border-[#1A1B1E]'
              : 'bg-[#F4F3EF] text-[#1A1B1E] border-[#D8D5CC] hover:border-[#FF4D1C]'
          }`}
        >
          {tourPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span className="hidden md:inline">{tourPlaying ? t.pauseTour : t.playTour}</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={chapterIndex >= LEARNING_CHAPTERS.length - 1}
          title={t.next}
          className="flex items-center gap-1 px-2 sm:px-2.5 py-1.5 text-[11px] font-medium border border-[#D8D5CC] bg-[#F4F3EF] hover:border-[#1A1B1E] disabled:opacity-40 text-[#1A1B1E] whitespace-nowrap shrink-0"
        >
          <span className="hidden lg:inline">{t.next}</span>
          {isRtl ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
        </button>
      </div>
    </footer>
  );
};
