import {
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Film,
  Loader2,
  PanelRightOpen,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { getChapterHinglish, getTopicHinglish } from '../data/allSubjectsData';
import {
  AI_VOICES,
  AudioPrefs,
  ExplainLang,
  SPEED_OPTIONS,
} from '../hooks/useExplainerAudio';
import { FactSegment, SubjectChapter, TopperTopicItem } from '../types/cbse';

interface TopperAnswerPanelProps {
  chapter: SubjectChapter;
  topic: TopperTopicItem;
  explainLang: ExplainLang;
  onChangeExplainLang: (lang: ExplainLang) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  isCompleted: boolean;
  onToggleComplete: (topicId: string) => void;
  onSelectTopic: (topicId: string) => void;
  // Shared Video/Audio Explainer controls
  audioPlaying: boolean;
  audioLoading: boolean;
  audioError: string | null;
  audioNotice?: string | null;
  audioPrefs: AudioPrefs;
  deviceVoices: SpeechSynthesisVoice[];
  speechSupported: boolean;
  onPlayTopicAudio: () => void;
  onWatchFullVideo: () => void;
  onStopAudio: () => void;
  onChangeVoiceId: (voiceId: string) => void;
  onChangeSpeed: (speed: number) => void;
  onFallbackDeviceVoice: () => void;
}

function renderSegments(segments: FactSegment[], accentHex: string) {
  return segments.map((seg, i) =>
    seg.underline ? (
      <span
        key={i}
        style={{ textDecorationColor: accentHex }}
        className="font-semibold text-white underline underline-offset-4 decoration-2"
      >
        {seg.text}
      </span>
    ) : (
      <span key={i}>{seg.text}</span>
    ),
  );
}

export default function TopperAnswerPanel({
  chapter,
  topic,
  explainLang,
  onChangeExplainLang,
  collapsed,
  onToggleCollapse,
  isCompleted,
  onToggleComplete,
  onSelectTopic,
  audioPlaying,
  audioLoading,
  audioError,
  audioNotice,
  audioPrefs,
  deviceVoices,
  speechSupported,
  onPlayTopicAudio,
  onWatchFullVideo,
  onStopAudio,
  onChangeVoiceId,
  onChangeSpeed,
  onFallbackDeviceVoice,
}: TopperAnswerPanelProps) {
  const accentHex = chapter.accentHex;
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const chapterHinglish = getChapterHinglish(chapter);
  const topicHinglish = getTopicHinglish(topic);

  useEffect(() => {
    setSelectedOption(null);
  }, [topic.id, chapter.id, explainLang]);

  if (collapsed) {
    return (
      <button
        type="button"
        onClick={onToggleCollapse}
        className="absolute top-4 right-4 z-20 flex items-center gap-2 px-3.5 py-2 rounded-lg border border-white/15 bg-[#0d121c]/95 text-xs font-semibold text-slate-100 hover:border-white/30 transition-colors whitespace-nowrap cursor-pointer shadow-lg"
      >
        <PanelRightOpen className="w-3.5 h-3.5" style={{ color: accentHex }} />
        <span>Open Explainer</span>
      </button>
    );
  }

  const isCorrect = selectedOption === topic.mcq.correctIndex;

  return (
    <aside className="w-full lg:w-[425px] xl:w-[450px] shrink-0 h-auto lg:h-full border-t lg:border-t-0 lg:border-l border-white/10 bg-[#0d121c] flex flex-col lg:overflow-hidden">
      {/* Header + Language & Audio Controls */}
      <div className="px-5 py-4 border-b border-white/10 bg-[#101725]">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-400">
              <span style={{ color: accentHex }} className="font-mono font-semibold">
                {chapter.chapterCode}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{chapter.eraLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{topic.marksTag}</span>
            </div>
            <h2 className="mt-1 font-display text-lg font-semibold text-slate-100 leading-snug [text-wrap:balance]">
              {topic.title}
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">{topic.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onToggleCollapse}
            title="Collapse Explainer Panel"
            aria-label="Collapse Explainer Panel"
            className="w-8 h-8 flex items-center justify-center rounded-lg border border-white/10 text-slate-400 hover:text-white hover:bg-white/5 shrink-0 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Language Toggle + Listen / 3D Video */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center p-0.5 rounded-lg border border-white/12 bg-[#0a0f18]">
            <button
              type="button"
              onClick={() => onChangeExplainLang('hinglish')}
              style={{
                backgroundColor: explainLang === 'hinglish' ? accentHex : 'transparent',
                color: explainLang === 'hinglish' ? '#090d16' : '#94a3b8',
              }}
              className="px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer transition-colors"
            >
              Hinglish Explainer
            </button>
            <button
              type="button"
              onClick={() => onChangeExplainLang('english')}
              style={{
                backgroundColor: explainLang === 'english' ? accentHex : 'transparent',
                color: explainLang === 'english' ? '#090d16' : '#94a3b8',
              }}
              className="px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer transition-colors"
            >
              Board English
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onWatchFullVideo}
              style={{ borderColor: `${accentHex}70`, color: accentHex }}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg border bg-[#131b2b] text-[11px] font-semibold cursor-pointer hover:bg-white/5 transition-colors whitespace-nowrap"
            >
              <Film className="w-3.5 h-3.5" />
              <span>3D Video</span>
            </button>

            <button
              type="button"
              onClick={audioPlaying || audioLoading ? onStopAudio : onPlayTopicAudio}
              style={{
                borderColor: audioPlaying || audioLoading ? accentHex : 'rgba(255,255,255,0.14)',
                color: audioPlaying || audioLoading ? accentHex : '#e2e8f0',
              }}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border bg-[#131b2b] text-[11px] font-semibold cursor-pointer hover:border-white/30 transition-colors whitespace-nowrap"
            >
              {audioLoading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : audioPlaying ? (
                <Square className="w-3 h-3" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" />
              )}
              <span>{audioLoading ? 'Loading...' : audioPlaying ? 'Stop' : 'Listen'}</span>
            </button>
          </div>
        </div>

        {/* Change Audio Voice & Speed Row */}
        <div className="mt-2.5 flex items-center gap-2">
          <div className="relative flex-1 min-w-0">
            <select
              aria-label="Change Audio Voice"
              value={audioPrefs.voiceId}
              onChange={(e) => onChangeVoiceId(e.target.value)}
              className="w-full appearance-none rounded-lg border border-white/12 bg-[#0b1019] pl-2.5 pr-7 py-1.5 text-[11px] font-medium text-slate-200 focus:outline-none focus:border-white/40 cursor-pointer truncate"
            >
              <optgroup label="Built-in Studio AI Voices (Kore Default)">
                {AI_VOICES.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.label}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Device Voices (Offline)">
                <option value="device:default">Kore Tutor Profile (Device Voice)</option>
                {deviceVoices.slice(0, 12).map((dv, idx) => (
                  <option key={`${dv.voiceURI}-${dv.lang}-${idx}`} value={`device:${dv.voiceURI}`}>
                    Device · {dv.name} ({dv.lang})
                  </option>
                ))}
              </optgroup>
            </select>
            <ChevronDown className="pointer-events-none w-3.5 h-3.5 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2" />
          </div>

          <div className="inline-flex items-center p-0.5 rounded-lg border border-white/12 bg-[#0a0f18] shrink-0">
            {SPEED_OPTIONS.map((spd) => {
              const active = audioPrefs.speed === spd;
              return (
                <button
                  key={spd}
                  type="button"
                  onClick={() => onChangeSpeed(spd)}
                  style={{
                    backgroundColor: active ? 'rgba(255,255,255,0.12)' : 'transparent',
                    color: active ? '#f8fafc' : '#94a3b8',
                  }}
                  className="px-2 py-1 rounded-md font-mono text-[10px] font-semibold cursor-pointer transition-colors"
                >
                  {spd}x
                </button>
              );
            })}
          </div>
        </div>

        {audioNotice && !audioError && (
          <div className="mt-2.5 px-2.5 py-1.5 rounded-lg border border-amber-400/25 bg-amber-500/10 text-[11px] text-amber-100 leading-snug">
            {audioNotice}
          </div>
        )}

        {audioError && (
          <div className="mt-2.5 p-2.5 rounded-lg border border-rose-500/35 bg-rose-500/10 text-[11px] text-rose-100 flex items-center justify-between gap-2">
            <span className="leading-snug">{audioError}</span>
            {!audioPrefs.voiceId.startsWith('device:') && speechSupported && (
              <button
                type="button"
                onClick={onFallbackDeviceVoice}
                className="px-2 py-1 rounded-md bg-white/15 text-white font-semibold shrink-0 cursor-pointer hover:bg-white/25"
              >
                Use Device Voice
              </button>
            )}
          </div>
        )}

        {chapter.topics.length > 1 && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {chapter.topics.map((t, idx) => {
              const active = t.id === topic.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onSelectTopic(t.id)}
                  style={{
                    borderColor: active ? accentHex : 'rgba(255,255,255,0.12)',
                    backgroundColor: active ? `${accentHex}22` : 'rgba(255,255,255,0.03)',
                  }}
                  className={`px-2 py-1 rounded-md border text-[10px] font-medium cursor-pointer transition-colors ${
                    active ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Topic {idx + 1}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto forma-scroll px-5 py-4 space-y-5">
        {chapterHinglish && (
          <section className="p-3.5 rounded-xl border border-white/12 bg-[#131a29]">
            <div
              style={{ borderColor: accentHex, color: accentHex }}
              className="inline-block px-2 py-0.5 border text-[10px] font-mono font-semibold tracking-wider uppercase mb-2"
            >
              HINGLISH KAHANI · CHAPTER OVERVIEW
            </div>
            <p className="text-xs font-semibold text-slate-100 mb-1.5">{chapterHinglish.tagline}</p>
            <p className="text-[13px] leading-relaxed text-slate-200">
              {chapterHinglish.storyExplainer}
            </p>
          </section>
        )}

        {explainLang === 'hinglish' && topicHinglish ? (
          <>
            <section>
              <div
                style={{ borderColor: accentHex, color: accentHex }}
                className="inline-block px-2.5 py-0.5 border text-[11px] font-mono font-semibold tracking-wider uppercase mb-2"
              >
                HINGLISH SAMJHO · CORE IDEA
              </div>
              <p className="text-[14px] leading-relaxed text-slate-100">{topicHinglish.intro}</p>
            </section>

            <section>
              <div className="inline-block px-2.5 py-0.5 border border-white/25 text-[11px] font-mono font-semibold tracking-wider uppercase text-slate-200 mb-2.5">
                HINGLISH KEY POINTS (NCERT FACTS)
              </div>
              <ul className="space-y-2.5 text-[13px] leading-relaxed text-slate-200">
                {topicHinglish.points.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      style={{ color: accentHex }}
                      className="font-mono text-xs font-semibold mt-0.5 shrink-0"
                    >
                      {idx + 1}.
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="p-3.5 rounded-xl border border-white/12 bg-[#131b2b]">
              <div
                style={{ borderColor: accentHex, color: accentHex }}
                className="inline-block px-2 py-0.5 border text-[10px] font-mono font-semibold tracking-wider uppercase mb-2"
              >
                BOARD EXAM TRICK · {topic.mnemonicTitle}
              </div>
              <p className="text-xs leading-relaxed text-slate-200 font-medium">
                {topicHinglish.examTip}
              </p>
            </section>
          </>
        ) : (
          <>
            <section>
              <div
                style={{ borderColor: accentHex, color: accentHex }}
                className="inline-block px-2.5 py-0.5 border text-[11px] font-mono font-semibold tracking-wider uppercase mb-2"
              >
                CORE CONCEPT
              </div>
              <p className="text-[14px] leading-relaxed text-slate-200">{topic.intro}</p>
            </section>

            <section>
              <div className="inline-block px-2.5 py-0.5 border border-white/25 text-[11px] font-mono font-semibold tracking-wider uppercase text-slate-200 mb-2.5">
                3-MARK ANSWER POINTS
              </div>
              <ul className="space-y-2.5 text-[13px] leading-relaxed text-slate-300">
                {topic.threeMarkPoints.map((segments, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      style={{ color: accentHex }}
                      className="font-mono text-xs font-semibold mt-0.5 shrink-0"
                    >
                      {idx + 1}.
                    </span>
                    <span>{renderSegments(segments, accentHex)}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <div className="inline-block px-2.5 py-0.5 border border-white/25 text-[11px] font-mono font-semibold tracking-wider uppercase text-slate-200 mb-2.5">
                5-MARK VALUE ADDITION
              </div>
              <ul className="space-y-2.5 text-[13px] leading-relaxed text-slate-300">
                {topic.fiveMarkPoints.map((segments, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      style={{ color: accentHex }}
                      className="font-mono text-xs font-semibold mt-0.5 shrink-0"
                    >
                      •
                    </span>
                    <span>{renderSegments(segments, accentHex)}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="p-3.5 rounded-xl border border-white/12 bg-[#131b2b]">
              <div
                style={{ borderColor: accentHex, color: accentHex }}
                className="inline-block px-2 py-0.5 border text-[10px] font-mono font-semibold tracking-wider uppercase mb-2"
              >
                QUICK-RECALL MNEMONIC · {topic.mnemonicTitle}
              </div>
              <p className="text-xs leading-relaxed text-slate-200 font-medium">{topic.mnemonic}</p>
            </section>
          </>
        )}

        {/* Chronological Chapter Timeline */}
        <section className="p-3.5 rounded-xl border border-white/10 bg-[#101624]">
          <div
            style={{ borderColor: accentHex, color: accentHex }}
            className="inline-block px-2.5 py-0.5 border text-[10px] font-mono font-semibold tracking-wider uppercase mb-2.5"
          >
            CHAPTER TIMELINE (KEY DATES)
          </div>
          {explainLang === 'hinglish' && chapterHinglish && (
            <p className="text-xs leading-relaxed text-slate-200/90 mb-3">
              {chapterHinglish.timelineNarration}
            </p>
          )}
          <ol className="relative border-l border-white/15 ml-1.5 space-y-2.5 pl-4">
            {chapter.timelineEvents.map((ev, idx) => (
              <li key={idx} className="relative">
                <span
                  style={{ backgroundColor: accentHex }}
                  className="w-2 h-2 rounded-full absolute -left-[20.5px] top-1.5"
                />
                <div className="flex flex-wrap items-baseline gap-2">
                  <span style={{ color: accentHex }} className="font-mono text-[11px] font-semibold">
                    {ev.date}
                  </span>
                  <span className="text-xs font-semibold text-slate-100">{ev.title}</span>
                </div>
                <p className="text-[11px] leading-relaxed text-slate-400 mt-0.5">{ev.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Interactive 1-Mark MCQ */}
        <section className="pt-2 border-t border-white/10">
          <div className="inline-block px-2.5 py-0.5 border border-white/25 text-[11px] font-mono font-semibold tracking-wider uppercase text-slate-200 mb-2.5">
            TEST YOURSELF (1 MARK MCQ)
          </div>
          <p className="text-xs font-medium leading-relaxed text-slate-100 mb-3">{topic.mcq.question}</p>

          <div className="space-y-2">
            {topic.mcq.options.map((opt, idx) => {
              const chosen = selectedOption === idx;
              const isAnswer = idx === topic.mcq.correctIndex;
              const showFeedback = selectedOption !== null;

              let borderClass = 'border-white/10 hover:border-white/25 bg-[#121927] text-slate-200';
              if (showFeedback && isAnswer) {
                borderClass = 'border-emerald-400/70 bg-emerald-500/15 text-emerald-100';
              } else if (showFeedback && chosen && !isAnswer) {
                borderClass = 'border-rose-400/70 bg-rose-500/15 text-rose-100';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedOption(idx)}
                  className={`w-full px-3 py-2 rounded-lg border text-left text-xs transition-colors flex items-center justify-between gap-2 cursor-pointer ${borderClass}`}
                >
                  <span>
                    <span className="font-mono text-slate-400 mr-2">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    {opt}
                  </span>
                  {showFeedback && isAnswer && (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  )}
                  {showFeedback && chosen && !isAnswer && (
                    <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {selectedOption !== null && (
            <div
              className={`mt-3 p-3 rounded-lg border text-xs leading-relaxed ${
                isCorrect
                  ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-100'
                  : 'border-rose-500/35 bg-rose-500/10 text-rose-100'
              }`}
            >
              <div className="font-semibold mb-1">
                {isCorrect ? 'Correct (+1 Mark)' : 'Review NCERT Key'}
              </div>
              <div className="text-slate-200">{topic.mcq.explanation}</div>
            </div>
          )}
        </section>
      </div>

      {/* Footer CTA */}
      <div className="px-5 py-3 border-t border-white/10 bg-[#0b1019] flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onToggleComplete(topic.id)}
          style={{
            backgroundColor: isCompleted ? 'rgba(16,185,129,0.16)' : accentHex,
            color: isCompleted ? '#6ee7b7' : '#090d16',
            borderColor: isCompleted ? 'rgba(16,185,129,0.45)' : 'transparent',
          }}
          className="w-full py-2 px-4 rounded-lg border text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-opacity hover:opacity-90"
        >
          <Check className="w-3.5 h-3.5" />
          <span>{isCompleted ? 'Completed in Revision Checklist' : 'Mark Topic Mastered'}</span>
        </button>
      </div>
    </aside>
  );
}
