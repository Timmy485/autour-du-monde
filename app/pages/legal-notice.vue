<template>
  <LegalDocument :doc="doc" />
</template>

<script setup lang="ts">
import { LEGAL_NOTICE } from "~/libs/legal/content";

const doc = useLegalPage(LEGAL_NOTICE, "legal.notice.description");
</script>
