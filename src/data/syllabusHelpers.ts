import { Chapter, ImplementationAcademicYear, AcademicYear, SyllabusTopic } from '../types';

export function flattenTopicsToSubtopics(topics: SyllabusTopic[]): string[] {
  return topics.map(t => {
    const label = t.code ? `${t.code} ${t.title}` : t.title;
    if (t.subtopics && t.subtopics.length > 0) {
      return `${label}: ${t.subtopics.join(', ')}`;
    }
    return label;
  });
}

export function makeChapter(params: {
  id: string;
  subjectId: string;
  chapterNumber: number;
  unitLabel?: string;
  title: string;
  hours: string;
  estimatedHours: number;
  topics: SyllabusTopic[];
}): Chapter {
  return {
    id: params.id,
    subjectId: params.subjectId,
    chapterNumber: params.chapterNumber,
    unitLabel: params.unitLabel || `Chapter ${params.chapterNumber}`,
    title: params.title,
    hours: params.hours,
    estimatedHours: params.estimatedHours,
    topics: params.topics,
    subtopics: flattenTopicsToSubtopics(params.topics)
  };
}

export const IMPLEMENTATION_YEARS: { year: ImplementationAcademicYear; classLevel: AcademicYear; label: string }[] = [
  { year: '2024-2025', classLevel: 'FY B.Sc. IT', label: '2024-2025 (F.Y. B.Sc. IT)' },
  { year: '2025-2026', classLevel: 'SY B.Sc. IT', label: '2025-2026 (S.Y. B.Sc. IT)' },
  { year: '2026-2027', classLevel: 'TY B.Sc. IT', label: '2026-2027 (T.Y. B.Sc. IT)' }
];

export const CLASS_TO_IMPL_YEAR: Record<AcademicYear, ImplementationAcademicYear> = {
  'FY B.Sc. IT': '2024-2025',
  'SY B.Sc. IT': '2025-2026',
  'TY B.Sc. IT': '2026-2027'
};

export const IMPL_YEAR_TO_CLASS: Record<ImplementationAcademicYear, AcademicYear> = {
  '2024-2025': 'FY B.Sc. IT',
  '2025-2026': 'SY B.Sc. IT',
  '2026-2027': 'TY B.Sc. IT'
};

export const CLASS_SEMESTERS_MAP: Record<AcademicYear, { value: number; label: string }[]> = {
  'FY B.Sc. IT': [
    { value: 1, label: 'Semester I (FY B.Sc. IT)' },
    { value: 2, label: 'Semester II (FY B.Sc. IT)' }
  ],
  'SY B.Sc. IT': [
    { value: 3, label: 'Semester III (SY B.Sc. IT)' },
    { value: 4, label: 'Semester IV (SY B.Sc. IT)' }
  ],
  'TY B.Sc. IT': [
    { value: 5, label: 'Semester V (TY B.Sc. IT)' },
    { value: 6, label: 'Semester VI (TY B.Sc. IT)' }
  ]
};
