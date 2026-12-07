<template>
  <div
    class="relative grid grid-cols-1 md:grid-cols-[320px_1fr] lg:grid-cols-[420px_560px] gap-6 items-start"
  >
    <!-- Image -->
    <div
      class="relative h-[20rem] sm:h-[22rem] md:h-[26rem] lg:h-[34rem] rounded-xl overflow-hidden"
    >
      <CommonPicture
        :name="member.image"
        :alt="member.name"
        sizes="(min-width: 1024px) 420px, (min-width: 768px) 320px, calc(100vw - 48px)"
        img-class="absolute inset-0 h-full w-full object-cover object-top"
      />
    </div>

    <!-- Content -->
    <div class="rounded max-w-xl">
      <div>
        <p
          class="text-sm font-semibold tracking-wide text-base-black/60 uppercase"
        >
          {{ member.position }}
        </p>

        <h3 class="mt-2 text-2xl font-semibold text-base-black">
          {{ member.name }}
        </h3>

        <p class="mt-6 text-base leading-relaxed text-base-black/80">
          {{ member.bio }}
        </p>
      </div>

      <!-- Social links -->
      <div class="mt-6 flex gap-3">
        <a
          v-for="(link, i) in member.socials"
          :key="i"
          :href="link.url"
          target="_blank"
          class="text-primary-500 hover:text-primary-400 transition-colors"
          :aria-label="link.label"
        >
          <IconsLinkedin v-if="link.label === 'LinkedIn'" :size="32" />
          <IconsInstagram v-else-if="link.label === 'Instagram'" :size="32" />
          <IconsFacebook v-else-if="link.label === 'Facebook'" :size="32" />
        </a>
      </div>

      <!-- Tablet & Mobile navigation -->
      <button
        class="lg:hidden absolute left-2 md:-left-4 top-1/2 -translate-y-1/2 z-10 size-10 rounded-full bg-white/30 backdrop-blur shadow-md flex items-center justify-center text-base-black/70 hover:text-base-black transition"
        aria-label="Previous team member"
        @click="$emit('prev')"
      >
        ‹
      </button>

      <button
        class="lg:hidden absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-10 size-10 rounded-full bg-white/30 backdrop-blur shadow-md flex items-center justify-center text-base-black/70 hover:text-base-black transition"
        aria-label="Next team member"
        @click="$emit('next')"
      >
        ›
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ImageName } from "~/libs/constant/images";

defineProps<{
  member: {
    name: string;
    position: string;
    image: ImageName;
    bio: string;
    socials: { label: string; url: string }[];
  };
}>();

defineEmits<{
  (e: "next" | "prev"): void;
}>();
</script>
