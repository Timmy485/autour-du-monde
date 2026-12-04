<template>
  <div>
    <nuxt-layout>
      <nuxt-page />
    </nuxt-layout>
  </div>
</template>

<script setup lang="ts">
// <html lang>, canonical, hreflang alternates and og:locale for every page
const i18nHead = useLocaleHead({ dir: true, lang: true, seo: true });

useHead(() => ({
  htmlAttrs: i18nHead.value.htmlAttrs,
  link: i18nHead.value.link,
  meta: i18nHead.value.meta,
}));
</script>
