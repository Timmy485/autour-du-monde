import { legalHasGaps } from "~/libs/constant/legal";
import type { LegalDoc, LegalLocale } from "~/libs/legal/content";

/** Picks the page text for the current language and sets its head tags. */
export function useLegalPage(
  docs: Record<LegalLocale, LegalDoc>,
  descriptionKey: string,
) {
  const { locale, t } = useI18n();
  const doc = computed(() => docs[locale.value === "fr" ? "fr" : "en"]);

  useSeoMeta({
    title: () => `${doc.value.title} | Autour du Monde Consult`,
    description: () => t(descriptionKey),
    ogTitle: () => `${doc.value.title} | Autour du Monde Consult`,
    ogDescription: () => t(descriptionKey),
    ogType: "website",
    ogSiteName: "Autour du Monde Consult",
    // Keep drafts with "[TO COMPLETE]" markers out of search results.
    robots: legalHasGaps() ? "noindex, follow" : undefined,
  });

  return doc;
}
