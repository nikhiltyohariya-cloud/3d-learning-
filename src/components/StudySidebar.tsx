import { Check, ChevronDown, Clock, Pause, Play, RotateCcw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SUBJECT_META, SUBJECT_ORDER } from '../data/allSubjectsData';
import { SubjectChapter, SubjectId } from '../types/cbse';

interface StudySidebarProps {
  activeSubject: SubjectId;
  onSelectSubject: (subject: SubjectId) => void;
  activePartFilter: string;
  onSelectPartFilter: (part: string) => void;
  visibleChapters: SubjectChapter[];
  allSubjectChapters: SubjectChapter[];
  activeChapter: SubjectChapter;
  onSelectChapter: (chapterId: string) => void;
  selectedTopicId: string | null;
  onSelectTopic: (topicId: string) => void;
  completedTopicIds: Set<string>;
  onToggleTopicComplete: (topicId: string) => void;
}

const FOCUS_SECONDS = 25 * 60;

export default function StudySidebar({
  activeSubject,
  onSelectSubject,
  activePartFilter,
  onSelectPartFilter,
  visibleChapters,
  allSubjectChapters,
  activeChapter,
  onSelectChapter,
  selectedTopicId,
  onSelectTopic,
  completedTopicIds,
  onToggleTopicComplete,
}: StudySidebarProps) {
  const subjectMeta = SUBJECT_META[activeSubject];
  const accentHex = activeChapter.accentHex;

  const [timerOpen, setTimerOpen] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(FOCUS_SECONDS);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const totalTopics = allSubjectChapters.reduce((sum, ch) => sum + ch.topics.length, 0);
  const totalDone = allSubjectChapters.reduce(
    (sum, ch) => sum + ch.topics.filter((t) => completedTopicIds.has(t.id)).length,
    0,
  );
  const chapterDone = activeChapter.topics.filter((t) => completedTopicIds.has(t.id)).length;

  return (
    <aside className="w-full lg:w-[320px] shrink-0 border-b lg:border-b-0 lg:border-r border-white/10 bg-[#0d121c] flex flex-col overflow-hidden">
      {/* Subject Selector + Book/Section Filter Tabs & Chapter Picker */}
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center justify-between text-[11px] font-medium text-slate-400 mb-2">
          <span>CBSE Class 12 Humanities</span>
          <span className="font-mono" style={{ color: accentHex }}>
            {totalDone}/{totalTopics} Done
          </span>
        </div>

        {/* 4 Subject Tabs */}
        <div className="grid grid-cols-[1fr_1fr_1.28fr_1fr] gap-1 mb-2.5" role="tablist" aria-label="CBSE Class 12 Subjects">
          {SUBJECT_ORDER.map((subId) => {
            const meta = SUBJECT_META[subId];
            const active = subId === activeSubject;
            return (
              <button
                key={subId}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectSubject(subId)}
                style={{
                  borderColor: active ? meta.accentHex : 'rgba(255,255,255,0.08)',
                  backgroundColor: active ? meta.accentHex : 'rgba(255,255,255,0.03)',
                  color: active ? '#090d16' : '#cbd5e1',
                }}
                className="px-1 py-1.5 rounded-lg border text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer hover:border-white/25"
              >
                {meta.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Dynamic Part/Book Tabs for Active Subject */}
        <div
          style={{ gridTemplateColumns: `repeat(${subjectMeta.parts.length}, minmax(0, 1fr))` }}
          className="grid gap-1"
          role="tablist"
          aria-label={`${subjectMeta.label} Books & Sections`}
        >
          {subjectMeta.parts.map((tab) => {
            const isActive = tab.id === activePartFilter;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectPartFilter(tab.id)}
                style={{
                  borderColor: isActive ? tab.accentHex : 'rgba(255,255,255,0.08)',
                  backgroundColor: isActive ? `${tab.accentHex}20` : 'rgba(255,255,255,0.02)',
                }}
                className="px-1.5 py-1.5 rounded-lg border text-[10.5px] font-semibold transition-colors whitespace-nowrap truncate cursor-pointer"
              >
                <span className={isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Chapter Dropdown */}
        <div className="mt-3.5">
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="subject-chapter-select" className="text-[11px] font-medium text-slate-400">
              {subjectMeta.label} ({activeChapter.eraLabel})
            </label>
          </div>
          <div className="relative">
            <select
              id="subject-chapter-select"
              value={activeChapter.id}
              onChange={(e) => onSelectChapter(e.target.value)}
              className="w-full appearance-none rounded-lg border border-white/12 bg-[#131b29] pl-3 pr-8 py-2 text-xs font-medium text-slate-100 focus:outline-none focus:border-white/40 cursor-pointer"
            >
              {visibleChapters.map((ch) => (
                <option key={ch.id} value={ch.id}>
                  {ch.chapterCode} ({ch.eraLabel}) · {ch.shortTitle}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2" />
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-slate-400">{activeChapter.overview}</p>
        </div>
      </div>

      {/* NCERT Revision Checklist + Sequential Chapters */}
      <div className="hidden lg:block flex-1 min-h-0 overflow-y-auto forma-scroll p-4">
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-xs font-semibold text-slate-200">
            {activeChapter.chapterCode} Revision Checklist
          </span>
          <span className="font-mono text-[11px] text-slate-400">
            {chapterDone}/{activeChapter.topics.length}
          </span>
        </div>

        <div className="space-y-1.5">
          {activeChapter.topics.map((topic) => {
            const isSelected = selectedTopicId === topic.id;
            const isDone = completedTopicIds.has(topic.id);
            return (
              <div
                key={topic.id}
                style={{
                  borderColor: isSelected ? accentHex : 'rgba(255,255,255,0.08)',
                  backgroundColor: isSelected ? '#151f30' : '#101624',
                }}
                className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg border transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onToggleTopicComplete(topic.id)}
                  aria-label={`Mark ${topic.title} as completed`}
                  style={{
                    borderColor: isDone ? accentHex : 'rgba(148,163,184,0.35)',
                    backgroundColor: isDone ? accentHex : 'transparent',
                  }}
                  className="w-4 h-4 rounded-xs border flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                >
                  {isDone && <Check className="w-3 h-3 text-[#090d16] stroke-[3]" />}
                </button>

                <button
                  type="button"
                  onClick={() => onSelectTopic(topic.id)}
                  className="flex-1 min-w-0 text-left cursor-pointer"
                >
                  <div
                    className={`text-xs font-medium truncate ${
                      isDone ? 'text-slate-400 line-through' : 'text-slate-200'
                    }`}
                  >
                    {topic.title}
                  </div>
                  <div className="text-[10px] text-slate-500 truncate">{topic.marksTag}</div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Sequential Chapter List */}
        <div className="mt-5 pt-4 border-t border-white/10">
          <div className="text-[11px] font-semibold text-slate-400 mb-2">
            {subjectMeta.sequenceTitle}
          </div>
          <div className="space-y-1">
            {visibleChapters.map((ch) => {
              const active = ch.id === activeChapter.id;
              const allDone = ch.topics.every((t) => completedTopicIds.has(t.id));
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onSelectChapter(ch.id)}
                  style={{
                    borderColor: active ? ch.accentHex : 'transparent',
                    backgroundColor: active ? `${ch.accentHex}18` : 'transparent',
                  }}
                  className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md border text-left text-[11px] transition-colors cursor-pointer hover:bg-white/5"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span
                      className="font-mono text-[10px] font-semibold shrink-0"
                      style={{ color: active ? ch.accentHex : '#94a3b8' }}
                    >
                      {String(ch.themeNumber).padStart(2, '0')}
                    </span>
                    <span className={`truncate ${active ? 'text-white font-medium' : 'text-slate-300'}`}>
                      {ch.shortTitle}
                    </span>
                  </span>
                  <span className="font-mono text-[10px] text-slate-500 shrink-0">
                    {allDone ? '✓' : ch.eraLabel.split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Focus Timer (25m) */}
      <div className="hidden lg:block p-4 border-t border-white/10 bg-[#0b1019]">
        <button
          type="button"
          onClick={() => setTimerOpen((o) => !o)}
          className="w-full flex items-center justify-between text-xs font-medium text-slate-200 cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5" style={{ color: accentHex }} />
            <span>Focus Timer (25m)</span>
          </span>
          <span className="font-mono text-xs text-slate-300">
            {mins}:{secs}
          </span>
        </button>

        {timerOpen && (
          <div className="mt-3 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setTimerRunning((r) => !r)}
              style={{ backgroundColor: accentHex }}
              className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-semibold text-[#090d16] cursor-pointer transition-opacity hover:opacity-90 whitespace-nowrap"
            >
              {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{timerRunning ? 'Pause' : 'Start Focus'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setSecondsLeft(FOCUS_SECONDS);
              }}
              aria-label="Reset 25 minute timer"
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-white/12 text-slate-300 hover:text-white hover:bg-white/5 cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
