
export enum BindingType {
  STANDARD = 'STANDARD',
  FRENCH_LINK = 'FRENCH_LINK',
  HARDCOVER = 'HARDCOVER'
}

export enum AppMode {
  SELECTION = 'SELECTION',
  STANDARD = 'STANDARD',
  STUDENT = 'STUDENT'
}

export interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  base64: string;
  pages: number;
}

export interface StudentWeek {
  weekNumber: number;
  files: UploadedFile[];
}

export interface PrintOrder {
  id: string;
  mode: AppMode;
  contentFiles: UploadedFile[];
  instructionsFile?: UploadedFile;
  binding: BindingType;
  useOCR: boolean;
  studentOrganizeByUs: boolean;
  syllabusFile?: UploadedFile;
  weeks: StudentWeek[];
  bulkFiles: UploadedFile[];
}

export interface PriceBreakdown {
  baseCost: number;
  bindingCost: number;
  ocrCost: number;
  orgCost: number;
  total: number;
  pageCount: number;
}
