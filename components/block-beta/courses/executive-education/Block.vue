<template>
  <section class="executive-education-section">
    <div class="executive-education__container">
      <header
        v-if="content.title || content.subtitle"
        class="executive-education__header"
      >
        <AtomHeading
          v-if="content.title"
          v-bind="edit('title')"
          :level="2"
          size="h2"
          weight="semibold"
          class="executive-education__title"
        >
          {{ content.title }}
        </AtomHeading>

        <span
          v-if="content.title"
          class="executive-education__rule"
          aria-hidden="true"
        ></span>

        <AtomText
          v-if="content.subtitle"
          v-bind="edit('subtitle')"
          size="body-lg"
          weight="regular"
          class="executive-education__subtitle"
        >
          {{ content.subtitle }}
        </AtomText>
      </header>

      <div class="executive-education__body">
        <div
          class="executive-education__media"
          v-bind="edit('image')"
        >
          <img
            v-if="content.image"
            :src="content.image"
            :alt="content.imageAlt"
            class="executive-education__img image-focus-responsive"
            :style="imageFocusProfilesStyle(content.imageFocusProfiles, content.imageFocusX, content.imageFocusY)"
            loading="lazy"
            decoding="async"
          />
          <div
            v-else
            class="executive-education__media-placeholder"
            aria-label="Espacio reservado para imagen"
          >
            <AtomIcon name="image" :size="32" aria-hidden="true" />
            <AtomText size="body-compact" weight="medium" color="secondary">
              Lienzo para imagen
            </AtomText>
          </div>
        </div>

        <div
          v-if="content.cards.length"
          class="executive-education__grid"
        >
          <AtomLink
            v-for="(card, index) in content.cards"
            :key="card.id"
            v-bind="edit(`cards.${index}`)"
            :href="card.url || undefined"
            :target="card.target || undefined"
            as="article"
            class="executive-education__card"
            :class="{ 'is-clickable': Boolean(card.url) }"
          >
            <div class="executive-education__card-body">
              <div class="executive-education__card-content">
                <AtomHeading
                  v-if="card.title"
                  v-bind="edit('.title')"
                  :level="3"
                  size="h6"
                  weight="regular"
                  class="executive-education__card-title"
                >
                  {{ card.title }}
                </AtomHeading>

                <AtomText
                  v-if="card.description"
                  v-bind="edit('.description')"
                  size="body-compact"
                  weight="regular"
                  color="secondary"
                  class="executive-education__card-desc"
                >
                  {{ card.description }}
                </AtomText>
              </div>

              <span class="executive-education__card-icon" aria-hidden="true">
                <AtomIcon name="chevron-right" :size="24" />
              </span>
            </div>
          </AtomLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import AtomHeading from '../../../atoms/AtomHeading.vue';
import AtomIcon from '../../../atoms/AtomIcon.vue';
import AtomLink from '../../../atoms/AtomLink.vue';
import AtomText from '../../../atoms/AtomText.vue';
import { useEditTarget } from '../../../../core/editFocus';
import { imageFocusProfilesStyle } from '../../../../helpers/imageFocus';
import {
  normalizeExecutiveEducationData,
  type ExecutiveEducationData,
} from './shared/types';

const props = defineProps<{ data?: Partial<ExecutiveEducationData> }>();

const edit = useEditTarget();
const content = computed(() => normalizeExecutiveEducationData(props.data));
</script>
