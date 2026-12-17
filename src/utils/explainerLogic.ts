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
