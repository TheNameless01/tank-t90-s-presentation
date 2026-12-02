import React from 'react';
import { Volume2, X } from 'lucide-react';
import type { Language } from '../types';
import type { TranslationDictionary } from '../i18n';

interface Props {
  lang: Language;
  t: TranslationDictionary;
  open: boolean;
  narrationEnabled: boolean;
  sfxEnabled: boolean;
  volume: number;
  calloutsEnabled: boolean;
  autoFocusEnabled: boolean;
  speechAvailable: boolean;
  onClose: () => void;
  onToggleNarration: () => void;
  onToggleSfx: () => void;
  onVolumeChange: (v: number) => void;
  onToggleCallouts: () => void;
  onToggleAutoFocus: () => void;
}

export const SettingsPopover: React.FC<Props> = ({
  lang,
  t,
  open,
  narrationEnabled,
  sfxEnabled,
  volume,
  calloutsEnabled,
  autoFocusEnabled,
  speechAvailable,
  onClose,
  onToggleNarration,
  onToggleSfx,
  onVolumeChange,
  onToggleCallouts,
  onToggleAutoFocus,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed top-[54px] end-4 z-50 w-[300px] bg-[#FAF9F6] border border-[#1A1B1E] p-4 shadow-sm space-y-3.5"
      role="dialog"
      aria-label={t.settings}
    >
      <div className="flex items-center justify-between border-b border-[#D8D5CC] pb-2">
        <div className="flex items-center gap-2">
          <Volume2 className="w-4 h-4 text-[#FF4D1C]" />
          <span className="text-[12px] font-semibold text-[#1A1B1E]">{t.audioSettings}</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1 text-[#5C5E64] hover:text-[#1A1B1E]"
          aria-label={t.close}
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-2.5 text-[12px]">
        <label className="flex items-center justify-between gap-3 cursor-pointer">
          <span className="text-[#1A1B1E]">{t.narration}</span>
          <input
            type="checkbox"
            checked={narrationEnabled}
            onChange={onToggleNarration}
            className="accent-[#FF4D1C] w-4 h-4"
          />
        </label>

        {!speechAvailable && lang === 'ar' && (
          <p className="text-[11px] text-[#7E8087] bg-[#F4F3EF] border border-[#D8D5CC] p-2">
            {t.speechUnavailable}
          </p>
        )}

        <label className="flex items-center justify-between gap-3 cursor-pointer">
          <span className="text-[#1A1B1E]">{t.sfx}</span>
          <input
            type="checkbox"
            checked={sfxEnabled}
            onChange={onToggleSfx}
            className="accent-[#FF4D1C] w-4 h-4"
          />
        </label>

        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px] text-[#5C5E64]">
            <span>{t.volume}</span>
            <span className="font-mono-tech">{Math.round(volume * 100)}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={Math.round(volume * 100)}
            onChange={(e) => onVolumeChange(Number(e.target.value) / 100)}
            className="cad-slider w-full"
          />
        </div>

        <div className="border-t border-[#D8D5CC] pt-2.5 space-y-2.5">
          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <span className="text-[#1A1B1E]">{t.calloutsToggle}</span>
            <input
              type="checkbox"
              checked={calloutsEnabled}
              onChange={onToggleCallouts}
              className="accent-[#FF4D1C] w-4 h-4"
            />
          </label>

          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <span className="text-[#1A1B1E]">{t.autoFocusToggle}</span>
            <input
              type="checkbox"
              checked={autoFocusEnabled}
              onChange={onToggleAutoFocus}
              className="accent-[#FF4D1C] w-4 h-4"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
