import { Subject, Chapter } from '../types';
import { FY_THEORY_SUBJECTS, FY_CHAPTERS } from './officialSyllabusFy';
import { SY_THEORY_SUBJECTS, SY_CHAPTERS } from './officialSyllabusSy';
import { TY_THEORY_SUBJECTS, TY_CHAPTERS } from './officialSyllabusTy';

export * from './syllabusHelpers';

export const OFFICIAL_THEORY_SUBJECTS: Subject[] = [
  ...FY_THEORY_SUBJECTS,
  ...SY_THEORY_SUBJECTS,
  ...TY_THEORY_SUBJECTS
];

export const OFFICIAL_CHAPTERS: Chapter[] = [
  ...FY_CHAPTERS,
  ...SY_CHAPTERS,
  ...TY_CHAPTERS
];
