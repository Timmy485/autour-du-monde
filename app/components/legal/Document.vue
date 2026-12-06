<template>
  <article class="bg-base-white py-16 md:py-20">
    <div class="mx-auto max-w-3xl px-6">
      <h1
        class="font-heading text-3xl md:text-5xl font-semibold text-base-black"
      >
        {{ doc.title }}
      </h1>
      <p class="mt-3 text-sm text-base-black/70">
        {{ $t("legal.lastUpdated", { date: lastUpdated }) }}
      </p>

      <p
        v-if="hasGaps"
        role="note"
        class="mt-6 rounded border border-primary-200 bg-primary-100/40 p-4 text-sm text-base-black"
      >
        {{ $t("legal.draft") }}
      </p>

      <p v-if="doc.intro" class="mt-8 leading-relaxed text-base-black/80">
        <LegalRichText :text="doc.intro" />
      </p>

      <section
        v-for="section in sections"
        :key="section.title"
        class="mt-10"
      >
        <h2 class="font-heading text-xl md:text-2xl font-semibold text-base-black">
          {{ section.title }}
        </h2>
        <template v-for="(block, i) in section.blocks" :key="i">
          <ul
            v-if="isList(block)"
            class="mt-3 list-disc space-y-1 pl-6 leading-relaxed text-base-black/80"
          >
            <li v-for="(line, j) in block.list" :key="j">
              <LegalRichText :text="line" />
            </li>
          </ul>
          <p v-else class="mt-3 leading-relaxed text-base-black/80">
            <LegalRichText :text="block" />
          </p>
        </template>
      </section>
    </div>
  </article>
</template>

<script setup lang="ts">
import { LEGAL, legalHasGaps } from "~/libs/constant/legal";
import type { LegalBlock, LegalDoc, LegalLine } from "~/libs/legal/content";

const props = defineProps<{ doc: LegalDoc }>();

const { locale } = useI18n();
const hasGaps = legalHasGaps();

const lastUpdated = computed(() =>
  new Date(`${LEGAL.lastUpdated}T12:00:00Z`).toLocaleDateString(
    locale.value === "fr" ? "fr-FR" : "en-GB",
    { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Paris" },
  ),
);

// Lines and sections marked `when: key` are left out when LEGAL[key] is false;
// lines marked `unless: key` are shown only then.
const applies = (when?: keyof typeof LEGAL) => !when || LEGAL[when] !== false;
const lineText = (line: LegalLine) => (typeof line === "string" ? line : line.text);
const lineApplies = (line: LegalLine) =>
  typeof line === "string" ||
  ("when" in line ? applies(line.when) : LEGAL[line.unless] === false);

const isListBlock = (b: LegalBlock): b is { list: LegalLine[] } =>
  typeof b === "object" && "list" in b;

type Rendered = string | { list: string[] };
const isList = (block: Rendered): block is { list: string[] } =>
  typeof block !== "string";

const sections = computed(() =>
  props.doc.sections
    .filter((s) => applies(s.when))
    .map((s) => ({
      title: s.title,
      blocks: s.blocks
        .filter((b: LegalBlock) => isListBlock(b) || lineApplies(b))
        .map((b): Rendered =>
          isListBlock(b)
            ? { list: b.list.filter(lineApplies).map(lineText) }
            : lineText(b),
        ),
    })),
);
</script>
