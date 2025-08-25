export interface NameGenerationRequest {
  category: string;
  gender: string;
  startingLetter: string;
  count: number;
  origin?: string;
}

export interface GeneratedName {
  name: string;
  meaning: string;
  origin?: string;
  etymology?: string;
  alternativeMeanings?: string[];
  historicalReferences?: string[];
  popularIn?: string[];
  commonSpellings?: string[];
  nicknames?: string[];
  internationalVariants?: { [key: string]: string };
  famousHistory?: string[];
}

export interface NameGenerationResponse {
  names: GeneratedName[];
  success: boolean;
  error?: string;
}

export interface NameMeaningRequest {
  names: string[];
}

export interface NameMeaningResponse {
  names: GeneratedName[];
  success: boolean;
  error?: string;
}

export interface SimilarNamesRequest {
  name: string;
  type: 'similar' | 'sibling';
  gender?: string;
  count?: number;
}

export interface SimilarNamesResponse {
  names: GeneratedName[];
  success: boolean;
  error?: string;
}

export interface DetailedNameRequest {
  name: string;
}

export interface DetailedNameResponse {
  name: GeneratedName;
  success: boolean;
  error?: string;
}

export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

export interface FormData {
  category: string;
  gender: string;
  startingLetter: string;
  count: number;
  origin: string;
}

export interface FavoriteNames {
  [key: string]: GeneratedName;
}