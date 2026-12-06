<template>
  <LegalDocument :doc="doc" />
</template>

<script setup lang="ts">
import { LEGAL_NOTICE } from "~/libs/legal/content";

// French URL: /fr/mentions-legales
defineI18nRoute({ paths: { en: "/legal-notice", fr: "/mentions-legales" } });

const doc = useLegalPage(LEGAL_NOTICE, "legal.notice.description");
</script>
