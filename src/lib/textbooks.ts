import { getEntry, getCollection } from 'astro:content';
import type { Textbook, Chapter, Section } from '@/textbook-loader';

export const DEFAULT_LANGUAGE = 'en';

/**
 * Routing key for an edition. English keeps the bare version (e.g. "v1") so existing
 * URLs are unchanged; other languages get a suffix (e.g. "v1-no") so routes don't
 * collide on version alone.
 */
export function editionKey(version: string, language: string): string {
  return language === DEFAULT_LANGUAGE ? version : `${version}-${language}`;
}

/**
 * All textbook editions, across every language.
 */
export async function getEditions() {
  return getCollection('textbooks');
}

/**
 * Distinct languages that have an edition, default language first.
 */
export async function getAvailableLanguages(): Promise<string[]> {
  const editions = await getEditions();
  const langs = Array.from(new Set(editions.map((e) => e.data.language)));
  return langs.sort((a, b) =>
    a === DEFAULT_LANGUAGE ? -1 : b === DEFAULT_LANGUAGE ? 1 : a.localeCompare(b)
  );
}

/**
 * Get a textbook by version (and language, defaulting to English).
 */
export async function getTextbook(version: string, lang: string = DEFAULT_LANGUAGE): Promise<Textbook> {
  const textbook = await getEntry('textbooks', `${version}-${lang}`);

  if (textbook) {
    return textbook.data;
  }

  throw new Error(`Textbook not found: ${version}-${lang}`);
}

/**
 * Get the latest textbook version for a language (defaulting to English).
 */
export async function getLatestTextbook(lang: string = DEFAULT_LANGUAGE): Promise<Textbook> {
  const editions = await getEditions();

  const sorted = editions
    .filter((t) => t.data.language === lang)
    .sort((a, b) => b.data.version.localeCompare(a.data.version));

  if (sorted.length > 0) {
    return sorted[0].data;
  }

  throw new Error(`No textbooks found for language: ${lang}`);
}

/**
 * Build the URL to a section, honoring the language's edition key.
 */
export function sectionPath(textbook: Textbook, chapter: Chapter, section: Section): string {
  return `/chapters/${editionKey(textbook.version, textbook.language)}/${chapter.slug}/${section.slug}`;
}

/**
 * Build the URL to a chapter (its first section), honoring the edition key.
 */
export function chapterPath(textbook: Textbook, chapter: Chapter): string {
  const first = chapter.sections[0];
  if (first) {
    return sectionPath(textbook, chapter, first);
  }
  return `/chapters/${editionKey(textbook.version, textbook.language)}/${chapter.slug}`;
}

/**
 * Get the URL to the first section of the first chapter of the latest textbook
 * for a language (defaulting to English).
 */
export async function getFirstChapterUrl(lang: string = DEFAULT_LANGUAGE): Promise<string> {
  const textbook = await getLatestTextbook(lang);
  const firstChapter = textbook.chapters[0];
  if (firstChapter?.sections[0]) {
    return sectionPath(textbook, firstChapter, firstChapter.sections[0]);
  }
  return '/read';
}

/**
 * Get all English textbooks (used by the version selector and back-compat callers).
 */
export async function getTextbooks() {
  const editions = await getEditions();
  return editions.filter((t) => t.data.language === DEFAULT_LANGUAGE);
}

export type LanguageTarget = {
  language: string;
  url: string;
  current: boolean;
};

function sectionUrlByNumber(
  textbook: Textbook,
  chapterNumber: number,
  sectionNumber: number
): string | null {
  const chapter = textbook.chapters.find((c) => c.number === chapterNumber);
  const section = chapter?.sections.find((s) => s.number === sectionNumber);
  return chapter && section ? sectionPath(textbook, chapter, section) : null;
}

function firstSectionUrl(textbook: Textbook): string | null {
  const chapter = textbook.chapters[0];
  const section = chapter?.sections[0];
  return chapter && section ? sectionPath(textbook, chapter, section) : null;
}

/**
 * Targets for the language switch given the current textbook and (optionally) the
 * active section. For each available language, map to the same chapter/section by
 * number; fall back to that language's first chapter when the section isn't
 * translated yet; omit a language whose edition doesn't exist.
 */
export async function languageSwitchTargets(
  current: Textbook,
  activeSection?: { chapterNumber: number; number: number }
): Promise<LanguageTarget[]> {
  const editions = await getEditions();
  const languages = await getAvailableLanguages();
  const targets: LanguageTarget[] = [];

  for (const language of languages) {
    const edition =
      language === current.language
        ? current
        : (
            editions.find(
              (e) => e.data.version === current.version && e.data.language === language
            ) ?? editions.find((e) => e.data.language === language)
          )?.data;

    if (!edition) continue;

    const mapped = activeSection
      ? sectionUrlByNumber(edition, activeSection.chapterNumber, activeSection.number)
      : null;
    const url = mapped ?? firstSectionUrl(edition) ?? '/read';

    targets.push({ language, url, current: language === current.language });
  }

  return targets;
}

/**
 * Targets for the language switch on non-reader pages (home, /read, marketing):
 * each available language links to its reader entry (first chapter).
 */
export async function languageEntryTargets(
  currentLanguage: string = DEFAULT_LANGUAGE
): Promise<LanguageTarget[]> {
  const languages = await getAvailableLanguages();
  const targets: LanguageTarget[] = [];

  for (const language of languages) {
    try {
      const textbook = await getLatestTextbook(language);
      const url = firstSectionUrl(textbook) ?? '/read';
      targets.push({ language, url, current: language === currentLanguage });
    } catch {
      // No edition for this language yet; skip.
    }
  }

  return targets;
}
