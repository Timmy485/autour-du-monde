<template>
  <template v-for="(part, i) in parts" :key="i">
    <template v-if="part.type === 'text'">{{ part.value }}</template>
    <mark
      v-else-if="part.type === 'gap'"
      class="rounded bg-primary-100 px-1 font-semibold text-primary-700"
      >[{{ toComplete }} {{ part.value }}]</mark
    >
    <NuxtLink
      v-else-if="part.type === 'internal'"
      :to="localePath(part.href)"
      class="text-primary-500 underline underline-offset-4 hover:text-primary-400"
      >{{ part.value }}</NuxtLink
    >
    <a
      v-else-if="part.type === 'link'"
      :href="part.href"
      v-bind="part.href.startsWith('http') ? externalAttrs : {}"
      class="break-words text-primary-500 underline underline-offset-4 hover:text-primary-400"
      >{{ part.value }}</a
    >
  </template>
</template>

<script setup lang="ts">
import { CONTACT } from "~/libs/constant/contact";
import { HOST, LEGAL, type LegalKey } from "~/libs/constant/legal";
import { GAP_LABELS, type LegalLocale } from "~/libs/legal/content";

const props = defineProps<{ text: string }>();

const { locale } = useI18n();
const localePath = useLocalePath();

type Part =
  | { type: "text" | "gap"; value: string }
  | { type: "internal" | "link"; value: string; href: string };

const externalAttrs = { target: "_blank", rel: "noopener noreferrer" };

const lang = computed(() => (locale.value === "fr" ? "fr" : "en") as LegalLocale);
const toComplete = computed(() =>
  // French puts a (non-breaking) space before the colon.
  lang.value === "fr" ? "À compléter :" : "To complete:",
);

const address = `${CONTACT.address.streetAddress}, ${CONTACT.address.postalCode} ${CONTACT.address.addressLocality}, France`;

// Values that render as links rather than plain text.
const LINKED: Record<string, () => Part> = {
  email: () => ({ type: "link", value: CONTACT.email, href: `mailto:${CONTACT.email}` }),
  phone: () => ({ type: "link", value: CONTACT.phoneDisplay, href: `tel:${CONTACT.phone}` }),
  hostPhone: () => ({
    type: "link",
    value: HOST.phone,
    href: `tel:${HOST.phone.replace(/[^0-9+]/g, "")}`,
  }),
};

const PLAIN: Record<string, string> = {
  address,
  hostName: HOST.name,
  hostAddress: HOST.address,
  hostWebsite: HOST.website,
};

const resolve = (key: string): Part => {
  if (LINKED[key]) return LINKED[key]();
  if (key in PLAIN) return { type: "text", value: PLAIN[key]! };
  if (key in LEGAL) {
    const value = LEGAL[key as keyof typeof LEGAL];
    if (typeof value === "string") return { type: "text", value };
    return { type: "gap", value: GAP_LABELS[lang.value][key as LegalKey] };
  }
  // Unknown token: show it as-is so the typo is visible.
  return { type: "text", value: `{${key}}` };
};

// {key} or [text](href)
const TOKEN_RE = /\{(\w+)\}|\[([^\]]+)\]\(([^)]+)\)/g;

const parts = computed<Part[]>(() => {
  const out: Part[] = [];
  let last = 0;
  for (const m of props.text.matchAll(TOKEN_RE)) {
    if (m.index > last) out.push({ type: "text", value: props.text.slice(last, m.index) });
    if (m[1]) {
      out.push(resolve(m[1]));
    } else {
      // Link hrefs may themselves be a {key} token (e.g. {hostWebsite}).
      const rawHref = m[3]!;
      const href = rawHref.replace(/^\{(\w+)\}$/, (_, k: string) => PLAIN[k] ?? rawHref);
      out.push({ type: href.startsWith("/") ? "internal" : "link", value: m[2]!, href });
    }
    last = m.index + m[0].length;
  }
  if (last < props.text.length) out.push({ type: "text", value: props.text.slice(last) });
  return out;
});
</script>
