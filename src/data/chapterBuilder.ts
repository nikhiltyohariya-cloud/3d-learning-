import {
  ChapterHinglishContent,
  DioramaKind,
  FactSegment,
  MindMapNodeSpec,
  SubjectChapter,
  SubjectId,
  TimelineEvent,
  TopicHinglishContent,
  TopperMCQ,
  TopperTopicItem,
} from '../types/cbse';

export function seg(text: string, underline = false): FactSegment {
  return { text, underline };
}

export interface TopicSeed {
  id: string;
  title: string;
  subtitle: string;
  marksTag?: string;
  intro: string;
  threeMarkPoints: FactSegment[][];
  fiveMarkPoints: FactSegment[][];
  mnemonicTitle: string;
  mnemonic: string;
  mcq: TopperMCQ;
  hinglish: TopicHinglishContent;
}

export interface ChapterSeed {
  id: string;
  subject: SubjectId;
  themeNumber: number;
  part: string;
  partLabel: string;
  eraLabel: string;
  yearSortKey: number;
  chapterCode: string;
  title: string;
  shortTitle: string;
  overview: string;
  dioramaKind: DioramaKind;
  accentHex: string;
  timelineEvents: TimelineEvent[];
  hinglish: ChapterHinglishContent;
  topics: [TopicSeed, TopicSeed];
  mindLabels?: [string, string, string, string];
}

export function buildSubjectChapter(seed: ChapterSeed): SubjectChapter {
  const [t1, t2] = seed.topics;

  const topic1: TopperTopicItem = {
    id: t1.id,
    title: t1.title,
    subtitle: t1.subtitle,
    marksTag: t1.marksTag ?? '3 & 5 Marks',
    intro: t1.intro,
    threeMarkPoints: t1.threeMarkPoints,
    fiveMarkPoints: t1.fiveMarkPoints,
    mnemonicTitle: t1.mnemonicTitle,
    mnemonic: t1.mnemonic,
    mcq: t1.mcq,
    hinglish: t1.hinglish,
    anchorPosition: [-1.8, 1.55, 0.25],
    cameraPosition: [-4.6, 3.4, 4.4],
    cameraTarget: [-1.6, 1.25, 0.2],
  };

  const topic2: TopperTopicItem = {
    id: t2.id,
    title: t2.title,
    subtitle: t2.subtitle,
    marksTag: t2.marksTag ?? '5 Marks',
    intro: t2.intro,
    threeMarkPoints: t2.threeMarkPoints,
    fiveMarkPoints: t2.fiveMarkPoints,
    mnemonicTitle: t2.mnemonicTitle,
    mnemonic: t2.mnemonic,
    mcq: t2.mcq,
    hinglish: t2.hinglish,
    anchorPosition: [1.8, 1.55, -0.25],
    cameraPosition: [4.6, 3.4, 4.4],
    cameraTarget: [1.6, 1.25, -0.2],
  };

  const labels = seed.mindLabels ?? [
    t1.title.split(':')[0].slice(0, 26),
    seed.timelineEvents[0]?.title.slice(0, 24) ?? 'Key Milestone',
    t2.title.split(':')[0].slice(0, 26),
    seed.timelineEvents[1]?.title.slice(0, 24) ?? 'Core Impact',
  ];

  const mindMapNodes: MindMapNodeSpec[] = [
    {
      id: `${seed.id}-hub`,
      label: seed.shortTitle,
      category: 'concept',
      position: [0, 1.6, 0],
      connectedTo: [`${seed.id}-n1`, `${seed.id}-n2`, `${seed.id}-n3`, `${seed.id}-n4`],
      topicId: t1.id,
    },
    {
      id: `${seed.id}-n1`,
      label: labels[0],
      category: 'concept',
      position: [-2.3, 2.0, -0.8],
      connectedTo: [`${seed.id}-n2`],
      topicId: t1.id,
    },
    {
      id: `${seed.id}-n2`,
      label: labels[1],
      category: 'event',
      position: [-2.0, 1.0, 1.6],
      connectedTo: [],
      topicId: t1.id,
    },
    {
      id: `${seed.id}-n3`,
      label: labels[2],
      category: 'figure',
      position: [2.3, 2.0, 0.8],
      connectedTo: [`${seed.id}-n4`],
      topicId: t2.id,
    },
    {
      id: `${seed.id}-n4`,
      label: labels[3],
      category: 'event',
      position: [2.0, 1.0, -1.6],
      connectedTo: [],
      topicId: t2.id,
    },
  ];

  return {
    id: seed.id,
    subject: seed.subject,
    themeNumber: seed.themeNumber,
    part: seed.part,
    partLabel: seed.partLabel,
    eraLabel: seed.eraLabel,
    yearSortKey: seed.yearSortKey,
    chapterCode: seed.chapterCode,
    title: seed.title,
    shortTitle: seed.shortTitle,
    overview: seed.overview,
    dioramaKind: seed.dioramaKind,
    accentHex: seed.accentHex,
    defaultCamera: { position: [6.8, 4.6, 6.8], target: [0, 1.25, 0] },
    timelineEvents: seed.timelineEvents,
    topics: [topic1, topic2],
    mindMapNodes,
    hinglish: seed.hinglish,
  };
}
