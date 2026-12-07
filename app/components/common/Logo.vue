<template>
  <!-- Navbar logo: above the fold, so not lazy-loaded -->
  <CommonPicture
    name="white-logo"
    :alt="$t('nav.logoAlt')"
    sizes="96px"
    :width="96"
    :height="96"
    eager
    img-class="size-24"
  />
</template>
