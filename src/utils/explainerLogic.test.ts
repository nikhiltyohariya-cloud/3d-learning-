import assert from 'node:assert/strict';
import test from 'node:test';
import { ALL_SUBJECT_CHAPTERS, SUBJECT_CHAPTERS_MAP } from '../data/allSubjectsData';
import {
  buildChapterVideoBeats,
  computeWordIndexFromProgress,
  estimateSpeechDurationSec,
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
