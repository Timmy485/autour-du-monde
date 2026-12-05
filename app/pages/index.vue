<template>
  <div>
    <SectionsHero />
    <SectionsAbout />
    <SectionsServices />
    <SectionsTestimonials />
    <SectionsProcess />
    <SectionsTeam />
    <SectionsContact />
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n();
const site = useSiteConfig();
const siteUrl = site.url.replace(/\/$/, "");
const ogImage = `${siteUrl}/images/og-image.jpg`;

useSeoMeta({
  title: () => t("seo.title"),
  description: () => t("seo.description"),
  ogTitle: () => t("seo.title"),
  ogDescription: () => t("seo.description"),
  ogType: "website",
  ogSiteName: "Autour du Monde Consult",
  ogImage,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: () => t("seo.ogImageAlt"),
  twitterCard: "summary_large_image",
  twitterTitle: () => t("seo.title"),
  twitterDescription: () => t("seo.description"),
  twitterImage: ogImage,
});

// Business details for Google and AI search (schema.org).
// Keep in sync with the contact details shown in SectionsContact.
const structuredData = computed(() => ({
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${siteUrl}/#business`,
  name: "Autour du Monde Consult",
  description: t("seo.description"),
  url: siteUrl,
  logo: `${siteUrl}/images/white_logo.png`,
  image: ogImage,
  email: "autourdumondeconsult@gmail.com",
  telephone: "+33627475218",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: "+33627475218",
    email: "autourdumondeconsult@gmail.com",
    availableLanguage: ["en", "fr"],
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "4 Rue Ferdinand Laulanie",
    postalCode: "31100",
    addressLocality: "Toulouse",
    addressRegion: "Occitanie",
    addressCountry: "FR",
  },
  areaServed: [
    { "@type": "Country", name: "France" },
    { "@type": "Country", name: "Ghana" },
  ],
  founder: { "@type": "Person", name: "Anthony Osei-Agyei" },
  sameAs: ["https://www.instagram.com/autourdumonde_consult"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: t("services.subtitle"),
    itemListElement: (["legal", "travel", "admin"] as const).map((key) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: t(`services.${key}.title`),
        description: t(`services.${key}.description`),
      },
    })),
  },
}));

useHead(() => ({
  script: [
    {
      key: "business-jsonld",
      type: "application/ld+json",
      innerHTML: JSON.stringify(structuredData.value),
    },
  ],
}));
</script>
