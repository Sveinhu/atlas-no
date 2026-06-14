/**
 * Per-language UI strings for the textbook reader. These are reader "chrome"
 * (labels around the content), separate from the chapter content itself which
 * comes from the Google Docs. Falls back to English for unknown languages.
 */
export type ReaderStrings = {
  chapter: string;
  chapterShort: string;
  writtenBy: string;
  previous: string;
  next: string;
};

const STRINGS: Record<string, ReaderStrings> = {
  en: {
    chapter: 'Chapter',
    chapterShort: 'Ch.',
    writtenBy: 'Written by',
    previous: 'Previous',
    next: 'Next',
  },
  no: {
    chapter: 'Kapittel',
    chapterShort: 'Kap.',
    writtenBy: 'Skrevet av',
    previous: 'Forrige',
    next: 'Neste',
  },
};

export function readerStrings(lang: string): ReaderStrings {
  return STRINGS[lang] ?? STRINGS.en;
}
