export type Language = 'zh' | 'en';

export interface Translation {
  id: string;
  source_text: string;
  translated_text: string;
  source_lang: Language;
  target_lang: Language;
  created_at: string;
}

export interface TranslateRequest {
  text: string;
  source_lang: Language;
  target_lang: Language;
}

export interface TranslateResponse {
  translated_text: string;
}

export interface ApiError {
  error: string;
}