import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Compass,
  Download,
  Film,
  GitFork,
  History,
  Languages,
  Layers,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import StudySidebar from './components/StudySidebar';
import TopperAnswerPanel from './components/TopperAnswerPanel';
import VideoExplainerOverlay from './components/VideoExplainerOverlay';
import {
  getChapterHinglish,
  SUBJECT_CHAPTERS_MAP,
  SUBJECT_META,
} from './data/allSubjectsData';
import {
  ExplainLang,
  useExplainerAudio,
  VideoBeat,
} from './hooks/useExplainerAudio';
import HistoryThreeStage from './three/HistoryThreeStage';
import { getTimelineStationTransform, InteractiveMeshMeta } from './three/historyScenes';
import { SubjectId, ViewMode } from './types/cbse';

const CHECKLIST_KEY = 'cbse12.history3d.completed.v1';

function loadCompletedTopics(): Set<string> {
  try {
    const raw = localStorage.getItem(CHECKLIST_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return new Set(Array.isArray(arr) ? arr.map(String) : []);
  } catch {
    return new Set();
  }
}

export default function App() {
  const [activeSubject, setActiveSubject] = useState<SubjectId>('history');
  const [activePartFilter, setActivePartFilter] = useState<string>('all');

  const subjectChapters = useMemo(
    () => SUBJECT_CHAPTERS_MAP[activeSubject],
    [activeSubject],
  );
  const subjectMeta = SUBJECT_META[activeSubject];

  const visibleChapters = useMemo(
    () =>
      activePartFilter === 'all'
        ? subjectChapters
        : subjectChapters.filter((c) => c.part === activePartFilter),
    [activePartFilter, subjectChapters],
  );

  const [activeChapterId, setActiveChapterId] = useState<string>(subjectChapters[0].id);
  const activeChapter = useMemo(
    () => subjectChapters.find((c) => c.id === activeChapterId) ?? subjectChapters[0],
    [activeChapterId, subjectChapters],
  );
  const activeThemeIndex = useMemo(
    () => Math.max(0, subjectChapters.findIndex((c) => c.id === activeChapter.id)),
    [activeChapter.id, subjectChapters],
  );

  const [viewMode, setViewMode] = useState<ViewMode>('chapter');
  const [explainLang, setExplainLang] = useState<ExplainLang>('hinglish');
  const [autoWalk, setAutoWalk] = useState(false);
  const [exploreMode, setExploreMode] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(
    activeChapter.topics[0]?.id ?? null,
  );
  const [selectedMindMapNodeId, setSelectedMindMapNodeId] = useState<string | null>(
    activeChapter.mindMapNodes[0]?.id ?? null,
  );
  const [panelCollapsed, setPanelCollapsed] = useState(false);
  const [completedTopics, setCompletedTopics] = useState<Set<string>>(() => loadCompletedTopics());
  const [cameraRequest, setCameraRequest] = useState<{
    position: [number, number, number];
    target: [number, number, number];
    nonce: number;
  } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_KEY, JSON.stringify(Array.from(completedTopics)));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedTopics]);

  const activeTopic = useMemo(
    () => activeChapter.topics.find((t) => t.id === selectedTopicId) ?? activeChapter.topics[0],
    [activeChapter, selectedTopicId],
  );

  const handleVideoSceneFocus = useCallback((beat: VideoBeat) => {
    setAutoWalk(false);
    setViewMode('chapter');
    if (beat.topicId) {
      setSelectedTopicId(beat.topicId);
    }
    setCameraRequest({
      position: beat.cameraPosition,
      target: beat.cameraTarget,
      nonce: Date.now(),
    });
  }, []);

  const audio = useExplainerAudio({
    chapter: activeChapter,
    explainLang,
    onSceneFocus: handleVideoSceneFocus,
  });

  const selectChapterAndTopic = useCallback(
    (chapterId: string, topicId?: string, overrideChapters = subjectChapters) => {
      const idx = overrideChapters.findIndex((c) => c.id === chapterId);
      if (idx === -1) return;
      const ch = overrideChapters[idx];
      setActiveChapterId(ch.id);
      const nextTopic = (topicId && ch.topics.find((t) => t.id === topicId)) || ch.topics[0];
      setSelectedTopicId(nextTopic?.id ?? null);
      setSelectedMindMapNodeId(ch.mindMapNodes[0]?.id ?? null);

      if (viewMode === 'chapter') {
        setCameraRequest({
          position: ch.defaultCamera.position,
          target: ch.defaultCamera.target,
          nonce: Date.now(),
        });
      } else if (viewMode === 'timeline') {
        const tr = getTimelineStationTransform(idx, overrideChapters.length);
        setCameraRequest({
          position: tr.cameraPosition,
          target: tr.cameraTarget,
          nonce: Date.now(),
        });
      }
    },
    [subjectChapters, viewMode],
  );

  const handleSelectSubject = useCallback(
    (nextSub: SubjectId) => {
      if (nextSub === activeSubject) return;
      audio.stop();
      setAutoWalk(false);
      setActiveSubject(nextSub);
      setActivePartFilter('all');
      const nextList = SUBJECT_CHAPTERS_MAP[nextSub];
      const firstCh = nextList[0];
      if (firstCh) {
        selectChapterAndTopic(firstCh.id, undefined, nextList);
      }
    },
    [activeSubject, audio, selectChapterAndTopic],
  );

  const handleSelectPartFilter = useCallback(
    (part: string) => {
      setActivePartFilter(part);
      setAutoWalk(false);
      if (part !== 'all' && activeChapter.part !== part) {
        const firstInPart = subjectChapters.find((c) => c.part === part);
        if (firstInPart) selectChapterAndTopic(firstInPart.id);
      }
    },
    [activeChapter.part, selectChapterAndTopic, subjectChapters],
  );

  const stepTimelineBy = useCallback(
    (delta: number) => {
      const nextIdx = Math.max(0, Math.min(subjectChapters.length - 1, activeThemeIndex + delta));
      const target = subjectChapters[nextIdx];
      if (target) selectChapterAndTopic(target.id);
    },
    [activeThemeIndex, selectChapterAndTopic, subjectChapters],
  );

  // Auto-walk one by one along chronological/sequential chapters
  useEffect(() => {
    if (!autoWalk) return;
    const id = window.setInterval(() => {
      setActiveChapterId((currId) => {
        const currIdx = subjectChapters.findIndex((c) => c.id === currId);
        const nextIdx = currIdx + 1 >= subjectChapters.length ? 0 : currIdx + 1;
        const nextCh = subjectChapters[nextIdx];
        setSelectedTopicId(nextCh.topics[0]?.id ?? null);
        setSelectedMindMapNodeId(nextCh.mindMapNodes[0]?.id ?? null);
        return nextCh.id;
      });
    }, 4500);
    return () => window.clearInterval(id);
  }, [autoWalk, subjectChapters]);

  const handleSelectTopic = useCallback(
    (topicId: string) => {
      const topic = activeChapter.topics.find((t) => t.id === topicId);
      if (!topic) return;
      setSelectedTopicId(topic.id);
      setPanelCollapsed(false);
      if (viewMode === 'chapter') {
        setCameraRequest({
          position: topic.cameraPosition,
          target: topic.cameraTarget,
          nonce: Date.now(),
        });
      }
    },
    [activeChapter, viewMode],
  );

  const handleToggleComplete = useCallback((topicId: string) => {
    setCompletedTopics((prev) => {
      const next = new Set(prev);
      if (next.has(topicId)) next.delete(topicId);
      else next.add(topicId);
      return next;
    });
  }, []);

  const handleResetView = useCallback(() => {
    if (viewMode === 'timeline') {
      const tr = getTimelineStationTransform(activeThemeIndex, subjectChapters.length);
      setCameraRequest({ position: tr.cameraPosition, target: tr.cameraTarget, nonce: Date.now() });
    } else if (viewMode === 'book') {
      setCameraRequest({ position: [0, 4.4, 4.6], target: [0, 1.05, 0.1], nonce: Date.now() });
    } else if (viewMode === 'mindmap') {
      setCameraRequest({ position: [0.3, 4.6, 6.8], target: [0, 1.45, 0], nonce: Date.now() });
    } else {
      setCameraRequest({
        position: activeChapter.defaultCamera.position,
        target: activeChapter.defaultCamera.target,
        nonce: Date.now(),
      });
    }
  }, [viewMode, activeThemeIndex, activeChapter, subjectChapters.length]);

  const handleSelectObject = useCallback(
    (meta: InteractiveMeshMeta | null) => {
      if (!meta) return;
      setAutoWalk(false);
      setPanelCollapsed(false);

      if (meta.kind === 'timeline-chapter' || meta.kind === 'book-page') {
        selectChapterAndTopic(meta.targetId);
        return;
      }

      if (meta.kind === 'mindmap-node') {
        setSelectedMindMapNodeId(meta.targetId);
        const node = activeChapter.mindMapNodes.find((n) => n.id === meta.targetId);
        if (node) {
          setSelectedTopicId(node.topicId);
          setCameraRequest({
            position: [node.position[0] + 2.4, node.position[1] + 2.0, node.position[2] + 3.2],
            target: node.position,
            nonce: Date.now(),
          });
        }
        return;
      }

      handleSelectTopic(meta.targetId);
    },
    [activeChapter, handleSelectTopic, selectChapterAndTopic],
  );

  const handleWatchFullVideo = useCallback(() => {
    setAutoWalk(false);
    setExploreMode(false);
    setViewMode('chapter');
    setVideoOpen(true);
    audio.playBeat(0, true);
  }, [audio]);

  const handlePlayActiveTopic = useCallback(() => {
    setAutoWalk(false);
    setExploreMode(false);
    setViewMode('chapter');
    setVideoOpen(true);
    const topicBeatIdx = audio.beats.findIndex((b) => b.topicId === activeTopic?.id);
    audio.playBeat(topicBeatIdx >= 0 ? topicBeatIdx : 0, true);
  }, [activeTopic?.id, audio]);

  const handleFallbackDeviceVoice = useCallback(() => {
    audio.clearError();
    audio.changeVoiceId('device:default');
    audio.playBeat(audio.beatIndex, true, 'device:default');
  }, [audio]);

  const accentHex = activeChapter.accentHex;
  const activeChapterHinglish = getChapterHinglish(activeChapter);

  return (
    <div className="min-h-screen lg:h-screen w-full lg:overflow-hidden flex flex-col bg-[#090d16] text-slate-100">
      {/* Strict 3-Zone Top Header */}
      <header className="h-14 shrink-0 flex items-center justify-between gap-4 px-4 sm:px-5 border-b border-white/10 bg-[#0b0f19]">
        <div className="font-display text-base font-semibold tracking-tight text-slate-100 whitespace-nowrap shrink-0 flex items-center gap-2">
          <span style={{ color: accentHex }}>◆</span>
          <span>{subjectMeta.titleText}</span>
        </div>

        <nav aria-label="3D View Modes" className="hidden md:flex items-center gap-6 text-xs font-medium">
          {(
            [
              { id: 'chapter', label: '3D Chapter' },
              { id: 'timeline', label: '3D Timeline' },
              { id: 'book', label: '3D Book' },
              { id: 'mindmap', label: '3D Mind Map' },
            ] as { id: ViewMode; label: string }[]
          ).map((tab) => {
            const active = viewMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setAutoWalk(false);
                  setViewMode(tab.id);
                }}
                className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <span>{tab.label}</span>
                {active && (
                  <span
                    style={{ backgroundColor: accentHex }}
                    className="absolute left-0 right-0 -bottom-[17px] h-0.5"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setExplainLang((l) => (l === 'hinglish' ? 'english' : 'hinglish'))}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/14 bg-[#121927] text-xs font-medium text-slate-200 hover:border-white/30 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            <Languages className="w-3.5 h-3.5" style={{ color: accentHex }} />
            <span>{explainLang === 'hinglish' ? 'Hinglish: ON' : 'English Mode'}</span>
          </button>

          <button
            type="button"
            onClick={() => setPanelCollapsed((c) => !c)}
            style={{ backgroundColor: accentHex }}
            className="px-4 py-2 rounded-lg text-xs font-semibold text-[#090d16] whitespace-nowrap shrink-0 cursor-pointer transition-opacity hover:opacity-90"
          >
            {panelCollapsed ? 'Show Explainer' : 'Hide Explainer'}
          </button>
        </div>
      </header>

      {/* Main 3-Pane Workspace */}
      <main className="flex-1 min-h-0 flex flex-col lg:flex-row relative lg:overflow-hidden">
        {/* Left Study Sidebar */}
        <StudySidebar
          activeSubject={activeSubject}
          onSelectSubject={handleSelectSubject}
          activePartFilter={activePartFilter}
          onSelectPartFilter={handleSelectPartFilter}
          visibleChapters={visibleChapters}
          allSubjectChapters={subjectChapters}
          activeChapter={activeChapter}
          onSelectChapter={(chId) => {
            setAutoWalk(false);
            selectChapterAndTopic(chId);
          }}
          selectedTopicId={selectedTopicId}
          onSelectTopic={handleSelectTopic}
          completedTopicIds={completedTopics}
          onToggleTopicComplete={handleToggleComplete}
        />

        {/* Center Column: Pure Unobstructed 3D Model + Written Explanation Strictly Below */}
        <section
          aria-label="Interactive 3D Workspace"
          className="flex-1 min-w-0 flex flex-col lg:h-full overflow-hidden bg-[#090d16]"
        >
          {/* Compact Controls Bar Outside the 3D Viewport */}
          <div className="shrink-0 px-3.5 py-2 border-b border-white/10 bg-[#0b101b] flex flex-wrap items-center justify-between md:justify-end gap-2">
            <div className="md:hidden flex items-center gap-1 p-1 rounded-lg border border-white/12 bg-[#0d121c]">
              {(
                [
                  { id: 'chapter', label: '3D Scene', Icon: Layers },
                  { id: 'timeline', label: 'Timeline', Icon: History },
                  { id: 'book', label: 'Book', Icon: BookOpen },
                  { id: 'mindmap', label: 'Mind Map', Icon: GitFork },
                ] as const
              ).map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setAutoWalk(false);
                    setViewMode(id);
                  }}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors whitespace-nowrap ${
                    viewMode === id ? 'bg-white/12 text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (videoOpen) {
                    audio.stop();
                    setVideoOpen(false);
                  } else {
                    handleWatchFullVideo();
                  }
                }}
                style={{
                  borderColor: videoOpen ? accentHex : `${accentHex}85`,
                  backgroundColor: videoOpen ? accentHex : '#0d121c',
                  color: videoOpen ? '#090d16' : accentHex,
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                <Film className="w-3.5 h-3.5" />
                <span>{videoOpen ? 'Close Video Mode' : 'Watch 3D Video'}</span>
              </button>

              {viewMode === 'timeline' && (
                <button
                  type="button"
                  onClick={() => setViewMode('chapter')}
                  style={{ borderColor: accentHex, color: accentHex }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border bg-[#0d121c] text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer hover:bg-white/5"
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Explore {activeChapter.chapterCode}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  const next = !exploreMode;
                  setExploreMode(next);
                  if (next) {
                    setAutoWalk(false);
                    audio.stop();
                  }
                }}
                style={{
                  borderColor: exploreMode ? accentHex : 'rgba(255,255,255,0.12)',
                  backgroundColor: exploreMode ? `${accentHex}24` : 'rgba(13,18,28,0.95)',
                  color: exploreMode ? accentHex : '#e2e8f0',
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>{exploreMode ? 'Explore: ON' : 'Explore Mode'}</span>
              </button>

              <a
                href="/cbse-12-humanities-3d-explainer.html"
                download="cbse-12-humanities-3d-explainer.html"
                title="Download Self-Contained Single HTML Version"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/12 bg-[#0d121c] text-xs font-medium text-slate-200 hover:text-white hover:border-white/25 transition-colors whitespace-nowrap cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" style={{ color: accentHex }} />
                <span>Single HTML</span>
              </a>

              <button
                type="button"
                onClick={handleResetView}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/12 bg-[#0d121c] text-xs font-medium text-slate-200 hover:text-white hover:border-white/25 transition-colors whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset View</span>
              </button>
            </div>
          </div>

          {/* Pure Unobstructed 3D Canvas Stage (no labels, no cards, no captions over the 3D model) */}
          <div
            aria-label="Interactive 3D Canvas"
            data-testid="three-canvas-section"
            className="relative w-full h-[46vh] min-h-[300px] lg:h-auto lg:flex-1 lg:min-h-[290px] overflow-hidden"
          >
            <HistoryThreeStage
              allChapters={subjectChapters}
              chapter={activeChapter}
              activeThemeIndex={activeThemeIndex}
              viewMode={viewMode}
              selectedTopicId={selectedTopicId}
              selectedMindMapNodeId={selectedMindMapNodeId}
              onSelectObject={handleSelectObject}
              cameraRequest={cameraRequest}
            />
          </div>

          {/* Written Explanations, Narration Captions & Chapter Stepper Strictly Below the 3D Model */}
          <div
            aria-label="Written Explanation Below 3D Model"
            data-testid="below-3d-explanation"
            className="shrink-0 lg:max-h-[45%] overflow-y-auto forma-scroll border-t border-white/10 bg-[#0b101b] p-3 space-y-2.5"
          >
            <VideoExplainerOverlay
              open={videoOpen}
              onClose={() => setVideoOpen(false)}
              accentHex={accentHex}
              beats={audio.beats}
              beatIndex={audio.beatIndex}
              currentBeat={audio.currentBeat}
              activeWordIndex={audio.activeWordIndex}
              playing={audio.playing}
              paused={audio.paused}
              muted={audio.muted}
              speed={audio.audioPrefs.speed}
              loading={audio.loading}
              error={audio.error}
              notice={audio.notice}
              progress={audio.progress}
              currentTimeSec={audio.currentTimeSec}
              durationSec={audio.durationSec}
              onTogglePlayPause={audio.togglePlayPause}
              onReplay={audio.replay}
              onToggleMute={audio.toggleMute}
              onChangeSpeed={audio.changeSpeed}
              onSelectBeat={(idx) => audio.playBeat(idx, true)}
              onSeekProgress={audio.seekProgress}
              onStop={audio.stop}
              onFallbackDeviceVoice={handleFallbackDeviceVoice}
              canFallbackDevice={!audio.audioPrefs.voiceId.startsWith('device:') && audio.speechSupported}
            />

            {activeTopic && (
              <div className="rounded-xl border border-white/12 bg-[#0f1624] p-3">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 text-[10.5px] font-mono">
                      <span style={{ color: accentHex }} className="font-semibold">
                        {activeChapter.chapterCode} · {activeTopic.marksTag}
                      </span>
                      <span className="text-slate-500">·</span>
                      <span className="text-slate-400">{activeTopic.subtitle}</span>
                    </div>
                    <h3 className="text-sm font-semibold text-white leading-snug mt-0.5">
                      {activeTopic.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-1 shrink-0">
                    {activeChapter.topics.map((t, idx) => {
                      const active = t.id === activeTopic.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => handleSelectTopic(t.id)}
                          style={{
                            borderColor: active ? accentHex : 'rgba(255,255,255,0.12)',
                            backgroundColor: active ? `${accentHex}22` : 'rgba(255,255,255,0.03)',
                            color: active ? '#ffffff' : '#94a3b8',
                          }}
                          className="px-2 py-1 rounded-md border text-[11px] font-medium cursor-pointer transition-colors"
                        >
                          {idx + 1}. {t.title.split(' ').slice(0, 2).join(' ')}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs leading-relaxed text-slate-200">
                  <div className="p-2.5 rounded-lg bg-[#090d16] border border-white/8">
                    <span style={{ color: accentHex }} className="block text-[10px] font-bold uppercase tracking-wider mb-0.5">
                      {explainLang === 'hinglish' ? 'Samjho · Written Explanation' : 'Core Summary'}
                    </span>
                    <p>{activeTopic.intro}</p>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#090d16] border border-white/8">
                    <span style={{ color: accentHex }} className="block text-[10px] font-bold uppercase tracking-wider mb-0.5">
                      Board-Exam Key Fact
                    </span>
                    <p>{activeTopic.threeMarkPoints[0]?.map((s) => s.text).join('') || activeTopic.intro}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Sequential Chapter Stepper */}
            <div className="w-full px-3.5 py-2 rounded-xl border border-white/12 bg-[#0d121c]">
              <div className="flex items-center justify-between gap-3 mb-1.5">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      style={{ color: accentHex }}
                      className="font-mono text-xs font-semibold shrink-0"
                    >
                      {activeChapter.chapterCode} ({activeChapter.eraLabel})
                    </span>
                    <span className="text-xs font-medium text-slate-100 truncate">
                      {activeChapter.title}
                    </span>
                  </div>
                  {explainLang === 'hinglish' && activeChapterHinglish && (
                    <p className="text-[11px] text-slate-300/85 truncate mt-0.5">
                      {activeChapterHinglish.tagline}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setAutoWalk(false);
                      stepTimelineBy(-1);
                    }}
                    disabled={activeThemeIndex <= 0}
                    aria-label="Previous Chapter"
                    className="flex items-center gap-1 px-2 py-1 rounded-md border border-white/12 text-[11px] font-medium text-slate-200 hover:bg-white/5 disabled:opacity-35 cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Prev</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAutoWalk((w) => !w)}
                    style={{
                      backgroundColor: autoWalk ? accentHex : 'rgba(255,255,255,0.06)',
                      color: autoWalk ? '#090d16' : '#f1f5f9',
                    }}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer transition-colors whitespace-nowrap"
                  >
                    {autoWalk ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                    <span>{autoWalk ? 'Pause Walk' : 'Auto-Walk'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setAutoWalk(false);
                      stepTimelineBy(1);
                    }}
                    disabled={activeThemeIndex >= subjectChapters.length - 1}
                    aria-label="Next Chapter"
                    className="flex items-center gap-1 px-2 py-1 rounded-md border border-white/12 text-[11px] font-medium text-slate-200 hover:bg-white/5 disabled:opacity-35 cursor-pointer"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Responsive Sequential Chapter Number Grid (12 to 17 chapters) */}
              <div className="grid grid-cols-9 sm:grid-cols-12 lg:grid-cols-[repeat(auto-fit,minmax(26px,1fr))] gap-1">
                {subjectChapters.map((ch, idx) => {
                  const isActive = idx === activeThemeIndex;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      title={`${ch.chapterCode} (${ch.eraLabel}) · ${ch.shortTitle}`}
                      onClick={() => {
                        setAutoWalk(false);
                        selectChapterAndTopic(ch.id);
                      }}
                      style={{
                        borderColor: isActive ? ch.accentHex : 'rgba(255,255,255,0.1)',
                        backgroundColor: isActive ? ch.accentHex : 'rgba(255,255,255,0.03)',
                        color: isActive ? '#090d16' : '#cbd5e1',
                      }}
                      className="py-1 rounded-md border font-mono text-[10.5px] font-semibold text-center transition-colors cursor-pointer hover:border-white/30"
                    >
                      {String(ch.themeNumber).padStart(2, '0')}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Right Collapsible CBSE Topper & Hinglish Explainer */}
        {activeTopic && (
          <TopperAnswerPanel
            chapter={activeChapter}
            topic={activeTopic}
            explainLang={explainLang}
            onChangeExplainLang={setExplainLang}
            collapsed={panelCollapsed}
            onToggleCollapse={() => setPanelCollapsed((c) => !c)}
            isCompleted={completedTopics.has(activeTopic.id)}
            onToggleComplete={handleToggleComplete}
            onSelectTopic={handleSelectTopic}
            audioPlaying={audio.playing}
            audioLoading={audio.loading}
            audioError={audio.error}
            audioNotice={audio.notice}
            audioPrefs={audio.audioPrefs}
            deviceVoices={audio.deviceVoices}
            speechSupported={audio.speechSupported}
            onPlayTopicAudio={handlePlayActiveTopic}
            onWatchFullVideo={handleWatchFullVideo}
            onStopAudio={audio.stop}
            onChangeVoiceId={audio.changeVoiceId}
            onChangeSpeed={audio.changeSpeed}
            onFallbackDeviceVoice={handleFallbackDeviceVoice}
          />
        )}
      </main>
    </div>
  );
}
