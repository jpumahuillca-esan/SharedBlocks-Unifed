<template>
  <section
    class="program-skill-ups"
    :class="[
      `program-skill-ups--${content.backgroundVariant}`,
      {
        'is-title-default': content.titleTone === 'default',
        'program-skill-ups--no-border': !content.showBottomBorder,
      },
    ]"
    v-bind="edit('backgroundVariant')"
  >
    <div class="program-skill-ups__container">
      <header
        v-if="content.eyebrow || content.title || content.description"
        class="program-skill-ups__header"
      >
        <AtomEyebrow
          v-if="content.eyebrow"
          as="p"
          variant="brand"
          class="program-skill-ups__eyebrow"
          v-bind="edit('eyebrow')"
        >
          {{ content.eyebrow }}
        </AtomEyebrow>

        <AtomHeading
          v-if="content.title"
          :level="2"
          size="h2"
          weight="semibold"
          class="program-skill-ups__title"
          v-bind="edit('title')"
        >
          {{ content.title }}
        </AtomHeading>

        <span
          v-if="content.title && content.showTitleRule"
          class="program-skill-ups__rule"
          aria-hidden="true"
        ></span>

        <AtomText
          v-if="content.description"
          size="body-lg"
          weight="regular"
          class="program-skill-ups__description"
          v-bind="edit('description')"
        >
          {{ content.description }}
        </AtomText>
      </header>

      <div v-if="content.items.length" class="program-skill-ups__list">
        <article
          v-for="(item, index) in content.items"
          :key="item.id"
          class="program-skill-ups__row"
          v-bind="edit(`items.${index}`)"
        >
          <div class="program-skill-ups__row-heading">
            <h3
              v-if="item.title"
              class="program-skill-ups__row-title"
              v-bind="edit('.title')"
            >
              {{ item.title }}
            </h3>
          </div>

          <div class="program-skill-ups__row-content">
            <p
              v-if="item.subtitle"
              class="program-skill-ups__row-subtitle"
              v-bind="edit('.subtitle')"
            >
              {{ item.subtitle }}
            </p>

            <div
              v-if="safeHtml(item.body)"
              class="program-skill-ups__row-body"
              v-html="safeHtml(item.body)"
              v-bind="edit('.body')"
            ></div>

            <div
              v-if="item.showImage"
              class="program-skill-ups__row-media"
              v-bind="edit('.image')"
            >
              <img
                v-if="item.image"
                :src="item.image"
                :alt="item.imageAlt || item.title || 'Logo de beneficio'"
                class="program-skill-ups__row-img"
                loading="lazy"
                decoding="async"
              />
              <div
                v-else
                class="program-skill-ups__row-placeholder"
                aria-label="Espacio reservado para imagen o logo"
              >
                <AtomIcon name="image" :size="24" aria-hidden="true" />
                <span>Lienzo para logo / imagen</span>
              </div>
            </div>

            <div
              v-if="safeHtml(item.note)"
              class="program-skill-ups__row-note"
              v-html="safeHtml(item.note)"
              v-bind="edit('.note')"
            ></div>

            <AtomButton
              v-if="item.linkLabel.trim()"
              variant="link"
              size="sm"
              :href="item.linkUrl || undefined"
              :target="normalizeLinkTarget(item.linkTarget)"
              class="program-skill-ups__row-link"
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
        class="program-skill-ups__actions"
        :class="`program-skill-ups__actions--align-${content.ctaAlign}`"
      >
        <AtomButton
          v-bind="edit('ctaLabel')"
          :variant="content.ctaVariant"
          :href="content.ctaUrl || undefined"
          :target="normalizeLinkTarget(content.ctaTarget)"
          class="program-skill-ups__cta"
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
import AtomButton from '../../../atoms/AtomButton.vue';
import AtomEyebrow from '../../../atoms/AtomEyebrow.vue';
import AtomHeading from '../../../atoms/AtomHeading.vue';
import AtomIcon from '../../../atoms/AtomIcon.vue';
import AtomText from '../../../atoms/AtomText.vue';
import { useEditTarget } from '../../../../core/editFocus';
import { normalizeLinkTarget } from '../../../../helpers/linkTarget';
import { sanitizeRichHtml } from '../../../../helpers/sanitizeRichHtml';
import {
  normalizeProgramSkillUpsData,
  type ProgramSkillUpsData,
} from './shared/types';

const props = defineProps<{ data?: Partial<ProgramSkillUpsData> }>();

const edit = useEditTarget();
const content = computed(() => normalizeProgramSkillUpsData(props.data));
const ctaText = computed(() => content.value.ctaLabel.trim());
const safeHtml = (value: string) => sanitizeRichHtml(value);
</script>
