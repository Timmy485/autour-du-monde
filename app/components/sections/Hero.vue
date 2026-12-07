<template>
  <section
    class="relative w-full bg-primary-900 text-base-white overflow-hidden"
  >
    <div
      class="mx-auto max-w-7xl px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
    >
      <div class="flex flex-col gap-6">
        <h1
          class="font-heading text-4xl md:text-5xl leading-tight"
        >
          {{ $t("hero.title") }}
        </h1>

        <p class="max-w-lg text-base-white/80">
          {{ $t("hero.subtitle") }}
        </p>

        <div class="flex flex-col items-start gap-3 pt-2">
          <div
            class="flex flex-col items-start gap-4 min-[412px]:flex-row min-[412px]:items-center"
          >
            <CommonButton
              size="medium"
              variant="filled"
              color="secondary"
              @click="$router.push('#services')"
            >
              {{ $t("hero.cta") }}
            </CommonButton>

            <CommonButton
              size="medium"
              variant="outline"
              color="ghost"
              @click="$router.push('#process')"
            >
              {{ $t("hero.cta2") }}
            </CommonButton>
          </div>

          <a
            :href="CONTACT.whatsappUrl"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="$t('hero.whatsappAria')"
            class="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-base-white/90 underline-offset-4 hover:text-base-white hover:underline"
          >
            <IconsWhatsapp :size="22" />
            {{ $t("hero.whatsapp") }}
          </a>
        </div>
      </div>

      <div
        class="relative flex justify-center lg:justify-end md:hidden lg:flex"
      >
        <CommonPicture
          name="consultation"
          :alt="$t('hero.imageAlt')"
          sizes="(min-width: 1024px) 520px, calc(100vw - 48px)"
          priority
          class="block w-full max-w-[520px]"
          img-class="rounded-lg shadow-2xl w-full max-w-[520px] h-[480px] object-cover"
        />
      </div>
    </div>

    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary-800/10 to-transparent"
    />
  </section>
</template>

<script setup lang="ts">
import { CONTACT } from "~/libs/constant/contact";

// No entrance animation here: fading the hero in from opacity 0 after
// hydration delayed the largest contentful paint by over a second.
</script>
