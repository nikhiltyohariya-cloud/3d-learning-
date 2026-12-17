import assert from 'node:assert/strict';
import test from 'node:test';
import { ALL_SUBJECT_CHAPTERS, SUBJECT_CHAPTERS_MAP } from '../data/allSubjectsData';
import {
  buildChapterVideoBeats,
  buildTtsApiUrl,
  classifyGeminiServerError,
  classifyTtsFailure,
  computeWordIndexFromProgress,
  DEFAULT_VOICE_ID,
  estimateSpeechDurationSec,
  isRateLimitErrorLike,
  sanitizeVoiceId,
  selectKoreFallbackVoice,
} from './explainerLogic';

test('all 61 chapters across 4 CBSE Class 12 Humanities subjects are present', () => {
  assert.equal(SUBJECT_CHAPTERS_MAP.history.length, 12);
  assert.equal(SUBJECT_CHAPTERS_MAP['political-science'].length, 15);
  assert.equal(SUBJECT_CHAPTERS_MAP.geography.length, 17);
  assert.equal(SUBJECT_CHAPTERS_MAP['english-elective'].length, 17);
  assert.equal(ALL_SUBJECT_CHAPTERS.length, 61);
});

test('every chapter produces 4+ synchronized video beats in both hinglish and english', () => {
  for (const ch of ALL_SUBJECT_CHAPTERS) {
    for (const lang of ['hinglish', 'english'] as const) {
      const beats = buildChapterVideoBeats(ch, lang);
      assert.ok(beats.length >= 4, `${ch.id} (${lang}) should have at least 4 beats, got ${beats.length}`);
      for (const beat of beats) {
        assert.ok(beat.script.length > 20, `${ch.id} beat ${beat.id} has empty script`);
        assert.ok(beat.words.length >= 5, `${ch.id} beat ${beat.id} has too few words`);
        assert.equal(beat.cameraPosition.length, 3);
        assert.equal(beat.cameraTarget.length, 3);
      }
    }
  }
});

test('word index and duration estimation handle bounds and speed multipliers', () => {
  assert.equal(computeWordIndexFromProgress(20, 0, false), -1);
  assert.equal(computeWordIndexFromProgress(20, 0, true), 0);
  assert.equal(computeWordIndexFromProgress(20, 0.5, true), 10);
  assert.equal(computeWordIndexFromProgress(20, 1.0, true), 19);

  const d1 = estimateSpeechDurationSec(47, 1);
  const dFast = estimateSpeechDurationSec(47, 1.5);
  assert.ok(d1 > dFast);
  assert.ok(estimateSpeechDurationSec(3, 1) >= 4);
});

test('TTS 429 rate-limit and offline errors cleanly classify for Device Voice fallback', () => {
  assert.equal(
    isRateLimitErrorLike(429, undefined, undefined),
    true,
  );
  assert.equal(
    isRateLimitErrorLike(
      500,
      'too_many_requests',
      'RateLimitError: 429 Rate limit exceeded for model gemini-3.8-flash-lite-tts',
    ),
    true,
  );
  assert.equal(isRateLimitErrorLike(502, 'BAD_GATEWAY', 'Empty output'), false);

  const quota = classifyTtsFailure(429, 'RATE_LIMIT', 'Rate limit exceeded');
  assert.equal(quota.fallbackToDevice, true);
  assert.equal(quota.rateLimited, true);
  assert.match(quota.userMessage, /Kore/i);

  const offline = classifyTtsFailure(0, undefined, 'Failed to fetch');
  assert.equal(offline.fallbackToDevice, true);
  assert.equal(offline.rateLimited, false);

  assert.equal(DEFAULT_VOICE_ID, 'ai:Kore');
  assert.equal(sanitizeVoiceId('ai:Kore'), 'ai:Kore');
  assert.equal(sanitizeVoiceId('device:en-IN'), 'device:en-IN');
  assert.equal(sanitizeVoiceId('invalid'), 'ai:Kore');
  assert.equal(sanitizeVoiceId(null), 'ai:Kore');

  assert.equal(buildTtsApiUrl(), '/api/tts');
  assert.equal(buildTtsApiUrl('https://example.run.app/'), 'https://example.run.app/api/tts');

  const best = selectKoreFallbackVoice([
    { name: 'Generic Male Voice', lang: 'en-US' },
    { name: 'Google India Female Natural', lang: 'en-IN' },
    { name: 'French Voice', lang: 'fr-FR' },
  ]);
  assert.equal(best?.name, 'Google India Female Natural');
});

test('server-side Gemini error classifier returns HTTP 429 on RateLimitError instead of 500', () => {
  const rateErr = Object.assign(
    new Error('429 Rate limit exceeded for model gemini-3.8-flash-lite-tts'),
    {
      name: 'RateLimitError',
      body: '{"error":{"message":"Rate limit exceeded","code":"too_many_requests"}}',
    },
  );
  const res = classifyGeminiServerError(rateErr);
  assert.equal(res.httpStatus, 429);
  assert.equal(res.code, 'RATE_LIMIT');
  assert.equal(res.isRateLimit, true);
  assert.equal(res.fallbackToDevice, true);

  const authErr = Object.assign(new Error('API_KEY_INVALID'), { status: 403 });
  const authRes = classifyGeminiServerError(authErr);
  assert.equal(authRes.httpStatus, 403);
  assert.equal(authRes.code, 'AUTH_ERROR');
});

