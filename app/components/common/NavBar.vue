<template>
  <header class="relative w-full bg-base-white border-b border-primary-100">
    <div class="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
      <NuxtLink :to="localePath('/')" aria-label="Autour du Monde Consult: home">
        <CommonLogo />
      </NuxtLink>

      <!-- Desktop nav -->
      <div class="hidden lg:flex items-center gap-5">
        <nav aria-label="Menu links" class="flex items-center gap-8">
          <CommonNavLink :to="homeSection('#services')">{{ $t("nav.services") }}</CommonNavLink>
          <CommonNavLink :to="homeSection('#about')">{{ $t("nav.about") }}</CommonNavLink>
          <CommonNavLink :to="homeSection('#contact')">{{ $t("nav.contact") }}</CommonNavLink>
        </nav>

        <CommonLanguageSwitcher />

        <CommonButton
          size="medium"
          variant="filled"
          color="secondary"
          @click="$router.push(homeSection('#contact'))"
        >
          {{ $t("nav.cta") }}
        </CommonButton>
      </div>

      <!-- Mobile / tablet trigger -->
      <button
        class="lg:hidden text-base-black p-2"
        aria-label="Toggle menu"
        @click="isMenuOpen = !isMenuOpen"
      >
        <Icon :name="isMenuOpen ? 'lucide:x' : 'lucide:menu'" size="24" />
      </button>
    </div>

    <!-- Overlay dropdown -->
    <ClientOnly>
      <div
        class="absolute left-0 top-full w-full bg-base-white border-b border-primary-100 z-50 overflow-hidden transition-[max-height] duration-300 ease-out lg:hidden"
        :class="isMenuOpen ? 'max-h-[500px]' : 'max-h-0'"
      >
        <div class="mx-auto max-w-7xl px-6 py-6 flex flex-col gap-6">
          <nav
            aria-label="Tablet and mobile menu links"
            class="flex flex-col divide-y divide-[#E7E7E7]"
          >
            <CommonNavLink
              :to="homeSection('#services')"
              class="py-4 !text-lg"
              @click="isMenuOpen = false"
            >
              {{ $t("nav.services") }}
            </CommonNavLink>
            <CommonNavLink
              :to="homeSection('#about')"
              class="py-4 !text-lg"
              @click="isMenuOpen = false"
            >
              {{ $t("nav.about") }}
            </CommonNavLink>
            <CommonNavLink
              :to="homeSection('#contact')"
              class="py-4 !text-lg"
              @click="isMenuOpen = false"
            >
              {{ $t("nav.contact") }}
            </CommonNavLink>
          </nav>

          <div class="flex items-center justify-between">
            <CommonLanguageSwitcher />

            <CommonButton
              size="medium"
              variant="filled"
              color="secondary"
              @click="handleMobileBooking"
            >
              {{ $t("nav.cta") }}
            </CommonButton>
          </div>
        </div>
      </div>
    </ClientOnly>
  </header>
</template>

<script setup lang="ts">
const isMenuOpen = ref(false);
const router = useRouter();
const localePath = useLocalePath();
const homeSection = useHomeSection();

const handleMobileBooking = () => {
  isMenuOpen.value = false;
  router.push(homeSection("#contact"));
};
</script>
