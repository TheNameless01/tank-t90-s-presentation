import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Box,
  Globe,
  GraduationCap,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
} from 'lucide-react';
import { TechnicalAcademyView } from './academy/components/TechnicalAcademyView';
import type { Inspect3DOptions } from './academy/components/TurretWeaponVisuals';
import { ENGINE_POWERTRAIN_LESSONS } from './academy/lessonsData';
import { TURRET_WEAPON_LESSONS } from './academy/turretLessonsData';
import { audioController } from './audio';
import { LEARNING_CHAPTERS } from './chapters';
import { BottomTimeline } from './components/BottomTimeline';
import { AssemblyTreeSidebar } from './components/AssemblyTreeSidebar';
import { InspectorSidebar } from './components/InspectorSidebar';
import { SettingsPopover } from './components/SettingsPopover';
import { ViewportOverlay } from './components/ViewportOverlay';
import { T90SEngine } from './engine';
import { I18N } from './i18n';
import { METADATA_BY_ID } from './registryData';
import type {
  AcademyCategoryId,
  AppSection,
  CalloutScreenPin,
  CameraPresetId,
  Language,
} from './types';

export const SimulatorApp: React.FC = () => {
  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<T90SEngine | null>(null);

  // Section & Technical Academy Navigation
  const [activeSection, setActiveSection] = useState<AppSection>('simulator');
  const [academyCategory, setAcademyCategory] =
    useState<AcademyCategoryId>('engine-powertrain');
  const [academyLessonIndices, setAcademyLessonIndices] = useState<
    Record<AcademyCategoryId, number>
  >({
    'engine-powertrain': 0,
    'turret-weapons': 0,
  });
  const [completedLessonIds, setCompletedLessonIds] = useState<Set<string>>(
    () => new Set()
  );
  const [academyReturnContext, setAcademyReturnContext] = useState<{
    category: AcademyCategoryId;
    lessonIndex: number;
  } | null>(null);

  // Language & Layout
  const [lang, setLang] = useState<Language>('en');
  const [sidebarsVisible, setSidebarsVisible] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Scene & Inspection State
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pins, setPins] = useState<CalloutScreenPin[]>([]);
  const [webglLost, setWebglLost] = useState(false);

  // Visualization Modes
  const [globalExplode, setGlobalExplode] = useState(0);
  const [subsystemExplode, setSubsystemExplode] = useState(0);
  const [explodePlaying, setExplodePlaying] = useState(false);
  const [xrayExterior, setXrayExterior] = useState(false);
  const [xrayIds, setXrayIds] = useState<Set<string>>(() => new Set());
  const [cutawayMode, setCutawayMode] = useState(false);
  const [cutawayOffset, setCutawayOffset] = useState(0.08);
  const [isolatedId, setIsolatedId] = useState<string | null>(null);
  const [relationshipMode, setRelationshipMode] = useState(false);
  const [calloutsEnabled, setCalloutsEnabled] = useState(true);
  const [autoFocusEnabled, setAutoFocusEnabled] = useState(false);

  // Guided Learning State
  const [chapterIndex, setChapterIndex] = useState(0);
  const [isGuidedTour, setIsGuidedTour] = useState(true);
  const [tourPlaying, setTourPlaying] = useState(false);

  // Audio State
  const [narrationEnabled, setNarrationEnabled] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [volume, setVolume] = useState(0.6);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const autoFocusRef = useRef(autoFocusEnabled);
  autoFocusRef.current = autoFocusEnabled;

  const isGuidedRef = useRef(isGuidedTour);
  isGuidedRef.current = isGuidedTour;

  const t = I18N[lang];
  const activeChapter = LEARNING_CHAPTERS[chapterIndex] ?? LEARNING_CHAPTERS[0];

  // Mount Three.js engine once
  useEffect(() => {
    const mount = canvasMountRef.current;
    if (!mount) return;

    const engine = new T90SEngine(mount, {
      onSelect: (id) => {
        audioController.playSelect();
        setSelectedId(id);
        setSubsystemExplode(0);
        engine.setSubsystemExplode(id, 0);
        engine.setSelected(id, autoFocusRef.current);
        if (id && isGuidedRef.current) {
          // User clicked directly in 3D: allow seamless transition into free exploration if exploring unrelated component
          // without resetting the scene
        }
      },
      onHover: (id) => {
        setHoveredId(id);
      },
      onCalloutsUpdate: (nextPins) => {
        setPins(nextPins);
      },
      onContextLost: (lost) => {
        setWebglLost(lost);
      },
    });

    engineRef.current = engine;
    audioController.setSpeakingCallback((speaking) => setIsSpeaking(speaking));

    return () => {
      audioController.dispose();
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  // Sync language to engine without resetting scene
  useEffect(() => {
    engineRef.current?.setLanguage(lang);
    document.documentElement.lang = lang;
  }, [lang]);

  // Ensure WebGL canvas resizes whenever panel visibility changes
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      engineRef.current?.resizeAndRender();
    });
    return () => cancelAnimationFrame(raf);
  }, [sidebarsVisible]);

  // Exploded view play/pause smooth oscillator
  useEffect(() => {
    if (!explodePlaying) return;
    let raf = 0;
    let last = performance.now();
    let dir = globalExplode >= 0.98 ? -1 : 1;
    let val = globalExplode;

    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      val += dir * dt * 0.36;
      if (val >= 1) {
        val = 1;
        dir = -1;
      } else if (val <= 0) {
        val = 0;
        dir = 1;
        setExplodePlaying(false);
        setGlobalExplode(0);
        engineRef.current?.setGlobalExplode(0);
        return;
      }
      setGlobalExplode(val);
      engineRef.current?.setGlobalExplode(val);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [explodePlaying]);

  // Apply guided chapter to 3D scene
  const applyChapter = useCallback(
    (idx: number, speakIfEnabled = true) => {
      const clamped = Math.max(0, Math.min(LEARNING_CHAPTERS.length - 1, idx));
      const ch = LEARNING_CHAPTERS[clamped];
      const eng = engineRef.current;
      setChapterIndex(clamped);
      setIsGuidedTour(true);
      setExplodePlaying(false);

      if (eng) {
        eng.setCameraView(ch.cameraPos, ch.cameraTarget);
        setGlobalExplode(ch.explodeTarget);
        eng.setGlobalExplode(ch.explodeTarget);
        setSubsystemExplode(0);
        eng.setSubsystemExplode(null, 0);

        const nextXray = Boolean(ch.xrayExterior);
        setXrayExterior(nextXray);
        eng.setXrayExterior(nextXray);

        const nextCut = Boolean(ch.cutawayMode);
        setCutawayMode(nextCut);
        eng.setCutaway(nextCut, cutawayOffset);

        const nextRel = Boolean(ch.relationshipMode);
        setRelationshipMode(nextRel);
        eng.setRelationshipMode(nextRel);

        setIsolatedId(null);
        eng.setIsolated(null);

        setSelectedId(ch.primaryAssemblyId);
        eng.setSelected(ch.primaryAssemblyId, false);
      }

      if (speakIfEnabled && narrationEnabled) {
        const text =
          lang === 'ar'
            ? `${ch.titleAr}. ${ch.introAr} ${ch.keyTakeawayAr}`
            : `${ch.titleEn}. ${ch.introEn} ${ch.keyTakeawayEn}`;
        audioController.speak(text, lang);
      }
    },
    [cutawayOffset, lang, narrationEnabled]
  );

  // Auto-advance guided tour timer
  useEffect(() => {
    if (!tourPlaying) return;
    const timer = window.setInterval(() => {
      setChapterIndex((prev) => {
        if (prev >= LEARNING_CHAPTERS.length - 1) {
          setTourPlaying(false);
          return prev;
        }
        const next = prev + 1;
        applyChapter(next, true);
        return next;
      });
    }, 6500);
    return () => window.clearInterval(timer);
  }, [tourPlaying, applyChapter]);

  // Handlers
  const handleSelectAssembly = (id: string | null) => {
    audioController.playSelect();
    setSelectedId(id);
    setSubsystemExplode(0);
    engineRef.current?.setSubsystemExplode(id, 0);
    engineRef.current?.setSelected(id, autoFocusEnabled);
  };

  const handleGlobalExplodeChange = (v: number) => {
    setExplodePlaying(false);
    setGlobalExplode(v);
    engineRef.current?.setGlobalExplode(v);
    if (isGuidedTour) setIsGuidedTour(false);
  };

  const handleSubsystemExplodeChange = (v: number) => {
    if (!selectedId) return;
    setSubsystemExplode(v);
    engineRef.current?.setSubsystemExplode(selectedId, v);
  };

  const handleResetExplosion = () => {
    audioController.playModeToggle();
    setExplodePlaying(false);
    setGlobalExplode(0);
    setSubsystemExplode(0);
    engineRef.current?.resetExplosion();
  };

  const handleToggleXrayExterior = () => {
    audioController.playModeToggle();
    const next = !xrayExterior;
    setXrayExterior(next);
    engineRef.current?.setXrayExterior(next);
    if (isGuidedTour) setIsGuidedTour(false);
  };

  const handleToggleXrayAssembly = (id: string) => {
    audioController.playModeToggle();
    const nowActive = engineRef.current?.toggleAssemblyXray(id) ?? false;
    setXrayIds((prev) => {
      const next = new Set(prev);
      if (nowActive) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  const handleToggleCutaway = () => {
    audioController.playModeToggle();
    const next = !cutawayMode;
    setCutawayMode(next);
    engineRef.current?.setCutaway(next, cutawayOffset);
    if (isGuidedTour) setIsGuidedTour(false);
  };

  const handleCutawayOffsetChange = (v: number) => {
    setCutawayOffset(v);
    engineRef.current?.setCutaway(cutawayMode, v);
  };

  const handleToggleIsolate = (id: string) => {
    audioController.playModeToggle();
    const next = isolatedId === id ? null : id;
    setIsolatedId(next);
    engineRef.current?.setIsolated(next);
    if (next) {
      engineRef.current?.focusAssembly(next);
    }
  };

  const handleToggleRelationshipMode = () => {
    audioController.playModeToggle();
    const next = !relationshipMode;
    setRelationshipMode(next);
    engineRef.current?.setRelationshipMode(next);
  };

  const handleCameraPreset = (preset: CameraPresetId) => {
    audioController.playClick(600);
    engineRef.current?.setCameraPreset(preset);
  };

  const handleResetAll = () => {
    audioController.playModeToggle();
    audioController.stopSpeaking();
    setTourPlaying(false);
    setExplodePlaying(false);
    setIsGuidedTour(false);
    setSelectedId(null);
    setIsolatedId(null);
    setXrayExterior(false);
    setXrayIds(new Set());
    setCutawayMode(false);
    setCutawayOffset(0.08);
    setRelationshipMode(false);
    setGlobalExplode(0);
    setSubsystemExplode(0);
    engineRef.current?.resetAll();
  };

  const handleReturnComplete = () => {
    audioController.playModeToggle();
    setIsolatedId(null);
    setXrayExterior(false);
    setXrayIds(new Set());
    setCutawayMode(false);
    setRelationshipMode(false);
    setGlobalExplode(0);
    setSubsystemExplode(0);
    engineRef.current?.setIsolated(null);
    engineRef.current?.clearAllXray();
    engineRef.current?.setCutaway(false, cutawayOffset);
    engineRef.current?.setRelationshipMode(false);
    engineRef.current?.resetExplosion();
    engineRef.current?.setCameraPreset('threeQuarter');
  };

  const handleLanguageSwitch = () => {
    audioController.playClick(700);
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const handleSwitchSection = (nextSection: AppSection) => {
    if (nextSection === activeSection) return;
    audioController.playClick(660);
    audioController.stopSpeaking();
    setActiveSection(nextSection);
    if (nextSection === 'simulator') {
      requestAnimationFrame(() => {
        engineRef.current?.resizeAndRender();
      });
    }
  };

  const handleInspectFromAcademy = (
    assemblyId: string,
    opts?: Inspect3DOptions
  ) => {
    audioController.playSelect();
    audioController.stopSpeaking();
    setTourPlaying(false);
    setIsGuidedTour(false);
    setAcademyReturnContext({
      category: academyCategory,
      lessonIndex: academyLessonIndices[academyCategory],
    });
    setActiveSection('simulator');

    const eng = engineRef.current;
    if (eng) {
      if (opts?.isolate) {
        setIsolatedId(assemblyId);
        eng.setIsolated(assemblyId);
      } else {
        setIsolatedId(null);
        eng.setIsolated(null);
      }

      const nextXray = Boolean(opts?.xrayHull);
      setXrayExterior(nextXray);
      eng.setXrayExterior(nextXray);

      const nextExplode = opts?.explode ?? 0;
      setExplodePlaying(false);
      setGlobalExplode(nextExplode);
      eng.setGlobalExplode(nextExplode);

      const nextCut = Boolean(opts?.cutaway);
      setCutawayMode(nextCut);
      eng.setCutaway(nextCut, cutawayOffset);

      setSelectedId(assemblyId);
      setSubsystemExplode(0);
      eng.setSubsystemExplode(assemblyId, 0);
      eng.setSelected(assemblyId, false);

      requestAnimationFrame(() => {
        eng.resizeAndRender();
        eng.focusAssembly(assemblyId);
      });
    }
  };

  const handleToggleLessonComplete = (lessonId: string) => {
    audioController.playModeToggle();
    setCompletedLessonIds((prev) => {
      const next = new Set(prev);
      if (next.has(lessonId)) next.delete(lessonId);
      else next.add(lessonId);
      return next;
    });
  };

  const handleMarkLessonComplete = (lessonId: string) => {
    setCompletedLessonIds((prev) => {
      if (prev.has(lessonId)) return prev;
      const next = new Set(prev);
      next.add(lessonId);
      return next;
    });
  };

  const selectedMeta = selectedId ? METADATA_BY_ID[selectedId] : null;
  const speechAvailable = audioController.hasVoiceForLanguage(lang);

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="w-screen h-screen flex flex-col bg-[#F4F3EF] text-[#1A1B1E] overflow-hidden"
    >
      {/* TOP BAR */}
      <header className="h-[48px] shrink-0 bg-[#FAF9F6] border-b border-[#D8D5CC] px-2.5 sm:px-3.5 flex items-center justify-between gap-2 sm:gap-3 select-none z-20">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-2.5 h-2.5 bg-[#FF4D1C] shrink-0" aria-hidden="true" />
            <h1 className="text-[13px] sm:text-[13.5px] font-semibold tracking-tight text-[#1A1B1E] truncate max-w-[125px] sm:max-w-[220px] lg:max-w-none">
              {t.appTitle}
            </h1>
          </div>

          {/* MAIN SECTION SWITCHER */}
          <nav className="flex items-center border border-[#D8D5CC] bg-[#F4F3EF] shrink-0" aria-label="Main Navigation">
            <button
              type="button"
              onClick={() => handleSwitchSection('simulator')}
              className={`flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold border-e border-[#D8D5CC] transition-colors whitespace-nowrap ${
                activeSection === 'simulator'
                  ? 'bg-[#1A1B1E] text-white'
                  : 'text-[#1A1B1E] hover:bg-[#ECEAE3]'
              }`}
            >
              <Box className="w-3.5 h-3.5 text-[#FF4D1C]" />
              <span>{t.navSimulator}</span>
            </button>
            <button
              type="button"
              onClick={() => handleSwitchSection('academy')}
              className={`flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                activeSection === 'academy'
                  ? 'bg-[#1A1B1E] text-white'
                  : 'text-[#1A1B1E] hover:bg-[#ECEAE3]'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5 text-[#0284C7]" />
              <span>{t.navAcademy}</span>
            </button>
          </nav>

          <span className="hidden xl:inline text-[11.5px] text-[#5C5E64] truncate">
            {t.variantNotice}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {activeSection === 'simulator' && selectedMeta && (
            <span className="hidden xl:inline font-mono-tech text-[11px] text-[#5C5E64] me-1" dir="ltr">
              {selectedMeta.id}
            </span>
          )}

          {activeSection === 'simulator' && (
            <button
              type="button"
              onClick={() => {
                audioController.playClick();
                setSidebarsVisible((v) => !v);
              }}
              aria-label={sidebarsVisible ? t.hudHideSidebars : t.hudShowSidebars}
              title={sidebarsVisible ? t.hudHideSidebars : t.hudShowSidebars}
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium border border-[#D8D5CC] bg-[#F4F3EF] hover:border-[#1A1B1E] text-[#1A1B1E] whitespace-nowrap shrink-0"
            >
              {sidebarsVisible ? (
                <PanelLeftClose className="w-3.5 h-3.5" />
              ) : (
                <PanelLeftOpen className="w-3.5 h-3.5" />
              )}
              <span className="hidden sm:inline">
                {sidebarsVisible ? t.hudHideSidebars : t.hudShowSidebars}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={handleLanguageSwitch}
            className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold border border-[#1A1B1E] bg-[#FAF9F6] hover:bg-[#1A1B1E] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <Globe className="w-3.5 h-3.5 text-[#FF4D1C]" />
            <span>{t.languageToggle}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              audioController.playClick();
              setSettingsOpen((o) => !o);
            }}
            aria-label={t.settings}
            title={t.settings}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium border whitespace-nowrap shrink-0 ${
              settingsOpen
                ? 'bg-[#1A1B1E] text-white border-[#1A1B1E]'
                : 'border-[#D8D5CC] bg-[#F4F3EF] hover:border-[#1A1B1E] text-[#1A1B1E]'
            }`}
          >
            <Settings className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.settings}</span>
          </button>
        </div>
      </header>

      {/* SETTINGS POPOVER */}
      <SettingsPopover
        lang={lang}
        t={t}
        open={settingsOpen}
        narrationEnabled={narrationEnabled}
        sfxEnabled={sfxEnabled}
        volume={volume}
        calloutsEnabled={calloutsEnabled}
        autoFocusEnabled={autoFocusEnabled}
        speechAvailable={speechAvailable}
        onClose={() => setSettingsOpen(false)}
        onToggleNarration={() => {
          const next = !narrationEnabled;
          setNarrationEnabled(next);
          audioController.narrationEnabled = next;
          if (!next) audioController.stopSpeaking();
        }}
        onToggleSfx={() => {
          const next = !sfxEnabled;
          setSfxEnabled(next);
          audioController.sfxEnabled = next;
        }}
        onVolumeChange={(v) => {
          setVolume(v);
          audioController.volume = v;
        }}
        onToggleCallouts={() => {
          const next = !calloutsEnabled;
          setCalloutsEnabled(next);
          engineRef.current?.setCalloutsEnabled(next);
        }}
        onToggleAutoFocus={() => setAutoFocusEnabled((v) => !v)}
      />

      {/* PRESERVED 3D SIMULATOR WORKSPACE */}
      <div
        className={
          activeSection === 'simulator'
            ? 'flex-1 min-h-0 flex flex-col overflow-hidden'
            : 'hidden'
        }
      >
        {academyReturnContext !== null && (() => {
          const returnList =
            academyReturnContext.category === 'turret-weapons'
              ? TURRET_WEAPON_LESSONS
              : ENGINE_POWERTRAIN_LESSONS;
          const returnLesson = returnList[academyReturnContext.lessonIndex];
          return (
            <div className="shrink-0 bg-[#1A1B1E] text-white px-4 py-1.5 border-b border-[#D8D5CC] flex items-center justify-between gap-3 text-[11.5px]">
              <div className="flex items-center gap-2 min-w-0">
                <GraduationCap className="w-3.5 h-3.5 text-[#FF4D1C] shrink-0" />
                <span className="font-semibold text-[#FF4D1C] shrink-0">
                  {t.academyContextBanner}:
                </span>
                <span className="truncate text-[#FAF9F6]">
                  {returnLesson?.number} ·{' '}
                  {lang === 'ar'
                    ? returnLesson?.titleAr
                    : returnLesson?.titleEn}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setAcademyCategory(academyReturnContext.category);
                    setAcademyLessonIndices((prev) => ({
                      ...prev,
                      [academyReturnContext.category]:
                        academyReturnContext.lessonIndex,
                    }));
                    handleSwitchSection('academy');
                  }}
                  className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold bg-[#FF4D1C] hover:bg-[#0284C7] text-white transition-colors"
                >
                  {lang === 'ar' ? (
                    <ArrowRight className="w-3.5 h-3.5" />
                  ) : (
                    <ArrowLeft className="w-3.5 h-3.5" />
                  )}
                  <span>{t.academyBackToAcademy}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAcademyReturnContext(null)}
                  className="px-2 py-1 text-[11px] text-[#B8B4A8] hover:text-white"
                >
                  {t.close}
                </button>
              </div>
            </div>
          );
        })()}

        <div className="relative flex-1 min-h-0 flex overflow-hidden">
        {sidebarsVisible && (
          <div className="h-full shrink-0 max-lg:absolute max-lg:inset-y-0 max-lg:start-0 max-lg:z-30 max-lg:shadow-lg">
            <AssemblyTreeSidebar
              lang={lang}
              t={t}
              selectedId={selectedId}
              hoveredId={hoveredId}
              isolatedId={isolatedId}
              xrayIds={xrayIds}
              onSelect={(id) => handleSelectAssembly(id)}
            />
          </div>
        )}

        {/* CENTER 3D VIEWPORT */}
        <main className="relative flex-1 min-w-0 h-full cad-grid-bg overflow-hidden">
          <div ref={canvasMountRef} className="w-full h-full" />
          <ViewportOverlay
            lang={lang}
            t={t}
            pins={pins}
            selectedId={selectedId}
            globalExplode={globalExplode}
            subsystemExplode={subsystemExplode}
            explodePlaying={explodePlaying}
            xrayExterior={xrayExterior}
            cutawayMode={cutawayMode}
            cutawayOffset={cutawayOffset}
            isolatedId={isolatedId}
            relationshipMode={relationshipMode}
            webglLost={webglLost}
            onSelectPin={(id) => handleSelectAssembly(id)}
            onCameraPreset={handleCameraPreset}
            onResetCamera={() => handleCameraPreset('threeQuarter')}
            onGlobalExplodeChange={handleGlobalExplodeChange}
            onSubsystemExplodeChange={handleSubsystemExplodeChange}
            onToggleExplodePlay={() => {
              audioController.playModeToggle();
              setExplodePlaying((p) => !p);
            }}
            onResetExplosion={handleResetExplosion}
            onToggleXrayExterior={handleToggleXrayExterior}
            onToggleCutaway={handleToggleCutaway}
            onCutawayOffsetChange={handleCutawayOffsetChange}
            onToggleIsolateSelected={() => {
              if (isolatedId) handleToggleIsolate(isolatedId);
              else if (selectedId) handleToggleIsolate(selectedId);
            }}
            onToggleRelationshipMode={handleToggleRelationshipMode}
            onResetAll={handleResetAll}
          />
        </main>

        {sidebarsVisible && (
          <div className="h-full shrink-0 max-lg:absolute max-lg:inset-y-0 max-lg:end-0 max-lg:z-30 max-lg:shadow-lg">
            <InspectorSidebar
              lang={lang}
              t={t}
              selectedId={selectedId}
              isolatedId={isolatedId}
              xrayIds={xrayIds}
              relationshipMode={relationshipMode}
              activeChapter={activeChapter}
              isGuidedTour={isGuidedTour}
              isSpeaking={isSpeaking}
              onSelect={(id) => handleSelectAssembly(id)}
              onFocusCamera={(id) => {
                audioController.playClick();
                engineRef.current?.focusAssembly(id);
              }}
              onToggleIsolate={handleToggleIsolate}
              onToggleXray={handleToggleXrayAssembly}
              onToggleRelationshipMode={handleToggleRelationshipMode}
              onReturnComplete={handleReturnComplete}
              onSpeakSelection={(txt) => audioController.speak(txt, lang)}
              onStopSpeaking={() => audioController.stopSpeaking()}
            />
          </div>
        )}
      </div>

      {/* BOTTOM GUIDED LEARNING TIMELINE */}
      <BottomTimeline
        lang={lang}
        t={t}
        chapterIndex={chapterIndex}
        isGuidedTour={isGuidedTour}
        tourPlaying={tourPlaying}
        onSelectChapter={(idx) => {
          audioController.playClick();
          applyChapter(idx, true);
        }}
        onPrev={() => {
          if (chapterIndex > 0) {
            audioController.playClick();
            applyChapter(chapterIndex - 1, true);
          }
        }}
        onNext={() => {
          if (chapterIndex < LEARNING_CHAPTERS.length - 1) {
            audioController.playClick();
            applyChapter(chapterIndex + 1, true);
          }
        }}
        onToggleTourPlay={() => {
          audioController.playModeToggle();
          if (!tourPlaying && !isGuidedTour) {
            applyChapter(chapterIndex, true);
          }
          setTourPlaying((p) => !p);
        }}
        onToggleGuidedMode={() => {
          audioController.playModeToggle();
          if (isGuidedTour) {
            setIsGuidedTour(false);
            setTourPlaying(false);
          } else {
            applyChapter(chapterIndex, false);
          }
        }}
      />
      </div>

      {/* TECHNICAL ACADEMY WORKSPACE */}
      {activeSection === 'academy' && (
        <TechnicalAcademyView
          lang={lang}
          t={t}
          categoryId={academyCategory}
          lessonIndex={academyLessonIndices[academyCategory]}
          completedIds={completedLessonIds}
          isSpeaking={isSpeaking}
          onSelectCategory={(cat) => {
            audioController.playClick();
            audioController.stopSpeaking();
            setAcademyCategory(cat);
          }}
          onSelectLesson={(idx) => {
            audioController.playClick();
            audioController.stopSpeaking();
            setAcademyLessonIndices((prev) => ({
              ...prev,
              [academyCategory]: idx,
            }));
          }}
          onToggleComplete={handleToggleLessonComplete}
          onMarkComplete={handleMarkLessonComplete}
          onInspectIn3D={handleInspectFromAcademy}
          onSpeakText={(txt) => audioController.speak(txt, lang)}
          onStopSpeaking={() => audioController.stopSpeaking()}
        />
      )}
    </div>
  );
};
