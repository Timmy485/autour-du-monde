import config, { app } from "./app.config";

// Explicit env var first, then Netlify's built-in production URL, then the live domain.
// Never fall back to localhost: this value is baked into canonical/hreflang/sitemap at build time.
const siteUrl =
  process.env.NUXT_PUBLIC_SITE_URL ||
  process.env.URL ||
  "https://autourdumondeconsult.com";

const modules = [
  "@nuxtjs/tailwindcss",
  "@nuxt/eslint",
  "@pinia/nuxt",
  "@vueuse/nuxt",
  "@nuxt/hints",
  "@nuxt/icon",
  "@nuxt/image",
  "lenis/nuxt",
  "@nuxtjs/robots",
  "@nuxtjs/sitemap",
  "shadcn-nuxt",
  "@nuxtjs/i18n",
];

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  modules,
  app: {
    head: {
      link: [
        // Google needs a favicon that is a multiple of 48px; .ico carries 16/32/48
        { rel: "icon", type: "image/x-icon", href: "/favicon.ico", sizes: "48x48" },
        { rel: "icon", type: "image/png", href: "/favicon-96x96.png", sizes: "96x96" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
        { rel: "manifest", href: "/site.webmanifest" },
      ],
      meta: [{ name: "theme-color", content: "#1E88E5" }],
    },
  },
  // image: {
  //   provider: "ipx",
  // },
  css: ["@/assets/css/fonts.css", "@/assets/css/tailwind.css"],
  shadcn: {
    /**
     * Prefix for all the imported component.
     * @default "Ui"
     */
    prefix: "",
    /**
     * Directory that the component lives in.
     * Will respect the Nuxt aliases.
     * @link https://nuxt.com/docs/api/nuxt-config#alias
     * @default "@/components/ui"
     */
    componentDir: "@/components/ui",
  },
  runtimeConfig: {
    public: {
      breakpoints: config.breakpoints,
      app: app,
    },
  },
  eslint: {
    checker: true,
  },
  // Used by sitemap, robots, canonical and hreflang tags.
  // Set NUXT_PUBLIC_SITE_URL to the live domain (e.g. https://example.com) at build time.
  site: {
    url: siteUrl,
    name: "Autour du Monde Consult",
    defaultLocale: "en",
  },
  i18n: {
    baseUrl: siteUrl,
    locales: [
      { code: "en", language: "en", name: "English", file: "en.json" },
      { code: "fr", language: "fr", name: "Français", file: "fr.json" },
    ],
    defaultLocale: "en",
    strategy: "prefix_except_default",
    langDir: "locales",
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: "i18n_redirected",
      redirectOn: "root",
    },
  },
  devtools: { enabled: true },
});
