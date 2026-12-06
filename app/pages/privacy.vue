<template>
  <LegalDocument :doc="doc" />
</template>

<script setup lang="ts">
import { PRIVACY_POLICY } from "~/libs/legal/content";

// French URL: /fr/politique-de-confidentialite
defineI18nRoute({ paths: { en: "/privacy", fr: "/politique-de-confidentialite" } });

const doc = useLegalPage(PRIVACY_POLICY, "legal.privacy.description");
</script>
