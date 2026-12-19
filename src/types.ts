export type AcademicYear = 1 | 2 | 3;

export type SemesterNumber = 1 | 2 | 3 | 4 | 5 | 6;

export type DocCategory =
  | 'Lab Record'
  | 'User Guide'
  | 'Theory Notes'
  | 'Practical'
  | 'Assignment'
  | 'Reference'
  | 'Exam Prep';

export type DocSourceType = 'bundled-pdf' | 'uploaded-file' | 'external-link' | 'note';

export type AppSection = 'overview' | 'important';

export interface VaultDocument {
  id: string;
  title: string;
  subtitle?: string;
  year: AcademicYear;
  semester: SemesterNumber;
  subject: string;
  category: DocCategory;
  sourceType: DocSourceType;
  /** Public path for bundled PDFs or external URL for link docs */
  url?: string;
  /** IndexedDB key for user-uploaded binary files */
  blobKey?: string;
  /** Inline text content for quick study notes */
  noteContent?: string;
  fileName?: string;
  mimeType?: string;
  fileSizeBytes?: number;
  pageCount?: number;
  important: boolean;
  addedAt: string; // ISO date string
  description: string;
  linkedGuideSection?: GuideGroupKey;
  isBundled?: boolean;
}

export type GuideGroupKey = 'part-a' | 'b1-word' | 'b2-excel' | 'b3-ppt' | 'b4-internet' | 'b5-flowgorithm';

export interface GuideFormula {
  label: string;
  code: string;
}

export interface GuideTableData {
  headers: string[];
  rows: string[][];
  numericCols?: number[];
}

export interface GuideItem {
  id: string;
  group: GuideGroupKey;
  number: string;
  title: string;
  aim: string;
  steps: string[];
  realExample?: string;
  formulas?: GuideFormula[];
  codeBlock?: string;
  variables?: string;
  table?: GuideTableData;
  sourceDocId: string;
  sourcePage: number;
  bullets?: { heading: string; text: string }[];
  launchLabTab?: 'excel' | 'flowgorithm' | 'search';
}

export interface YearPlan {
  year: AcademicYear;
  label: string;
  academicSpan: string;
  theme: string;
  description: string;
  semesters: {
    semester: SemesterNumber;
    title: string;
    focusAreas: string[];
  }[];
}
