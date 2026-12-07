<template>
  <button
    type="button"
    class="flex items-center gap-2 px-3 py-2 rounded-full text-sm font-semibold text-base-black hover:text-primary-600 transition-colors"
    aria-label="Switch language"
    @click.stop="toggleLocale"
  >
    <!-- French -->
    <template v-if="locale === 'fr'">
      <img
        src="/svgs/france.svg"
        alt=""
        class="h-4 w-4 rounded-sm"
      >
      <span>FR</span>
    </template>

    <!-- English -->
    <template v-else>
      <img
        src="/svgs/globe.svg"
        alt=""
        class="h-4 w-4 rounded-sm"
      >
      <span>EN</span>
    </template>
  </button>
</template>

<script setup lang="ts">
const { locale, setLocale } = useI18n();

const toggleLocale = async () => {
  await setLocale(locale.value === "fr" ? "en" : "fr");
};
</script>
