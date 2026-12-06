<template>
  <section id="contact" class="py-20 bg-base-white">
    <div class="mx-auto max-w-7xl px-6">
      <h2
        class="font-heading text-3xl md:text-5xl font-semibold text-base-black"
      >
        {{ $t("contact.title") }}
      </h2>
      <div
        class="mt-8 grid grid-cols-1 lg:grid-cols-12 seection gap-12 items-start"
      >
        <div class="lg:col-span-5">
          <p class="mt-4 text-secondary-600 leading-relaxed max-w-md">
            {{ $t("contact.description") }}
          </p>

          <p class="mt-8 font-medium text-base-black">
            {{ $t("contact.contactVia") }}
          </p>

          <!-- Contact details -->
          <ul class="mt-4 space-y-2">
            <li>
              <a
                :href="`mailto:${CONTACT.email}`"
                class="inline-flex min-h-11 items-center gap-3 text-secondary-700 hover:text-primary-600 break-all"
              >
                <span
                  class="flex size-10 shrink-0 p-2 items-center justify-center rounded-full border"
                >
                  <IconsMail />
                </span>
                <span>{{ CONTACT.email }}</span>
              </a>
            </li>

            <li>
              <a
                :href="`tel:${CONTACT.phone}`"
                class="inline-flex min-h-11 items-center gap-3 text-secondary-700 hover:text-primary-600"
              >
                <span
                  class="flex size-10 shrink-0 p-2 items-center justify-center rounded-full border"
                >
                  <IconsPhone />
                </span>
                <span>{{ CONTACT.phoneDisplay }}</span>
              </a>
            </li>

            <li>
              <a
                :href="CONTACT.whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="$t('contact.whatsappAria')"
                class="inline-flex min-h-11 items-center gap-3 text-secondary-700 hover:text-primary-600"
              >
                <span
                  class="flex size-10 shrink-0 p-2 items-center justify-center rounded-full border text-[#06122A]"
                >
                  <IconsWhatsapp />
                </span>
                <span>{{ $t("contact.whatsapp") }}</span>
              </a>
            </li>

            <li class="flex items-start gap-3 text-secondary-700">
              <span
                class="flex size-10 shrink-0 p-2 items-center justify-center rounded-full border"
              >
                <IconsLocation />
              </span>
              <span class="pt-2">
                {{ CONTACT.address.streetAddress }},<br >
                {{ CONTACT.address.postalCode }}
                {{ CONTACT.address.addressLocality }}
              </span>
            </li>
          </ul>

          <!-- Map -->
          <!-- Google loads only after a click: no Google requests or cookies before the visitor chooses. -->
          <div class="mt-10 overflow-hidden rounded border">
            <iframe
              v-if="showMap"
              ref="mapFrame"
              :title="$t('contact.map.title')"
              :src="mapEmbedUrl"
              class="block w-full h-[308px]"
              referrerpolicy="no-referrer-when-downgrade"
            />
            <div
              v-else
              class="flex h-[308px] w-full flex-col items-center justify-center gap-4 bg-primary-100/40 px-6 text-center"
            >
              <span
                class="flex size-12 items-center justify-center rounded-full border bg-base-white"
              >
                <IconsLocation />
              </span>
              <p class="text-base-black">
                {{ CONTACT.address.streetAddress }},
                {{ CONTACT.address.postalCode }}
                {{ CONTACT.address.addressLocality }}
              </p>
              <CommonButton
                type="button"
                size="medium"
                variant="outline"
                color="primary"
                @click="loadMap"
              >
                {{ $t("contact.map.show") }}
              </CommonButton>
              <a
                :href="mapLinkUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex min-h-11 items-center text-sm text-primary-500 underline underline-offset-4 hover:text-primary-400"
              >
                {{ $t("contact.map.open") }}
              </a>
              <p class="max-w-sm text-xs text-base-black/70">
                {{ $t("contact.map.notice") }}
              </p>
            </div>
          </div>
        </div>

        <div class="lg:col-span-7">
          <div class="rounded border bg-base-white p-8 shadow-sm">
            <!-- Success message -->
            <div
              v-if="submitStatus === 'success'"
              class="mb-6 p-4 rounded bg-green-50 border border-green-200 text-green-700"
            >
              {{ $t("contact.success") }}
            </div>

            <!-- Error message -->
            <div
              v-if="submitStatus === 'error'"
              role="alert"
              class="mb-6 p-4 rounded bg-red-50 border border-red-200 text-red-700"
            >
              {{ $t(errorKey) }}
            </div>

            <form class="grid grid-cols-1 gap-6" @submit.prevent="handleSubmit">
              <!-- Honeypot: hidden from people and screen readers; bots fill it in -->
              <div
                aria-hidden="true"
                class="absolute -left-[10000px] top-auto size-px overflow-hidden"
              >
                <label for="website">Website</label>
                <input
                  id="website"
                  v-model="formData.website"
                  type="text"
                  name="website"
                  tabindex="-1"
                  autocomplete="off"
                >
              </div>

              <!-- Full name -->
              <div>
                <label for="fullName" class="form-label"
                  >{{ $t("contact.form.fullName") }} *</label
                >
                <input
                  id="fullName"
                  v-model="formData.fullName"
                  type="text"
                  maxlength="100"
                  autocomplete="name"
                  :placeholder="$t('contact.form.fullNamePlaceholder')"
                  class="form-input"
                  required
                  :disabled="isSubmitting"
                >
              </div>

              <!-- Email -->
              <div>
                <label for="email" class="form-label"
                  >{{ $t("contact.form.email") }} *</label
                >
                <input
                  id="email"
                  v-model="formData.email"
                  type="email"
                  maxlength="254"
                  autocomplete="email"
                  :placeholder="$t('contact.form.emailPlaceholder')"
                  class="form-input"
                  required
                  :disabled="isSubmitting"
                >
              </div>

              <!-- Phone -->
              <div>
                <label for="phone" class="form-label">{{
                  $t("contact.form.phone")
                }}</label>
                <input
                  id="phone"
                  v-model="formData.phone"
                  type="tel"
                  maxlength="30"
                  autocomplete="tel"
                  :placeholder="$t('contact.form.phonePlaceholder')"
                  class="form-input"
                  :disabled="isSubmitting"
                >
              </div>

              <!-- Service -->
              <div>
                <label for="service" class="form-label"
                  >{{ $t("contact.form.service") }} *</label
                >
                <select
                  id="service"
                  v-model="formData.service"
                  class="form-input"
                  required
                  :disabled="isSubmitting"
                >
                  <option value="">
                    {{ $t("contact.form.servicePlaceholder") }}
                  </option>
                  <option>{{ $t("contact.form.services.legal") }}</option>
                  <option>{{ $t("contact.form.services.travel") }}</option>
                  <option>{{ $t("contact.form.services.admin") }}</option>
                </select>
              </div>

              <!-- Message -->
              <div>
                <label for="message" class="form-label"
                  >{{ $t("contact.form.message") }} *</label
                >
                <textarea
                  id="message"
                  v-model="formData.message"
                  rows="4"
                  maxlength="3000"
                  :placeholder="$t('contact.form.messagePlaceholder')"
                  class="form-input resize-none"
                  required
                  :disabled="isSubmitting"
                />
              </div>

              <!-- Submit -->
              <CommonButton
                type="submit"
                size="large"
                variant="filled"
                color="primary"
                class="w-full mt-2"
                :disabled="isSubmitting"
              >
                {{
                  isSubmitting
                    ? $t("contact.form.submitting")
                    : $t("contact.form.submit")
                }}
              </CommonButton>

              <!-- GDPR art. 13: information at the point of collection -->
              <i18n-t
                keypath="contact.privacyNotice"
                tag="p"
                class="-mt-2 text-sm text-base-black/70"
                scope="global"
              >
                <template #link>
                  <NuxtLink
                    :to="localePath('/privacy')"
                    class="text-primary-500 underline underline-offset-4 hover:text-primary-400"
                    >{{ $t("contact.privacyLink") }}</NuxtLink
                  >
                </template>
              </i18n-t>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { CONTACT } from "~/libs/constant/contact";

const localePath = useLocalePath();

const mapQuery = encodeURIComponent(
  `${CONTACT.address.streetAddress}, ${CONTACT.address.postalCode} ${CONTACT.address.addressLocality}`,
);
const mapEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
const mapLinkUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

const showMap = ref(false);
const mapFrame = ref<HTMLIFrameElement | null>(null);

// The button disappears once clicked, so move keyboard focus to the map.
const loadMap = async () => {
  showMap.value = true;
  await nextTick();
  mapFrame.value?.focus();
};

const formData = reactive({
  fullName: "",
  email: "",
  phone: "",
  service: "",
  message: "",
  website: "", // honeypot
});

const isSubmitting = ref(false);
const submitStatus = ref<"idle" | "success" | "error">("idle");
// i18n key, so the message follows the current language.
const errorKey = ref<"contact.error" | "contact.rateLimited">("contact.error");

const handleSubmit = async () => {
  isSubmitting.value = true;
  submitStatus.value = "idle";

  try {
    await $fetch("/api/contact", {
      method: "POST",
      body: formData,
    });

    submitStatus.value = "success";

    // Reset form
    formData.fullName = "";
    formData.email = "";
    formData.phone = "";
    formData.service = "";
    formData.message = "";
    formData.website = "";

    // Hide success message after 5 seconds
    setTimeout(() => {
      submitStatus.value = "idle";
    }, 5000);
  } catch (error: unknown) {
    submitStatus.value = "error";
    const err = error as { statusCode?: number; response?: { status?: number } };
    const status = err.statusCode ?? err.response?.status;
    errorKey.value = status === 429 ? "contact.rateLimited" : "contact.error";
  } finally {
    isSubmitting.value = false;
  }
};
</script>
