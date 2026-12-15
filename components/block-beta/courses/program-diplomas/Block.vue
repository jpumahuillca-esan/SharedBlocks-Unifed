<template>
  <section
    :class="['program-diplomas-section', `program-diplomas-section--${content.backgroundVariant}`]"
    v-bind="edit('backgroundVariant')"
  >
    <div class="program-diplomas__container">
      <header
        v-if="content.eyebrow || content.title || content.subtitle"
        class="program-diplomas__header"
      >
        <AtomEyebrow
          v-if="content.eyebrow"
          v-bind="edit('eyebrow')"
          as="p"
          :variant="isDark ? 'inverse' : 'brand'"
          class="program-diplomas__eyebrow"
        >
          {{ content.eyebrow }}
        </AtomEyebrow>

        <AtomHeading
          v-if="content.title"
          v-bind="edit('title')"
          :level="2"
          size="h2"
          weight="semibold"
          class="program-diplomas__title"
        >
          {{ content.title }}
        </AtomHeading>

        <span
          v-if="content.title && content.showTitleRule"
          class="program-diplomas__rule"
          aria-hidden="true"
        ></span>

        <AtomText
          v-if="content.subtitle"
          v-bind="edit('subtitle')"
          size="body"
          weight="regular"
          class="program-diplomas__subtitle"
        >
          {{ content.subtitle }}
        </AtomText>
      </header>

      <div
        v-if="content.items.length"
        class="program-diplomas__grid"
        :style="{ '--pd-cols': String(columnCount) }"
      >
        <article
          v-for="(item, index) in content.items"
          :key="item.id"
          v-bind="edit(`items.${index}`)"
          class="program-diplomas__item"
        >
          <AtomHeading
            v-if="item.title"
            v-bind="edit('.title')"
            :level="3"
            size="h5"
            weight="bold"
            class="program-diplomas__item-title"
          >
            {{ item.title }}
          </AtomHeading>

          <AtomText
            v-if="item.description"
            v-bind="edit('.description')"
            size="body"
            weight="regular"
            class="program-diplomas__item-desc"
          >
            {{ item.description }}
          </AtomText>
        </article>
      </div>

      <div
        v-if="safeFootnote"
        v-bind="edit('footnote')"
        class="program-diplomas__footnote"
        v-html="safeFootnote"
      ></div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import AtomEyebrow from '../../../atoms/AtomEyebrow.vue';
import AtomHeading from '../../../atoms/AtomHeading.vue';
import AtomText from '../../../atoms/AtomText.vue';
import { useEditTarget } from '../../../../core/editFocus';
import { sanitizeRichHtml } from '../../../../helpers/sanitizeRichHtml';
import {
  normalizeProgramDiplomasData,
  type ProgramDiplomasData,
} from './shared/types';

const props = defineProps<{ data?: Partial<ProgramDiplomasData> }>();

const edit = useEditTarget();
const content = computed(() => normalizeProgramDiplomasData(props.data));
const isDark = computed(() => content.value.backgroundVariant === 'dark');
const columnCount = computed(() => Math.min(Math.max(content.value.items.length, 1), 4));
const safeFootnote = computed(() => sanitizeRichHtml(content.value.footnote));
</script>
