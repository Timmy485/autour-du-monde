<template>
  <button
    class="relative h-full w-full rounded-xl overflow-hidden focus:outline-none transition opacity-80 hover:opacity-100"
  >
    <CommonPicture
      :name="image"
      :alt="name"
      sizes="300px"
      img-class="absolute inset-0 h-full w-full object-cover object-top"
    />
    <div
      class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"
    />
  </button>
</template>

<script setup lang="ts">
import type { ImageName } from "~/libs/constant/images";

defineProps<{
  image: ImageName;
  name: string;
}>();
</script>
