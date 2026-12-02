import React from 'react';
import {
  BoxSelect,
  Camera,
  Eye,
  GitBranch,
  Pause,
  Play,
  RotateCcw,
  Scissors,
  SlidersHorizontal,
} from 'lucide-react';
import { METADATA_BY_ID } from '../registryData';
import type { CalloutScreenPin, CameraPresetId, Language } from '../types';
import type { TranslationDictionary } from '../i18n';

interface Props {
  lang: Language;
  t: TranslationDictionary;
  pins: CalloutScreenPin[];
  selectedId: string | null;
  globalExplode: number;
  subsystemExplode: number;
  explodePlaying: boolean;
  xrayExterior: boolean;
  cutawayMode: boolean;
  cutawayOffset: number;
  isolatedId: string | null;
  relationshipMode: boolean;
  webglLost: boolean;
  onSelectPin: (id: string) => void;
  onCameraPreset: (preset: CameraPresetId) => void;
  onResetCamera: () => void;
  onGlobalExplodeChange: (v: number) => void;
  onSubsystemExplodeChange: (v: number) => void;
  onToggleExplodePlay: () => void;
  onResetExplosion: () => void;
  onToggleXrayExterior: () => void;
  onToggleCutaway: () => void;
  onCutawayOffsetChange: (v: number) => void;
  onToggleIsolateSelected: () => void;
  onToggleRelationshipMode: () => void;
  onResetAll: () => void;
}

const PRESET_ORDER: CameraPresetId[] = [
  'threeQuarter',
  'front',
  'rear',
  'left',
  'right',
  'top',
  'bottom',
  'interior',
];

export const ViewportOverlay: React.FC<Props> = ({
  lang,
  t,
  pins,
  selectedId,
  globalExplode,
  subsystemExplode,
  explodePlaying,
  xrayExterior,
  cutawayMode,
  cutawayOffset,
  isolatedId,
  relationshipMode,
  webglLost,
  onSelectPin,
  onCameraPreset,
  onResetCamera,
  onGlobalExplodeChange,
  onSubsystemExplodeChange,
  onToggleExplodePlay,
  onResetExplosion,
  onToggleXrayExterior,
  onToggleCutaway,
  onCutawayOffsetChange,
  onToggleIsolateSelected,
  onToggleRelationshipMode,
  onResetAll,
}) => {
  const isRtl = lang === 'ar';
  const selectedMeta = selectedId ? METADATA_BY_ID[selectedId] : null;

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-2.5 overflow-hidden">
      {/* SVG Leader Lines & Interactive 3D Callout Pins */}
      <svg className="pointer-events-none absolute inset-0 w-full h-full">
        {pins.map((pin) => (
          <g key={`line-${pin.id}`}>
            <line
              x1={pin.anchorX}
              y1={pin.anchorY}
              x2={pin.x}
              y2={pin.y}
              stroke={pin.selected ? '#FF4D1C' : pin.related ? '#0284C7' : '#5C5E64'}
              strokeWidth={pin.selected ? 1.5 : 1}
              strokeDasharray={pin.selected ? undefined : '2 2'}
            />
            <circle
              cx={pin.anchorX}
              cy={pin.anchorY}
              r={pin.selected ? 4 : 3}
              fill={pin.selected ? '#FF4D1C' : pin.related ? '#0284C7' : '#1A1B1E'}
              stroke="#FAF9F6"
              strokeWidth={1.2}
            />
          </g>
        ))}
      </svg>

      {pins.map((pin) => (
        <button
          key={`pin-${pin.id}`}
          type="button"
          onClick={() => onSelectPin(pin.id)}
          style={{
            transform: `translate(${pin.x}px, ${pin.y}px) translate(-50%, -50%)`,
          }}
          className={`pointer-events-auto absolute top-0 left-0 px-2 py-0.5 text-[11px] font-medium border transition-colors whitespace-nowrap max-w-[190px] truncate ${
            pin.selected
              ? 'bg-[#FF4D1C] text-white border-[#1A1B1E]'
              : pin.related
              ? 'bg-[#0284C7] text-white border-[#1A1B1E]'
              : 'bg-[#FAF9F6]/95 text-[#1A1B1E] border-[#B8B4A8] hover:border-[#FF4D1C]'
          }`}
        >
          {pin.label}
        </button>
      ))}

      {/* WebGL Error Fallback */}
      {webglLost && (
        <div className="pointer-events-auto m-auto max-w-md border border-[#D8D5CC] bg-[#FAF9F6] p-5 text-center">
          <h3 className="text-[14px] font-semibold text-[#1A1B1E] mb-1">
            {t.webglFallbackTitle}
          </h3>
          <p className="text-[12px] text-[#5C5E64]">{t.webglFallbackBody}</p>
        </div>
      )}

      {/* TOP TOOLBAR: Camera Views + Visualization Modes */}
      <div className="pointer-events-auto relative z-20 flex flex-wrap items-center justify-between gap-2">
        {/* Camera Views Strip */}
        <div className="flex flex-wrap items-center gap-1 bg-[#FAF9F6]/95 border border-[#D8D5CC] p-1">
          <span className="px-1.5 flex items-center gap-1 text-[11px] text-[#7E8087] whitespace-nowrap shrink-0">
            <Camera className="w-3.5 h-3.5 text-[#FF4D1C]" />
          </span>
          {PRESET_ORDER.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => onCameraPreset(preset)}
              className="px-2 py-1 text-[11px] font-medium text-[#1A1B1E] hover:bg-[#ECEAE3] transition-colors whitespace-nowrap shrink-0"
            >
              {t.presets[preset]}
            </button>
          ))}
          <button
            type="button"
            onClick={onResetCamera}
            title={t.resetCamera}
            className="px-2 py-1 text-[11px] text-[#5C5E64] hover:text-[#FF4D1C] border-s border-[#D8D5CC] whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Visualization Modes Strip */}
        <div className="flex flex-wrap items-center gap-1 bg-[#FAF9F6]/95 border border-[#D8D5CC] p-1">
          <button
            type="button"
            onClick={onToggleXrayExterior}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
              xrayExterior
                ? 'bg-[#1A1B1E] text-white'
                : 'text-[#1A1B1E] hover:bg-[#ECEAE3]'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{t.xrayMode}</span>
          </button>
          <button
            type="button"
            onClick={onToggleCutaway}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
              cutawayMode
                ? 'bg-[#FF4D1C] text-white'
                : 'text-[#1A1B1E] hover:bg-[#ECEAE3]'
            }`}
          >
            <Scissors className="w-3.5 h-3.5" />
            <span>{t.cutawayMode}</span>
          </button>
          <button
            type="button"
            onClick={onToggleIsolateSelected}
            disabled={!selectedId && !isolatedId}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
              isolatedId
                ? 'bg-[#FF4D1C] text-white'
                : !selectedId
                ? 'text-[#B8B4A8] cursor-not-allowed'
                : 'text-[#1A1B1E] hover:bg-[#ECEAE3]'
            }`}
          >
            <BoxSelect className="w-3.5 h-3.5" />
            <span>{isolatedId ? t.exitIsolate : t.isolateMode}</span>
          </button>
          <button
            type="button"
            onClick={onToggleRelationshipMode}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
              relationshipMode
                ? 'bg-[#0284C7] text-white'
                : 'text-[#1A1B1E] hover:bg-[#ECEAE3]'
            }`}
          >
            <GitBranch className="w-3.5 h-3.5" />
            <span>{t.relationshipMode}</span>
          </button>
          <button
            type="button"
            onClick={onResetAll}
            className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium text-[#5C5E64] hover:text-[#1A1B1E] border-s border-[#D8D5CC] whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.resetAll}</span>
          </button>
        </div>
      </div>

      {/* BOTTOM VIEWPORT EXPLODED VIEW & CUTAWAY DOCK */}
      <div className="pointer-events-auto relative z-20 self-center w-full max-w-[780px] bg-[#FAF9F6]/95 border border-[#D8D5CC] px-3 py-2 flex flex-wrap items-center gap-x-4 gap-y-2">
        {/* Global Explosion Slider */}
        <div className="flex items-center gap-2.5 flex-1 min-w-[240px]">
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#FF4D1C] shrink-0" />
          <label className="text-[11px] font-medium text-[#1A1B1E] whitespace-nowrap shrink-0">
            {t.globalExplosion}
          </label>
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={Math.round(globalExplode * 100)}
            onChange={(e) => onGlobalExplodeChange(Number(e.target.value) / 100)}
            className="cad-slider flex-1 min-w-[90px]"
            aria-label={t.globalExplosion}
          />
          <span className="font-mono-tech text-[11px] text-[#1A1B1E] w-9 text-end shrink-0">
            {Math.round(globalExplode * 100)}%
          </span>
        </div>

        {/* Play/Pause & Reset Explosion */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onToggleExplodePlay}
            className={`flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium border whitespace-nowrap shrink-0 ${
              explodePlaying
                ? 'bg-[#FF4D1C] text-white border-[#FF4D1C]'
                : 'bg-[#F4F3EF] text-[#1A1B1E] border-[#D8D5CC] hover:border-[#FF4D1C]'
            }`}
          >
            {explodePlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span>{explodePlaying ? t.pauseExplosion : t.playExplosion}</span>
          </button>
          <button
            type="button"
            onClick={onResetExplosion}
            className="px-2.5 py-1 text-[11px] font-medium border border-[#D8D5CC] bg-[#F4F3EF] hover:border-[#1A1B1E] text-[#1A1B1E] whitespace-nowrap shrink-0"
          >
            {t.resetExplosion}
          </button>
        </div>

        {/* Subsystem Explosion Slider (when an assembly is selected) */}
        {selectedMeta && (
          <div className="flex items-center gap-2 basis-full sm:basis-auto flex-1 min-w-[220px] pt-1 sm:pt-0 sm:border-s sm:border-[#D8D5CC] sm:ps-3">
            <span className="text-[11px] text-[#5C5E64] truncate max-w-[130px]">
              {isRtl ? selectedMeta.nameAr : selectedMeta.nameEn}
            </span>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={Math.round(subsystemExplode * 100)}
              onChange={(e) => onSubsystemExplodeChange(Number(e.target.value) / 100)}
              className="cad-slider flex-1 min-w-[70px]"
              aria-label={t.subsystemExplosion}
            />
            <span className="font-mono-tech text-[11px] text-[#FF4D1C] w-9 text-end shrink-0">
              {Math.round(subsystemExplode * 100)}%
            </span>
          </div>
        )}

        {/* Section Plane Slider (when Cutaway is active) */}
        {cutawayMode && (
          <div className="flex items-center gap-2 basis-full border-t border-[#ECEAE3] pt-1.5">
            <span className="text-[11px] font-medium text-[#FF4D1C] whitespace-nowrap shrink-0">
              {t.cutawayPlaneLabel}
            </span>
            <input
              type="range"
              min={-1.4}
              max={1.4}
              step={0.05}
              value={cutawayOffset}
              onChange={(e) => onCutawayOffsetChange(Number(e.target.value))}
              className="cad-slider flex-1"
              aria-label={t.cutawayPlaneLabel}
            />
            <span className="font-mono-tech text-[11px] text-[#1A1B1E] w-14 text-end shrink-0" dir="ltr">
              {cutawayOffset.toFixed(2)} m
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
