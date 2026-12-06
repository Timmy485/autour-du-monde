// Business details shown on the legal notice and privacy policy pages.
//
//   null   = still to complete: the page shows a visible "[TO COMPLETE]" marker
//            and is kept out of search results (noindex) until every gap is filled.
//   false  = does not apply to this business: the line is left out.
//   string = the value to show.
//
// Contact details (address, phone, email) come from CONTACT, so they can't drift.
// Checked against the public register (recherche-entreprises.api.gouv.fr) on 2026-12-06:
// SIREN 950861518, nature juridique 1000 (entrepreneur individuel), no share capital.
export const LEGAL = {
  /** Exact registered name. Sole trader: "First Last EI" (or "First Last, entrepreneur individuel"). Company: "Autour du Monde Consult SAS" etc. */
  publisherName: "Anthony Osei-Agyei EI" as string | null,
  /** Name the business trades under (not registered as a trade name in the register). */
  tradeName: "Autour du Monde Consult" as string | false | null,
  /** Legal form, e.g. "Entreprise individuelle (micro-entreprise)", "SASU", "SARL". */
  legalForm: "Entreprise individuelle (EI)" as string | null,
  /** Share capital, companies only, e.g. "1 000 €". false for a sole trader. */
  shareCapital: false as string | false | null,
  /** 14-digit SIRET of the Toulouse establishment. */
  siret: "950 861 518 00013" as string | null,
  /** Register the business is entered in: RCS ("RCS Toulouse 123 456 789") or, for an EI outside the RCS, the RNE. */
  registration: "Registre national des entreprises (RNE), SIREN 950 861 518" as string | false | null,
  /** Intra-EU VAT number, e.g. "FR12 123456789". false if VAT-exempt (franchise en base): the page then says "TVA non applicable, art. 293 B du CGI". */
  vatNumber: false as string | false | null,
  /** Person legally responsible for what the site publishes. */
  publicationDirector: "Anthony Osei-Agyei" as string | null,
  /** Consumer mediator: name, website and address. false until one is appointed. */
  // false for now: Anthony is to sign up with an approved mediator (Consumer Code L.612-1), then put its name, website and address here.
  mediator: false as string | false | null,
  /** Date the pages were last reviewed (YYYY-MM-DD). */
  lastUpdated: "2026-12-06",
} as const;

export type LegalKey = Exclude<keyof typeof LEGAL, "lastUpdated">;

/** Website host, required by LCEN art. 1-1. */
export const HOST = {
  name: "Netlify, Inc.",
  address: "101 2nd Street, Suite 575, San Francisco, CA 94105, USA",
  phone: "+1 415 691 1573",
  website: "https://www.netlify.com",
} as const;

/** True while any LEGAL value is still null (a "[TO COMPLETE]" marker is showing). */
export const legalHasGaps = () =>
  (Object.keys(LEGAL) as (keyof typeof LEGAL)[]).some((k) => LEGAL[k] === null);
