<template>
  <!--
    No keyed <transition> here: keying on the route (fullPath includes the #hash)
    remounted the page on every anchor click, and mode="out-in" unmounted the old
    page (dropping its useHead/useSeoMeta tags) a frame before mounting the new one.
    In throttled/background tabs that frame can stall, leaving the page without its
    meta description and JSON-LD. NuxtPage already remounts pages on real route changes.
  -->
  <div class="flex flex-col flex-1">
    <slot />
  </div>

  <!-- CUSTOM PAGE TRANSITION -->
  <client-only>
    <teleport to="body">
      <div
        id="page-transition"
        ref="$transition"
        class="fixed inset-0 z-[999] pointer-events-none opacity-0 bg-primary-200"
      />
    </teleport>
  </client-only>
</template>

<script setup lang="ts">
import { gsap } from "gsap";
import { GSAPDuration, GSAPEase } from "~/libs/constant/gsap";
import useAppStore from "~/store/useAppStore";

const route = useRoute();
const { hook } = useNuxtApp();
// Path of the page currently shown; hash-only changes (#services) keep the same path.
let currentPath = route.path;
const lenis = useLenis();
const $store = shallowRef<ReturnType<typeof useAppStore> | null>(null);

tryOnMounted(() => {
  $store.value = useAppStore();
});

// Scroll to the top only when a different page is shown (e.g. / -> /fr),
// not when an in-page anchor link changes the hash.
const scrollToTopOnPageChange = async () => {
  if (route.path === currentPath) return;
  currentPath = route.path;
  if (route.hash) return; // let the router scroll to the anchor instead

  await nextTick();
  if (lenis.value) {
    lenis.value.scrollTo(0, { immediate: true, force: true });
  }
};

const $transition = ref<HTMLElement | null>(null);

hook("page:start", () => {
  $store.value?.disable();
});

hook("page:finish", () => {
  setTimeout(async () => {
    await nextTick();
    await scrollToTopOnPageChange();
    $store.value?.enable();

    gsap.to($transition.value, {
      opacity: 0,
      duration: GSAPDuration.FAST,
      ease: GSAPEase.SLOW_IN_OUT,
    });
  }, 0);
});
</script>
