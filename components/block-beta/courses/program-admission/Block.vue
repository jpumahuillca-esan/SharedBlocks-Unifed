<template>
  <section
    class="program-admission"
    :class="{
      'is-dark-surface': isOnDark,
      'program-admission--no-border': !content.showBottomBorder,
    }"
    :style="{ '--pa-bg': `var(${content.backgroundToken})` }"
    v-bind="edit('backgroundToken')"
  >
    <div class="program-admission__container">
      <header
        v-if="content.eyebrow || content.title || safeDescription"
        class="program-admission__header"
      >
        <AtomEyebrow
          v-if="content.eyebrow"
          as="p"
          :variant="isOnDark ? 'inverse' : 'brand'"
          class="program-admission__eyebrow"
          v-bind="edit('eyebrow')"
        >
          {{ content.eyebrow }}
        </AtomEyebrow>

        <AtomHeading
          v-if="content.title"
          :level="2"
          size="h2"
          weight="semibold"
          class="program-admission__title"
          v-bind="edit('title')"
        >
          {{ content.title }}
        </AtomHeading>

        <span
          v-if="content.title && content.showTitleRule"
          class="program-admission__rule"
          aria-hidden="true"
        ></span>

        <div
          v-if="safeDescription"
          class="program-admission__description"
          v-html="safeDescription"
          v-bind="edit('description')"
        ></div>
      </header>

      <div v-if="content.items.length" class="program-admission__list">
        <article
          v-for="(item, index) in content.items"
          :key="item.id"
          class="program-admission__row"
          v-bind="edit(`items.${index}`)"
        >
          <div class="program-admission__row-head">
            <h3
              v-if="item.title"
              class="program-admission__row-title"
              v-bind="edit('.title')"
            >
              {{ item.title }}
            </h3>

            <AtomBadge
              v-if="item.badge.trim()"
              :variant="isOnDark ? 'brand-solid' : 'outline'"
              class="program-admission__row-badge"
              v-bind="edit('.badge')"
            >
              {{ item.badge.trim() }}
            </AtomBadge>
          </div>

          <div class="program-admission__row-content">
            <div
              v-if="safeHtml(item.body)"
              class="program-admission__row-body"
              v-html="safeHtml(item.body)"
              v-bind="edit('.body')"
            ></div>

            <div
              v-if="safeHtml(item.note)"
              class="program-admission__row-note"
              v-html="safeHtml(item.note)"
              v-bind="edit('.note')"
            ></div>

            <AtomButton
              v-if="item.linkLabel.trim()"
              variant="link"
              size="sm"
              :negative="isOnDark"
              :href="item.linkUrl || undefined"
              :target="normalizeLinkTarget(item.linkTarget)"
              class="program-admission__row-link"
              v-bind="edit('.linkLabel')"
            >
              <span>{{ item.linkLabel.trim() }}</span>
              <AtomIcon name="arrow-right" :size="16" aria-hidden="true" />
            </AtomButton>
          </div>
        </article>
      </div>

      <div
        v-if="ctaText"
        class="program-admission__actions"
        :class="`program-admission__actions--align-${content.ctaAlign}`"
      >
        <AtomButton
          v-bind="edit('ctaLabel')"
          :variant="content.ctaVariant"
          :negative="isOnDark"
          :href="content.ctaUrl || undefined"
          :target="normalizeLinkTarget(content.ctaTarget)"
          class="program-admission__cta"
        >
          <span>{{ ctaText }}</span>
          <AtomIcon v-if="content.ctaIcon" :name="content.ctaIcon" :size="16" aria-hidden="true" />
        </AtomButton>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import AtomBadge from '../../../atoms/AtomBadge.vue';
import AtomButton from '../../../atoms/AtomButton.vue';
import AtomEyebrow from '../../../atoms/AtomEyebrow.vue';
import AtomHeading from '../../../atoms/AtomHeading.vue';
import AtomIcon from '../../../atoms/AtomIcon.vue';
import { DARK_TEXT_BACKGROUND_TOKENS } from '../../../editor-beta/EditorBrandColor/brandColors';
import { useEditTarget } from '../../../../core/editFocus';
import { normalizeLinkTarget } from '../../../../helpers/linkTarget';
import { sanitizeRichHtml } from '../../../../helpers/sanitizeRichHtml';
import {
  normalizeProgramAdmissionData,
  type ProgramAdmissionData,
} from './shared/types';

const props = defineProps<{ data?: Partial<ProgramAdmissionData> }>();

const edit = useEditTarget();
const content = computed(() => normalizeProgramAdmissionData(props.data));
const isOnDark = computed(() => !DARK_TEXT_BACKGROUND_TOKENS.has(content.value.backgroundToken));
const safeHtml = (value: string) => sanitizeRichHtml(value);
const safeDescription = computed(() => safeHtml(content.value.description));
const ctaText = computed(() => content.value.ctaLabel.trim());
</script>
