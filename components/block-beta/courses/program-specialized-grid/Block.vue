<template>
  <section class="program-specialized-grid">
    <div class="program-specialized-grid__container">
      <header
        v-if="content.eyebrow || content.title || content.subtitle"
        class="program-specialized-grid__header"
      >
        <AtomEyebrow
          v-if="content.eyebrow"
          as="p"
          variant="dark"
          class="program-specialized-grid__eyebrow"
          v-bind="edit('eyebrow')"
        >
          {{ content.eyebrow }}
        </AtomEyebrow>

        <AtomHeading
          v-if="content.title"
          :level="2"
          size="h2"
          weight="semibold"
          class="program-specialized-grid__title"
          v-bind="edit('title')"
        >
          {{ content.title }}
        </AtomHeading>

        <span
          v-if="content.title"
          class="program-specialized-grid__rule"
          aria-hidden="true"
        ></span>

        <AtomText
          v-if="content.subtitle"
          size="body-lg"
          weight="regular"
          class="program-specialized-grid__subtitle"
          v-bind="edit('subtitle')"
        >
          {{ content.subtitle }}
        </AtomText>
      </header>

      <div v-if="content.cards.length" class="program-specialized-grid__list">
        <AtomLink
          v-for="(card, index) in content.cards"
          :key="card.id"
          :href="card.url || undefined"
          :target="card.target || undefined"
          as="article"
          class="program-specialized-grid__card"
          :class="{ 'is-clickable': Boolean(card.url) }"
          v-bind="edit(`cards.${index}`)"
        >
          <div class="program-specialized-grid__media" v-bind="edit('.image')">
            <img
              v-if="card.image"
              :src="card.image"
              :alt="card.imageAlt || card.title"
              class="program-specialized-grid__img image-focus-responsive"
              :style="imageFocusProfilesStyle(card.imageFocusProfiles)"
              loading="lazy"
              decoding="async"
            />
            <div v-else class="program-specialized-grid__placeholder">
              <AtomIcon name="image" :size="28" aria-hidden="true" />
              <span>Lienzo para imagen</span>
            </div>
          </div>

          <div class="program-specialized-grid__card-body">
            <h3
              v-if="card.title"
              class="program-specialized-grid__card-title"
              v-bind="edit('.title')"
            >
              {{ card.title }}
            </h3>

            <span
              v-if="card.startDateValue || card.durationValue"
              class="program-specialized-grid__divider"
              aria-hidden="true"
            ></span>

            <div class="program-specialized-grid__footer">
              <div class="program-specialized-grid__meta">
                <div
                  v-if="card.startDateValue"
                  class="program-specialized-grid__meta-row"
                  v-bind="edit('.startDateValue')"
                >
                  <AtomIcon name="calendar" :size="20" class="program-specialized-grid__meta-icon" aria-hidden="true" />
                  <span class="program-specialized-grid__meta-label">{{ card.startDateLabel || 'Inicio:' }}</span>
                  <span class="program-specialized-grid__meta-value">{{ card.startDateValue }}</span>
                </div>

                <div
                  v-if="card.durationValue"
                  class="program-specialized-grid__meta-row"
                  v-bind="edit('.durationValue')"
                >
                  <AtomIcon name="clock" :size="20" class="program-specialized-grid__meta-icon" aria-hidden="true" />
                  <span class="program-specialized-grid__meta-label">{{ card.durationLabel || 'Duración:' }}</span>
                  <span class="program-specialized-grid__meta-value">{{ card.durationValue }}</span>
                </div>
              </div>

              <span class="program-specialized-grid__arrow" aria-hidden="true">
                <AtomIcon name="chevron-right" :size="20" />
              </span>
            </div>
          </div>
        </AtomLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import AtomEyebrow from '../../../atoms/AtomEyebrow.vue';
import AtomHeading from '../../../atoms/AtomHeading.vue';
import AtomIcon from '../../../atoms/AtomIcon.vue';
import AtomLink from '../../../atoms/AtomLink.vue';
import AtomText from '../../../atoms/AtomText.vue';
import { useEditTarget } from '../../../../core/editFocus';
import { imageFocusProfilesStyle } from '../../../../helpers/imageFocus';
import {
  normalizeProgramSpecializedGridData,
  type ProgramSpecializedGridData,
} from './shared/types';

const props = defineProps<{ data?: Partial<ProgramSpecializedGridData> }>();

const edit = useEditTarget();
const content = computed(() => normalizeProgramSpecializedGridData(props.data));
</script>
