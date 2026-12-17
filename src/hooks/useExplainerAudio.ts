import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { SubjectChapter } from '../types/cbse';
import {
  buildChapterVideoBeats,
  buildTtsApiUrl,
  classifyTtsFailure,
  computeWordIndexFromProgress,
  DEFAULT_VOICE_ID,
  estimateSpeechDurationSec,
  ExplainLang,
  sanitizeVoiceId,
  selectKoreFallbackVoice,
  VideoBeat,
} from '../utils/explainerLogic';
import { getCachedKoreClip, saveCachedKoreClip } from '../utils/koreAudioCache';

export type { ExplainLang, VideoBeat };

export interface AudioPrefs {
  voiceId: string;
  speed: number;
}

export const AI_VOICES = [
  { id: 'ai:Kore', label: 'Built-in AI · Kore (Default Tutor)' },
  { id: 'ai:Puck', label: 'AI Voice · Puck (Warm Expressive)' },
  { id: 'ai:Charon', label: 'AI Voice · Charon (Deep Storyteller)' },
  { id: 'ai:Fenrir', label: 'AI Voice · Fenrir (Bold Narrator)' },
  { id: 'ai:Zephyr', label: 'AI Voice · Zephyr (Calm Academic)' },
];

export const SPEED_OPTIONS = [0.75, 1, 1.25, 1.5];
const AUDIO_PREFS_KEY = 'cbse12.studio3d.audioPrefs.v3';

function loadAudioPrefs(): AudioPrefs {
  try {
    const raw = localStorage.getItem(AUDIO_PREFS_KEY);
    if (!raw) return { voiceId: DEFAULT_VOICE_ID, speed: 1 };
    const parsed = JSON.parse(raw);
    return {
      voiceId: sanitizeVoiceId(parsed?.voiceId),
      speed:
        typeof parsed?.speed === 'number' && SPEED_OPTIONS.includes(parsed.speed)
          ? parsed.speed
          : 1,
    };
  } catch {
    return { voiceId: DEFAULT_VOICE_ID, speed: 1 };
  }
}

export { buildChapterVideoBeats };

export function useExplainerAudio({
  chapter,
  explainLang,
  onSceneFocus,
}: {
  chapter: SubjectChapter;
  explainLang: ExplainLang;
  onSceneFocus: (beat: VideoBeat) => void;
}) {
  const beats = useMemo(
    () => buildChapterVideoBeats(chapter, explainLang),
    [chapter, explainLang],
  );

  const [beatIndex, setBeatIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [progress, setProgress] = useState(0); // 0 to 1
  const [currentTimeSec, setCurrentTimeSec] = useState(0);
  const [durationSec, setDurationSec] = useState(0);

  const [audioPrefs, setAudioPrefs] = useState<AudioPrefs>(() => loadAudioPrefs());
  const [muted, setMuted] = useState(false);
  const mutedRef = useRef(muted);
  mutedRef.current = muted;
  const [deviceVoices, setDeviceVoices] = useState<SpeechSynthesisVoice[]>([]);
  const speechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const rafRef = useRef<number>(0);
  const deviceTimerRef = useRef<number>(0);
  const deviceStartOffsetSecRef = useRef<number>(0);
  const deviceElapsedStartTsRef = useRef<number>(0);
  const deviceDurationRef = useRef<number>(0);
  const audioCacheRef = useRef<Map<string, string>>(new Map());
  const aiCooldownUntilRef = useRef<number>(0);
  const playBeatRef = useRef<(idx: number, autoAdvance: boolean, voiceOverride?: string) => void>(() => {});
  const autoAdvanceRef = useRef<boolean>(true);
  const onSceneFocusRef = useRef(onSceneFocus);
  onSceneFocusRef.current = onSceneFocus;

  useEffect(() => {
    try {
      localStorage.setItem(AUDIO_PREFS_KEY, JSON.stringify(audioPrefs));
    } catch {
      // Ignore storage errors
    }
  }, [audioPrefs]);

  useEffect(() => {
    if (!speechSupported) return;
    const syncVoices = () => {
      const list = window.speechSynthesis.getVoices();
      const seenUri = new Set<string>();
      const seenLabel = new Set<string>();
      const unique = list.filter((v) => {
        const uriKey = v.voiceURI?.trim() || `${v.name}-${v.lang}`;
        const labelKey = `${v.name.trim()}-${v.lang.trim()}`;
        if (!uriKey || seenUri.has(uriKey) || seenLabel.has(labelKey)) return false;
        seenUri.add(uriKey);
        seenLabel.add(labelKey);
        return true;
      });
      const sorted = unique.sort((a, b) => {
        const aIn = /en-IN|hi-IN/i.test(a.lang) ? 0 : 1;
        const bIn = /en-IN|hi-IN/i.test(b.lang) ? 0 : 1;
        return aIn - bIn || a.name.localeCompare(b.name);
      });
      setDeviceVoices(sorted);
    };
    syncVoices();
    window.speechSynthesis.addEventListener('voiceschanged', syncVoices);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', syncVoices);
    };
  }, [speechSupported]);

  const stopTimers = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (deviceTimerRef.current) {
      window.clearInterval(deviceTimerRef.current);
      deviceTimerRef.current = 0;
    }
  }, []);

  const stop = useCallback(() => {
    stopTimers();
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    if (audioElRef.current) {
      audioElRef.current.onended = null;
      audioElRef.current.onerror = null;
      audioElRef.current.pause();
      audioElRef.current.currentTime = 0;
      audioElRef.current = null;
    }
    if (speechSupported) {
      window.speechSynthesis.cancel();
    }
    setLoading(false);
    setPlaying(false);
    setPaused(false);
    setProgress(0);
    setCurrentTimeSec(0);
    setDurationSec(0);
  }, [speechSupported, stopTimers]);

  // Reset on chapter/language change
  useEffect(() => {
    stop();
    setBeatIndex(0);
    setError(null);
    setNotice(null);
  }, [chapter.id, explainLang, stop]);

  useEffect(() => {
    return () => {
      stop();
    };
  }, [stop]);

  useEffect(() => {
    if (audioElRef.current) {
      audioElRef.current.playbackRate = audioPrefs.speed;
    }
  }, [audioPrefs.speed]);

  const playDeviceSpeech = useCallback(
    (beat: VideoBeat, idx: number, _autoAdvance: boolean, voiceId: string) => {
      stopTimers();

      const estDuration = estimateSpeechDurationSec(beat.words.length, audioPrefs.speed);
      deviceDurationRef.current = estDuration;
      deviceStartOffsetSecRef.current = 0;
      deviceElapsedStartTsRef.current = performance.now();
      setDurationSec(estDuration);
      setCurrentTimeSec(0);
      setProgress(0);

      let lastBoundaryRatio = 0;
      let settled = false;

      const finishBeat = () => {
        if (settled) return;
        settled = true;
        stopTimers();
        setProgress(1);
        setCurrentTimeSec(estDuration);
        if (autoAdvanceRef.current && idx + 1 < beats.length) {
          playBeatRef.current(idx + 1, true, voiceId);
        } else {
          setPlaying(false);
          setPaused(false);
        }
      };

      deviceTimerRef.current = window.setInterval(() => {
        const elapsedSec =
          deviceStartOffsetSecRef.current +
          (performance.now() - deviceElapsedStartTsRef.current) / 1000;
        const timerRatio = Math.min(1, elapsedSec / estDuration);
        setProgress((prev) => Math.max(prev, Math.max(lastBoundaryRatio, Math.min(0.99, timerRatio))));
        setCurrentTimeSec(Math.min(estDuration, elapsedSec));
        if ((mutedRef.current || !speechSupported) && timerRatio >= 1) {
          finishBeat();
        } else if (elapsedSec >= estDuration + 2.2) {
          // Finish cleanly if browser speechSynthesis never fires onend (e.g., silent/headless/WebView TTS)
          if (speechSupported) {
            try {
              window.speechSynthesis.cancel();
            } catch {
              // Ignore synthesis cancel errors
            }
          }
          finishBeat();
        }
      }, 90);

      setPlaying(true);
      setPaused(false);

      if (!speechSupported || mutedRef.current) {
        return;
      }

      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore cancel errors
      }

      const utter = new SpeechSynthesisUtterance(beat.script);
      const chosenUri = voiceId.startsWith('device:') ? voiceId.slice('device:'.length) : '';
      const explicitMatch =
        chosenUri && chosenUri !== 'default'
          ? deviceVoices.find((v) => v.voiceURI === chosenUri)
          : undefined;
      const matched = explicitMatch ?? selectKoreFallbackVoice(deviceVoices);

      if (matched) {
        utter.voice = matched;
        utter.lang = matched.lang;
      } else {
        utter.lang = 'en-IN';
      }
      utter.rate = audioPrefs.speed;
      if (!explicitMatch) {
        utter.pitch = 1.04;
      }

      utter.onboundary = (ev) => {
        if (typeof ev.charIndex === 'number' && beat.script.length > 0) {
          lastBoundaryRatio = Math.min(0.99, Math.max(0, ev.charIndex / beat.script.length));
          setProgress(lastBoundaryRatio);
          setCurrentTimeSec(lastBoundaryRatio * estDuration);
        }
      };

      utter.onend = finishBeat;

      // Keep the caption timer running seamlessly if the device/browser has no local TTS voices
      utter.onerror = () => {};

      try {
        window.speechSynthesis.speak(utter);
      } catch {
        // Visual caption & camera progression timer keeps running smoothly
      }
    },
    [audioPrefs.speed, beats.length, deviceVoices, speechSupported, stopTimers],
  );

  const playBeat = useCallback(
    async (idx: number, autoAdvance = true, voiceOverride?: string) => {
      const clampedIdx = Math.max(0, Math.min(beats.length - 1, idx));
      const beat = beats[clampedIdx];
      if (!beat) return;

      stop();
      setError(null);
      setBeatIndex(clampedIdx);
      autoAdvanceRef.current = autoAdvance;
      onSceneFocusRef.current(beat);

      const chosenVoice = voiceOverride ?? audioPrefs.voiceId;

      if (chosenVoice.startsWith('device:')) {
        playDeviceSpeech(beat, clampedIdx, autoAdvance, chosenVoice);
        return;
      }

      const aiVoice = chosenVoice.replace(/^ai:/, '');
      const cacheKey = `${chapter.id}:${beat.id}:${explainLang}:${aiVoice}`;
      let cachedDataUrl = audioCacheRef.current.get(cacheKey);

      const fallbackToDevicePlayback = (status: number, code?: string, rawMsg?: string) => {
        const classified = classifyTtsFailure(status, code, rawMsg);
        if (classified.rateLimited) {
          aiCooldownUntilRef.current = Date.now() + 5 * 60 * 1000;
        }
        setNotice(classified.userMessage);
        setError(null);
        // Preserve the user's built-in ai:Kore preference while transparently using Kore offline fallback
        playDeviceSpeech(beat, clampedIdx, autoAdvance, chosenVoice);
      };

      const playWavDataUrl = (dataUrl: string) => {
        const audio = new Audio(dataUrl);
        audio.playbackRate = audioPrefs.speed;
        audio.muted = mutedRef.current;

        const syncLoop = () => {
          if (!audioElRef.current) return;
          const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 1;
          setDurationSec(dur);
          setCurrentTimeSec(audio.currentTime);
          setProgress(Math.min(1, Math.max(0, audio.currentTime / dur)));
          if (!audio.paused && !audio.ended) {
            rafRef.current = requestAnimationFrame(syncLoop);
          }
        };

        audio.onloadedmetadata = () => {
          if (Number.isFinite(audio.duration) && audio.duration > 0) {
            setDurationSec(audio.duration);
          }
        };
        audio.onplay = () => {
          setPlaying(true);
          setPaused(false);
          rafRef.current = requestAnimationFrame(syncLoop);
        };
        audio.onpause = () => {
          if (!audio.ended) {
            setPaused(true);
          }
        };
        audio.onended = () => {
          stopTimers();
          audioElRef.current = null;
          setProgress(1);
          if (autoAdvanceRef.current && clampedIdx + 1 < beats.length) {
            playBeatRef.current(clampedIdx + 1, true, chosenVoice);
          } else {
            setPlaying(false);
            setPaused(false);
          }
        };
        audio.onerror = () => {
          stopTimers();
          audioElRef.current = null;
          fallbackToDevicePlayback(500, 'AUDIO_DECODE', 'Audio playback failed');
        };

        audioElRef.current = audio;
        setPlaying(true);
        setPaused(false);
        audio.play().catch(() => {
          audioElRef.current = null;
          fallbackToDevicePlayback(0, 'AUTOPLAY_BLOCKED', 'Audio playback blocked');
        });
      };

      if (!cachedDataUrl) {
        const persisted = await getCachedKoreClip(cacheKey);
        if (persisted) {
          audioCacheRef.current.set(cacheKey, persisted);
          cachedDataUrl = persisted;
        }
      }

      if (cachedDataUrl) {
        setNotice(null);
        playWavDataUrl(cachedDataUrl);
        return;
      }

      if (aiCooldownUntilRef.current > Date.now()) {
        fallbackToDevicePlayback(429, 'RATE_LIMIT', 'Studio AI voice daily quota reached.');
        return;
      }

      const controller = new AbortController();
      abortRef.current = controller;
      setLoading(true);

      try {
        const ttsUrl = buildTtsApiUrl(import.meta.env.VITE_API_BASE_URL);
        const res = await fetch(ttsUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text: beat.script,
            voice: aiVoice,
            langMode: explainLang,
          }),
          signal: controller.signal,
        });

        let data: Record<string, unknown> = {};
        try {
          data = (await res.json()) as Record<string, unknown>;
        } catch {
          data = {};
        }

        const audioBase64 = typeof data.audioBase64 === 'string' ? data.audioBase64 : '';
        if (!res.ok || !audioBase64) {
          setLoading(false);
          abortRef.current = null;
          const code = typeof data.code === 'string' ? data.code : undefined;
          const msg = typeof data.error === 'string' ? data.error : 'Could not generate Studio AI voice.';
          fallbackToDevicePlayback(res.status, code, msg);
          return;
        }

        const mime = typeof data.mimeType === 'string' ? data.mimeType : 'audio/wav';
        const dataUrl = `data:${mime};base64,${audioBase64}`;
        audioCacheRef.current.set(cacheKey, dataUrl);
        void saveCachedKoreClip(cacheKey, dataUrl);
        setNotice(null);
        setLoading(false);
        abortRef.current = null;
        playWavDataUrl(dataUrl);
      } catch (err: unknown) {
        if ((err as Error)?.name === 'AbortError') return;
        setLoading(false);
        abortRef.current = null;
        fallbackToDevicePlayback(
          0,
          'NETWORK_ERROR',
          err instanceof Error ? err.message : 'Unable to reach AI voice service.',
        );
      }
    },
    [audioPrefs.speed, audioPrefs.voiceId, beats, chapter.id, explainLang, playDeviceSpeech, stop, stopTimers],
  );

  playBeatRef.current = playBeat;

  const togglePlayPause = useCallback(() => {
    if (loading) {
      stop();
      return;
    }
    if (audioElRef.current) {
      if (audioElRef.current.paused) {
        audioElRef.current.play().catch(() => {});
        setPaused(false);
      } else {
        audioElRef.current.pause();
        setPaused(true);
      }
      return;
    }
    if (playing && speechSupported) {
      if (paused) {
        window.speechSynthesis.resume();
        setPaused(false);
      } else {
        window.speechSynthesis.pause();
        setPaused(true);
      }
      return;
    }
    playBeat(beatIndex, true);
  }, [beatIndex, loading, paused, playBeat, playing, speechSupported, stop]);

  const seekProgress = useCallback((ratio: number) => {
    const r = Math.max(0, Math.min(1, ratio));
    const audio = audioElRef.current;
    if (audio && Number.isFinite(audio.duration) && audio.duration > 0) {
      audio.currentTime = r * audio.duration;
      setCurrentTimeSec(audio.currentTime);
      setProgress(r);
      return;
    }
    if (deviceDurationRef.current > 0) {
      const nextSec = r * deviceDurationRef.current;
      deviceStartOffsetSecRef.current = nextSec;
      deviceElapsedStartTsRef.current = performance.now();
      setCurrentTimeSec(nextSec);
      setProgress(r);
    }
  }, []);

  const currentBeat = beats[beatIndex] ?? beats[0];
  const activeWordIndex = useMemo(
    () => computeWordIndexFromProgress(currentBeat?.words.length ?? 0, progress, playing),
    [currentBeat, playing, progress],
  );

  const changeVoiceId = useCallback(
    (voiceId: string) => {
      stop();
      setError(null);
      setNotice(null);
      aiCooldownUntilRef.current = 0;
      setAudioPrefs((p) => ({ ...p, voiceId: sanitizeVoiceId(voiceId) }));
    },
    [stop],
  );

  const changeSpeed = useCallback((speed: number) => {
    setAudioPrefs((p) => ({ ...p, speed }));
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      if (audioElRef.current) {
        audioElRef.current.muted = next;
      }
      if (next && speechSupported) {
        window.speechSynthesis.cancel();
      }
      return next;
    });
  }, [speechSupported]);

  const replay = useCallback(() => {
    playBeat(beatIndex, true);
  }, [beatIndex, playBeat]);

  return {
    beats,
    beatIndex,
    currentBeat,
    activeWordIndex,
    playing,
    paused,
    muted,
    loading,
    error,
    notice,
    progress,
    currentTimeSec,
    durationSec,
    audioPrefs,
    deviceVoices,
    speechSupported,
    playBeat,
    togglePlayPause,
    replay,
    toggleMute,
    seekProgress,
    stop,
    changeVoiceId,
    changeSpeed,
    clearError: () => {
      setError(null);
      setNotice(null);
    },
  };
}
