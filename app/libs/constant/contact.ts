// Single source for the business contact details.
// Used by the contact section, the footer and the JSON-LD in pages/index.vue,
// so what visitors see always matches what Google reads.
export const CONTACT = {
  email: "autourdumondeconsult@gmail.com",
  /** E.164, for tel: links and structured data. */
  phone: "+33627475218",
  /** Human-readable French format. */
  phoneDisplay: "+33 6 27 47 52 18",
  whatsappUrl: "https://wa.me/33627475218",
  address: {
    streetAddress: "4 Rue Ferdinand Laulanie",
    postalCode: "31100",
    addressLocality: "Toulouse",
    addressRegion: "Occitanie",
    addressCountry: "FR",
  },
} as const;
