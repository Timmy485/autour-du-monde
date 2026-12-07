<template>
  <picture>
    <source type="image/avif" :srcset="srcset('avif')" :sizes="sizes" >
    <source type="image/webp" :srcset="srcset('webp')" :sizes="sizes" >
    <img
      :src="image.fallback"
      :width="width ?? image.width"
      :height="height ?? image.height"
      :alt="alt"
      :loading="priority || eager ? 'eager' : 'lazy'"
      :fetchpriority="priority ? 'high' : undefined"
      decoding="async"
      :class="imgClass"
    >
  </picture>
</template>

<script setup lang="ts">
import { IMAGES, type ImageName } from "~/libs/constant/images";

const props = defineProps<{
  /** Image from scripts/optimize-images.mjs. */
  name: ImageName;
  /** Use "" for decorative images. */
  alt: string;
  /** How wide the image is shown, e.g. "(min-width: 1024px) 520px, 100vw". */
  sizes: string;
  /** Above-the-fold image: load eagerly with high priority (the LCP image). */
  priority?: boolean;
  /** Load eagerly at normal priority (small above-the-fold images such as the logo). */
  eager?: boolean;
  /** Override the intrinsic size used for the width/height attributes. */
  width?: number;
  height?: number;
  imgClass?: string;
}>();

const image = computed(() => IMAGES[props.name]);
const srcset = (ext: "avif" | "webp") =>
  image.value.widths
    .map((w) => `/images/optimized/${props.name}-${w}.${ext} ${w}w`)
    .join(", ");
</script>
