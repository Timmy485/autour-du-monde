<template>
  <footer class="bg-primary-500 text-base-white">
    <div class="mx-auto max-w-7xl px-6 py-16">
      <!-- Top row -->
      <div
        class="grid grid-cols-1 md:grid-cols-2 justify-between items-center gap-8 mb-8"
      >
        <img
          src="assets/images/dark_logo.png"
          alt="Autour du Monde Logo"
          loading="lazy"
          class="size-24"
        >
        <!-- <NuxtImg
          src="/images/dark_logo.png"
          alt="Autour du Monde Logo"
          class="size-24"
          priority
        /> -->

        <!-- CTA -->
        <div class="flex md:justify-end">
          <CommonButton
            size="medium"
            variant="filled"
            color="secondary"
            @click="$router.push(homeSection('#contact'))"
          >
            {{ $t("footer.cta") }}
          </CommonButton>
        </div>
      </div>

      <!-- Navigation -->
      <!-- <nav class="flex justify-center gap-8 text-sm font-medium mb-16">
        <CommonNavLink to="/" theme="footer">Home</CommonNavLink>
        <CommonNavLink to="/services" theme="footer">Services</CommonNavLink>
        <CommonNavLink to="/about" theme="footer">About</CommonNavLink>
        <CommonNavLink to="/faq" theme="footer">FAQ</CommonNavLink>
      </nav> -->

      <!-- Contact details: keep in sync with the JSON-LD (both read CONTACT) -->
      <address class="not-italic text-sm">
        <p class="font-semibold mb-2">{{ $t("footer.contactTitle") }}</p>
        <ul
          class="flex flex-col gap-1 md:flex-row md:flex-wrap md:items-center md:gap-x-8"
        >
          <li class="flex min-h-11 items-center opacity-90">
            {{ CONTACT.address.streetAddress }},
            {{ CONTACT.address.postalCode }}
            {{ CONTACT.address.addressLocality }}, France
          </li>
          <li>
            <a
              :href="`tel:${CONTACT.phone}`"
              class="inline-flex min-h-11 items-center hover:underline underline-offset-4"
              >{{ CONTACT.phoneDisplay }}</a
            >
          </li>
          <li>
            <a
              :href="`mailto:${CONTACT.email}`"
              class="inline-flex min-h-11 items-center break-all hover:underline underline-offset-4"
              >{{ CONTACT.email }}</a
            >
          </li>
          <li>
            <a
              :href="CONTACT.whatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="$t('footer.whatsappAria')"
              class="inline-flex min-h-11 items-center gap-2 hover:underline underline-offset-4"
            >
              <IconsWhatsapp :size="20" />
              WhatsApp
            </a>
          </li>
        </ul>
      </address>

      <!-- Divider -->
      <div class="my-10 h-px bg-base-white/30" />

      <!-- Bottom row -->
      <div
        class="flex flex-col md:flex-row items-center justify-between gap-6 text-sm"
      >
        <!-- Copyright -->
        <span class="opacity-80">
          {{ $t("footer.copyright") }}
          {{ new Date().getFullYear() }} autourdumondeconsult
        </span>

        <!-- Legal pages -->
        <nav :aria-label="$t('footer.legalNav')">
          <ul class="flex flex-wrap justify-center gap-x-6">
            <li>
              <NuxtLink
                :to="localePath('/legal-notice')"
                class="inline-flex min-h-11 items-center opacity-90 hover:underline underline-offset-4"
                >{{ $t("footer.legalNotice") }}</NuxtLink
              >
            </li>
            <li>
              <NuxtLink
                :to="localePath('/privacy')"
                class="inline-flex min-h-11 items-center opacity-90 hover:underline underline-offset-4"
                >{{ $t("footer.privacy") }}</NuxtLink
              >
            </li>
          </ul>
        </nav>

        <!-- Socials -->
        <div class="flex gap-2">
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.instagram.com/autourdumonde_consult?igsh=MW45cjY5eWRkaThmYQ=="
            aria-label="Instagram"
            class="flex size-11 items-center justify-center hover:opacity-80"
          >
            <IconsInstagram />
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { CONTACT } from "~/libs/constant/contact";

const localePath = useLocalePath();
const homeSection = useHomeSection();
</script>
