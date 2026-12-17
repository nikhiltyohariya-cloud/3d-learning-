export type SubjectId = 'history' | 'political-science' | 'geography' | 'english-elective';

export type HistoryPartId = 'part-1' | 'part-2' | 'part-3';

export type ViewMode = 'timeline' | 'chapter' | 'book' | 'mindmap';

export interface FactSegment {
  text: string;
  underline?: boolean;
}

export interface TimelineEvent {
  date: string;
  title: string;
  detail: string;
}

export interface TopperMCQ {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TopicHinglishContent {
  intro: string;
  points: string[];
  examTip: string;
}

export interface ChapterHinglishContent {
  tagline: string;
  storyExplainer: string;
  timelineNarration: string;
}

export interface TopperTopicItem {
  id: string;
  title: string;
  subtitle: string;
  marksTag: string;
  intro: string;
  threeMarkPoints: FactSegment[][];
  fiveMarkPoints: FactSegment[][];
  mnemonicTitle: string;
  mnemonic: string;
  mcq: TopperMCQ;
  anchorPosition: [number, number, number];
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  hinglish?: TopicHinglishContent;
}

export interface MindMapNodeSpec {
  id: string;
  label: string;
  category: 'concept' | 'figure' | 'event';
  position: [number, number, number];
  connectedTo: string[];
  topicId: string;
}

export type HistoryDioramaKind =
  | 'harappan'
  | 'ashokan-pillar'
  | 'mahabharata-scroll'
  | 'sanchi-stupa'
  | 'travellers-astrolabe'
  | 'bhakti-sufi'
  | 'vijayanagara-hampi'
  | 'mughal-agrarian'
  | 'colonial-santhal'
  | 'revolt-1857'
  | 'gandhi-dandi'
  | 'constitution-hall';

export type GeneralDioramaKind =
  | 'bipolar-spheres'
  | 'regional-blocs'
  | 'globe-council'
  | 'earth-canopy'
  | 'parliament-pillars'
  | 'federal-mosaic'
  | 'demographic-terrain'
  | 'primary-terrace'
  | 'industrial-hub'
  | 'corridor-canal'
  | 'energy-grid'
  | 'watershed-valley'
  | 'literary-prism'
  | 'poetic-sundial'
  | 'xanadu-dome'
  | 'cinema-stage'
  | 'dialogue-theatre';

export type DioramaKind = HistoryDioramaKind | GeneralDioramaKind;

export interface HistoryChapter {
  id: string;
  subject?: SubjectId;
  themeNumber: number;
  part: string; // e.g. 'part-1' | 'book-1' | 'stories'
  partLabel: string;
  eraLabel: string;
  yearSortKey: number;
  chapterCode: string;
  title: string;
  shortTitle: string;
  overview: string;
  dioramaKind: DioramaKind;
  accentHex: string;
  defaultCamera: {
    position: [number, number, number];
    target: [number, number, number];
  };
  timelineEvents: TimelineEvent[];
  topics: TopperTopicItem[];
  mindMapNodes: MindMapNodeSpec[];
  hinglish?: ChapterHinglishContent;
}

export type SubjectChapter = HistoryChapter & { subject: SubjectId };
