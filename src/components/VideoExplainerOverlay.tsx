import {
  Film,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Square,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useMemo } from 'react';
import { SPEED_OPTIONS, VideoBeat } from '../hooks/useExplainerAudio';

interface VideoExplainerOverlayProps {
  open: boolean;
  onClose: () => void;
  accentHex: string;
  beats: VideoBeat[];
  beatIndex: number;
  currentBeat: VideoBeat;
  activeWordIndex: number;
  playing: boolean;
  paused: boolean;
  muted: boolean;
  speed: number;
  loading: boolean;
  error: string | null;
  notice?: string | null;
  progress: number;
  currentTimeSec: number;
  durationSec: number;
  onTogglePlayPause: () => void;
  onReplay: () => void;
  onToggleMute: () => void;
  onChangeSpeed: (spd: number) => void;
  onSelectBeat: (idx: number) => void;
  onSeekProgress: (ratio: number) => void;
  onStop: () => void;
  onFallbackDeviceVoice: () => void;
  canFallbackDevice: boolean;
}

interface CaptionLine {
  startWord: number;
  words: string[];
}

function formatSec(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export default function VideoExplainerOverlay({
  open,
  onClose,
  accentHex,
  beats,
  beatIndex,
  currentBeat,
  activeWordIndex,
  playing,
  paused,
  muted,
  speed,
  loading,
  error,
  notice,
  progress,
  currentTimeSec,
  durationSec,
  onTogglePlayPause,
  onReplay,
  onToggleMute,
  onChangeSpeed,
  onSelectBeat,
  onSeekProgress,
  onStop,
  onFallbackDeviceVoice,
  canFallbackDevice,
}: VideoExplainerOverlayProps) {
  const captionLines = useMemo<CaptionLine[]>(() => {
    const words = currentBeat?.words ?? [];
    const lines: CaptionLine[] = [];
    const wordsPerLine = 8;
    for (let i = 0; i < words.length; i += wordsPerLine) {
      lines.push({
        startWord: i,
        words: words.slice(i, i + wordsPerLine),
      });
    }
    return lines;
  }, [currentBeat]);

  const activeLineIndex = useMemo(() => {
    if (activeWordIndex < 0) return 0;
    return Math.min(Math.max(0, captionLines.length - 1), Math.floor(activeWordIndex / 8));
  }, [activeWordIndex, captionLines.length]);

  if (!open) return null;

  const LINE_HEIGHT_PX = 34;

  return (
    <div className="pointer-events-auto w-full rounded-xl border border-white/15 bg-[#0a0f1a]/96 shadow-2xl overflow-hidden">
      {/* Top Bar: Video Scene Indicator + Controls */}
      <div className="px-3.5 py-2 border-b border-white/10 bg-[#0f1625] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span
            style={{ backgroundColor: `${accentHex}24`, color: accentHex, borderColor: `${accentHex}55` }}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[10px] font-mono font-semibold uppercase tracking-wider shrink-0"
          >
            <Film className="w-3 h-3" />
            <span>3D Video · {beatIndex + 1}/{beats.length}</span>
          </span>
          <span className="text-xs font-semibold text-slate-100 truncate">
            {currentBeat?.title}
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            disabled={beatIndex <= 0}
            onClick={() => onSelectBeat(beatIndex - 1)}
            aria-label="Previous Scene"
            className="w-7 h-7 flex items-center justify-center rounded-md border border-white/12 text-slate-300 hover:text-white hover:bg-white/5 disabled:opacity-35 cursor-pointer"
          >
            <SkipBack className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onTogglePlayPause}
            style={{ backgroundColor: accentHex }}
            className="flex items-center gap-1.5 px-3 py-1 rounded-md text-[11px] font-semibold text-[#090d16] cursor-pointer hover:opacity-90 whitespace-nowrap"
          >
            {loading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : playing && !paused ? (
              <Pause className="w-3.5 h-3.5" />
            ) : (
              <Play className="w-3.5 h-3.5" />
            )}
            <span>{loading ? 'Loading...' : playing && !paused ? 'Pause' : paused ? 'Resume' : 'Play Video'}</span>
          </button>

          <button
            type="button"
            disabled={beatIndex >= beats.length - 1}
            onClick={() => onSelectBeat(beatIndex + 1)}
            aria-label="Next Scene"
            className="w-7 h-7 flex items-center justify-center rounded-md border border-white/12 text-slate-300 hover:text-white hover:bg-white/5 disabled:opacity-35 cursor-pointer"
          >
            <SkipForward className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onReplay}
            title="Replay Scene"
            aria-label="Replay Scene"
            className="w-7 h-7 flex items-center justify-center rounded-md border border-white/12 text-slate-300 hover:text-white hover:bg-white/5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            title={muted ? 'Unmute Audio' : 'Mute Audio'}
            aria-label={muted ? 'Unmute Audio' : 'Mute Audio'}
            style={muted ? { borderColor: accentHex, color: accentHex } : undefined}
            className="w-7 h-7 flex items-center justify-center rounded-md border border-white/12 text-slate-300 hover:text-white hover:bg-white/5 cursor-pointer"
          >
            {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>

          <div className="hidden sm:inline-flex items-center p-0.5 rounded-md border border-white/12 bg-[#0a0f18]">
            {SPEED_OPTIONS.map((spd) => (
              <button
                key={spd}
                type="button"
                onClick={() => onChangeSpeed(spd)}
                style={{
                  backgroundColor: speed === spd ? 'rgba(255,255,255,0.14)' : 'transparent',
                  color: speed === spd ? '#f8fafc' : '#94a3b8',
                }}
                className="px-1.5 py-0.5 rounded font-mono text-[10px] font-semibold cursor-pointer"
              >
                {spd}x
              </button>
            ))}
          </div>

          {(playing || loading) && (
            <button
              type="button"
              onClick={onStop}
              aria-label="Stop Video Audio"
              className="w-7 h-7 flex items-center justify-center rounded-md border border-white/12 text-slate-300 hover:text-rose-300 hover:bg-white/5 cursor-pointer"
            >
              <Square className="w-3 h-3" />
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              onStop();
              onClose();
            }}
            aria-label="Close Video Overlay"
            className="w-7 h-7 flex items-center justify-center rounded-md border border-white/12 text-slate-400 hover:text-white hover:bg-white/5 cursor-pointer ml-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Moving Teleprompter / Karaoke Subtitle Window */}
      <div className="px-4 py-2.5 bg-[#090d16]">
        {notice && !error && (
          <div className="mb-1.5 px-2.5 py-1 rounded-md border border-amber-400/25 bg-amber-500/10 text-[11px] text-amber-200 flex items-center justify-between gap-2">
            <span>{notice}</span>
          </div>
        )}
        {error ? (
          <div className="py-1.5 flex items-center justify-between gap-2 text-xs text-rose-200">
            <span>{error}</span>
            {canFallbackDevice && (
              <button
                type="button"
                onClick={onFallbackDeviceVoice}
                className="px-2.5 py-1 rounded-md bg-white/15 text-white text-[11px] font-semibold cursor-pointer hover:bg-white/25 shrink-0"
              >
                Use Device Voice
              </button>
            )}
          </div>
        ) : (
          <div
            style={{ height: `${LINE_HEIGHT_PX * 2}px` }}
            className="relative overflow-hidden"
            aria-live="polite"
          >
            <div
              style={{
                transform: `translateY(-${activeLineIndex * LINE_HEIGHT_PX}px)`,
                transition: 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {captionLines.map((line, lIdx) => (
                <div
                  key={`${currentBeat.id}-l-${lIdx}`}
                  style={{ height: `${LINE_HEIGHT_PX}px` }}
                  className="flex flex-wrap items-center gap-x-1.5 overflow-hidden text-[13px] leading-snug"
                >
                  {line.words.map((word, wOffset) => {
                    const globalIdx = line.startWord + wOffset;
                    const isCurrent = globalIdx === activeWordIndex;
                    const isSpoken = activeWordIndex >= 0 && globalIdx < activeWordIndex;
                    return (
                      <span
                        key={globalIdx}
                        style={
                          isCurrent
                            ? {
                                backgroundColor: `${accentHex}30`,
                                color: '#ffffff',
                                borderBottom: `2px solid ${accentHex}`,
                              }
                            : undefined
                        }
                        className={`px-1 rounded-xs transition-colors duration-150 ${
                          isCurrent
                            ? 'font-semibold scale-[1.03]'
                            : isSpoken
                              ? 'text-slate-100'
                              : 'text-slate-400'
                        }`}
                      >
                        {word}
                      </span>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Scrubber + Scene Selector */}
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5 shrink-0">
            {beats.map((b, idx) => {
              const active = idx === beatIndex;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => onSelectBeat(idx)}
                  style={{
                    borderColor: active ? accentHex : 'rgba(255,255,255,0.12)',
                    backgroundColor: active ? `${accentHex}25` : 'rgba(255,255,255,0.03)',
                    color: active ? '#ffffff' : '#94a3b8',
                  }}
                  className="px-2 py-0.5 rounded-md border text-[10px] font-medium cursor-pointer transition-colors whitespace-nowrap"
                >
                  {b.label}
                </button>
              );
            })}
          </div>

          <div className="flex-1 min-w-[140px] flex items-center gap-2">
            <Volume2 className="w-3.5 h-3.5 shrink-0" style={{ color: accentHex }} />
            <div
              role="slider"
              tabIndex={0}
              aria-label="Audio Caption Progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress * 100)}
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const ratio = (e.clientX - rect.left) / Math.max(1, rect.width);
                onSeekProgress(ratio);
              }}
              className="relative flex-1 h-2 rounded-full bg-white/10 cursor-pointer overflow-hidden"
            >
              <div
                style={{
                  width: `${Math.round(progress * 100)}%`,
                  backgroundColor: accentHex,
                }}
                className="h-full rounded-full transition-[width] duration-75"
              />
            </div>
            <span className="font-mono text-[10px] text-slate-400 shrink-0 tabular-nums">
              {formatSec(currentTimeSec)} / {formatSec(durationSec)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
