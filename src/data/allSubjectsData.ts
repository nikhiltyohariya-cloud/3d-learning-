import {
  ChapterHinglishContent,
  SubjectChapter,
  SubjectId,
  TopicHinglishContent,
  TopperTopicItem,
} from '../types/cbse';
import { ENGLISH_CHAPTERS } from './englishData';
import { GEOGRAPHY_CHAPTERS } from './geographyData';
import { CHAPTER_HINGLISH, TOPIC_HINGLISH } from './hinglishExplainerData';
import { HISTORY_CHAPTERS } from './historyData';
import { POLSCI_CHAPTERS } from './polSciData';

export interface SubjectPartTab {
  id: string;
  label: string;
  accentHex: string;
}

export interface SubjectMeta {
  id: SubjectId;
  label: string;
  shortLabel: string;
  titleText: string;
  sequenceTitle: string;
  accentHex: string;
  parts: SubjectPartTab[];
}

export const SUBJECT_META: Record<SubjectId, SubjectMeta> = {
  history: {
    id: 'history',
    label: 'History',
    shortLabel: 'History',
    titleText: 'History 3D Chronological Atlas',
    sequenceTitle: 'All 12 Themes in Order',
    accentHex: '#f59e0b',
    parts: [
      { id: 'all', label: 'All (12)', accentHex: '#f59e0b' },
      { id: 'part-1', label: 'Part I', accentHex: '#f59e0b' },
      { id: 'part-2', label: 'Part II', accentHex: '#10b981' },
      { id: 'part-3', label: 'Part III', accentHex: '#38bdf8' },
    ],
  },
  'political-science': {
    id: 'political-science',
    label: 'Political Science',
    shortLabel: 'Pol. Sci',
    titleText: 'Political Science 3D Studio',
    sequenceTitle: 'All 15 Chapters in Order',
    accentHex: '#06b6d4',
    parts: [
      { id: 'all', label: 'All (15)', accentHex: '#06b6d4' },
      { id: 'world-politics', label: 'World (7)', accentHex: '#06b6d4' },
      { id: 'india-politics', label: 'India (8)', accentHex: '#38bdf8' },
    ],
  },
  geography: {
    id: 'geography',
    label: 'Geography',
    shortLabel: 'Geography',
    titleText: 'Geography 3D Terrain Atlas',
    sequenceTitle: 'All 17 Chapters in Order',
    accentHex: '#10b981',
    parts: [
      { id: 'all', label: 'All (17)', accentHex: '#10b981' },
      { id: 'human-geo', label: 'World (8)', accentHex: '#10b981' },
      { id: 'india-geo', label: 'India (9)', accentHex: '#34d399' },
    ],
  },
  'english-elective': {
    id: 'english-elective',
    label: 'English Elective',
    shortLabel: 'English',
    titleText: 'Kaleidoscope 3D Literature Stage',
    sequenceTitle: 'All 17 Texts in Order',
    accentHex: '#a78bfa',
    parts: [
      { id: 'all', label: 'All (17)', accentHex: '#a78bfa' },
      { id: 'stories', label: 'Stories', accentHex: '#a78bfa' },
      { id: 'poetry', label: 'Poetry', accentHex: '#c084fc' },
      { id: 'non-fiction', label: 'Prose', accentHex: '#e879f9' },
      { id: 'drama', label: 'Drama', accentHex: '#f472b6' },
    ],
  },
};

export const SUBJECT_ORDER: SubjectId[] = [
  'history',
  'political-science',
  'geography',
  'english-elective',
];

export const NORMALIZED_HISTORY_CHAPTERS: SubjectChapter[] = HISTORY_CHAPTERS.map((ch) => ({
  ...ch,
  subject: 'history',
}));

export const SUBJECT_CHAPTERS_MAP: Record<SubjectId, SubjectChapter[]> = {
  history: NORMALIZED_HISTORY_CHAPTERS,
  'political-science': POLSCI_CHAPTERS,
  geography: GEOGRAPHY_CHAPTERS,
  'english-elective': ENGLISH_CHAPTERS,
};

export const ALL_SUBJECT_CHAPTERS: SubjectChapter[] = [
  ...NORMALIZED_HISTORY_CHAPTERS,
  ...POLSCI_CHAPTERS,
  ...GEOGRAPHY_CHAPTERS,
  ...ENGLISH_CHAPTERS,
];

export function getChapterHinglish(chapter: {
  id: string;
  hinglish?: ChapterHinglishContent;
}): ChapterHinglishContent | undefined {
  return chapter.hinglish ?? CHAPTER_HINGLISH[chapter.id];
}

export function getTopicHinglish(topic: TopperTopicItem): TopicHinglishContent | undefined {
  return topic.hinglish ?? TOPIC_HINGLISH[topic.id];
}
