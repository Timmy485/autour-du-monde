<template>
  <LegalDocument :doc="doc" />
</template>

<script setup lang="ts">
import { PRIVACY_POLICY } from "~/libs/legal/content";

const doc = useLegalPage(PRIVACY_POLICY, "legal.privacy.description");
</script>
