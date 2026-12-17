import { getChapterHinglish, getTopicHinglish } from '../data/allSubjectsData';
import { SubjectChapter } from '../types/cbse';

export type ExplainLang = 'english' | 'hinglish';

export interface VideoBeat {
  id: string;
  sceneKind: 'overview' | 'topic';
  label: string;
  title: string;
  topicId: string | null;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  script: string;
  words: string[];
}

export function buildChapterVideoBeats(
  chapter: SubjectChapter,
  explainLang: ExplainLang,
): VideoBeat[] {
  const chHinglish = getChapterHinglish(chapter);
  const overviewText =
    explainLang === 'hinglish' && chHinglish
      ? `${chapter.chapterCode}, ${chapter.shortTitle}. ${chHinglish.storyExplainer} ${chHinglish.timelineNarration}`
      : `${chapter.chapterCode}, ${chapter.title}. ${chapter.overview} ${chapter.timelineEvents
          .slice(0, 3)
          .map((e) => `${e.date}: ${e.title}. ${e.detail}`)
          .join(' ')}`;

  const beats: VideoBeat[] = [
    {
      id: `${chapter.id}:overview`,
      sceneKind: 'overview',
      label: '1. Overview',
      title: `${chapter.chapterCode} · ${chapter.shortTitle}`,
      topicId: null,
      cameraPosition: chapter.defaultCamera.position,
      cameraTarget: chapter.defaultCamera.target,
      script: overviewText.trim(),
      words: overviewText.trim().split(/\s+/).filter(Boolean),
    },
  ];

  chapter.topics.forEach((topic, idx) => {
    const tHinglish = getTopicHinglish(topic);
    const topicText =
      explainLang === 'hinglish' && tHinglish
        ? `Stop ${idx + 2}, ${topic.title}. ${tHinglish.intro} ${tHinglish.points.join(' ')} Exam tip: ${tHinglish.examTip}`
        : `Stop ${idx + 2}, ${topic.title}. ${topic.intro} ${topic.threeMarkPoints
            .map((arr) => arr.map((s) => s.text).join(''))
            .join(' ')}`;

    beats.push({
      id: topic.id,
      sceneKind: 'topic',
      label: `${idx + 2}. ${topic.title.split(' ').slice(0, 2).join(' ')}`,
      title: topic.title,
      topicId: topic.id,
      cameraPosition: topic.cameraPosition,
      cameraTarget: topic.cameraTarget,
      script: topicText.trim(),
      words: topicText.trim().split(/\s+/).filter(Boolean),
    });
  });

  if (beats.length < 4 && chapter.topics.length > 0) {
    const lastTopic = chapter.topics[chapter.topics.length - 1];
    const lastTopicHinglish = getTopicHinglish(lastTopic);
    const synthesisText =
      explainLang === 'hinglish' && chHinglish
        ? `Board Revision Wrap-Up: ${chHinglish.tagline}. ${lastTopicHinglish?.examTip ?? ''} Quick Mnemonic: ${lastTopic.mnemonicTitle} — ${lastTopic.mnemonic}`
        : `Board Revision Synthesis for ${chapter.shortTitle}: Remember ${lastTopic.mnemonicTitle}, ${lastTopic.mnemonic}. Key takeaway: ${lastTopic.intro}`;
    beats.push({
      id: `${chapter.id}:revision`,
      sceneKind: 'overview',
      label: `${beats.length + 1}. Exam Wrap`,
      title: `${chapter.shortTitle} · Board Revision`,
      topicId: lastTopic.id,
      cameraPosition: chapter.defaultCamera.position,
      cameraTarget: chapter.defaultCamera.target,
      script: synthesisText.trim(),
      words: synthesisText.trim().split(/\s+/).filter(Boolean),
    });
  }

  return beats;
}

export function computeWordIndexFromProgress(wordCount: number, progress: number, playing: boolean): number {
  if (wordCount <= 0) return -1;
  if (!playing && progress === 0) return -1;
  const clamped = Math.max(0, Math.min(1, progress));
  return Math.min(wordCount - 1, Math.floor(clamped * wordCount));
}

export function estimateSpeechDurationSec(wordCount: number, speed: number): number {
  const safeSpeed = Math.max(0.5, Math.min(2.5, speed || 1));
  return Math.max(4, wordCount / 2.35 / safeSpeed);
}

export const DEFAULT_VOICE_ID = 'ai:Kore';

export interface TtsFailureClassification {
  fallbackToDevice: boolean;
  rateLimited: boolean;
  userMessage: string;
}

export function isRateLimitErrorLike(status: number, code?: string, message?: string): boolean {
  if (status === 429) return true;
  const combined = `${code ?? ''} ${message ?? ''}`;
  return /rate[_\s-]?limit|too[_\s-]?many[_\s-]?requests|resource[_\s-]?exhausted|quota|\b429\b/i.test(
    combined,
  );
}

export function classifyTtsFailure(
  status: number,
  code?: string,
  message?: string,
): TtsFailureClassification {
  const rateLimited = isRateLimitErrorLike(status, code, message);
  if (rateLimited) {
    return {
      fallbackToDevice: true,
      rateLimited: true,
      userMessage: 'Built-in AI Kore quota reached — playing via Kore offline tutor fallback.',
    };
  }
  if (status === 503 || code === 'NO_API_KEY') {
    return {
      fallbackToDevice: true,
      rateLimited: false,
      userMessage: 'AI voice server unconfigured — playing via Kore offline tutor fallback.',
    };
  }
  if (status === 404 || status === 0) {
    return {
      fallbackToDevice: true,
      rateLimited: false,
      userMessage: 'Offline / standalone mode — playing via Kore offline tutor fallback.',
    };
  }
  return {
    fallbackToDevice: true,
    rateLimited: false,
    userMessage: 'AI Kore cloud temporary hiccup — playing via Kore offline tutor fallback.',
  };
}

export function sanitizeVoiceId(raw: unknown): string {
  if (typeof raw !== 'string') return DEFAULT_VOICE_ID;
  const trimmed = raw.trim();
  if (trimmed.startsWith('ai:') || trimmed.startsWith('device:')) {
    return trimmed;
  }
  return DEFAULT_VOICE_ID;
}

export function buildTtsApiUrl(baseUrl?: string): string {
  const clean = typeof baseUrl === 'string' ? baseUrl.trim().replace(/\/+$/, '') : '';
  return clean ? `${clean}/api/tts` : '/api/tts';
}

export function selectKoreFallbackVoice<
  T extends { name: string; lang: string; voiceURI?: string },
>(voices: readonly T[]): T | undefined {
  if (voices.length === 0) return undefined;
  const scoreVoice = (v: T): number => {
    let score = 0;
    if (/^en-IN$/i.test(v.lang)) score += 40;
    else if (/^hi-IN$/i.test(v.lang)) score += 25;
    else if (/^en/i.test(v.lang)) score += 15;
    if (/(female|woman|heera|raveena|veena|lekha|priya|aditi|neerja|samantha|ava|serena|aria|jenny|karen|victoria|natural|neural)/i.test(v.name)) {
      score += 30;
    }
    if (/google/i.test(v.name)) score += 10;
    return score;
  };
  let best = voices[0];
  let bestScore = scoreVoice(best);
  for (let i = 1; i < voices.length; i++) {
    const sc = scoreVoice(voices[i]);
    if (sc > bestScore) {
      bestScore = sc;
      best = voices[i];
    }
  }
  return best;
}

export interface GeminiServerErrorClassification {
  httpStatus: number;
  code: string;
  message: string;
  isRateLimit: boolean;
  fallbackToDevice: boolean;
}

export function classifyGeminiServerError(err: unknown): GeminiServerErrorClassification {
  const rec = (typeof err === 'object' && err !== null ? err : {}) as Record<string, unknown>;
  const rawStatus = typeof rec.status === 'number' ? rec.status : 0;
  const name = typeof rec.name === 'string' ? rec.name : '';
  const codeField = typeof rec.code === 'string' ? rec.code : '';
  const bodyField = typeof rec.body === 'string' ? rec.body : '';
  const msgField = err instanceof Error ? err.message : typeof rec.message === 'string' ? rec.message : '';
  const combined = `${name} ${codeField} ${bodyField} ${msgField}`;

  if (
    rawStatus === 429 ||
    /rate[_\s-]?limit|too[_\s-]?many[_\s-]?requests|resource[_\s-]?exhausted|quota|\b429\b/i.test(combined)
  ) {
    return {
      httpStatus: 429,
      code: 'RATE_LIMIT',
      message: 'Studio AI voice daily quota reached. Automatically switched to Device Voice.',
      isRateLimit: true,
      fallbackToDevice: true,
    };
  }

  if (
    rawStatus === 401 ||
    rawStatus === 403 ||
    /API_KEY_INVALID|PERMISSION_DENIED|UNAUTHENTICATED/i.test(combined)
  ) {
    return {
      httpStatus: 403,
      code: 'AUTH_ERROR',
      message: 'Gemini API key is invalid or lacks permission. Switched to Device Voice.',
      isRateLimit: false,
      fallbackToDevice: true,
    };
  }

  return {
    httpStatus: rawStatus >= 400 && rawStatus < 600 ? rawStatus : 502,
    code: 'TTS_UNAVAILABLE',
    message: msgField || 'AI audio service is temporarily unavailable. Switched to Device Voice.',
    isRateLimit: false,
    fallbackToDevice: true,
  };
}

