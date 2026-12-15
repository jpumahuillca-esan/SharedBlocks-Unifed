<template>
  <section class="program-banners-grid">
    <div class="program-banners-grid__container">
      <header
        v-if="content.eyebrow || content.title || content.subtitle"
        class="program-banners-grid__header"
      >
        <AtomEyebrow
          v-if="content.eyebrow"
          as="p"
          variant="dark"
          class="program-banners-grid__eyebrow"
          v-bind="edit('eyebrow')"
        >
          {{ content.eyebrow }}
        </AtomEyebrow>

        <AtomHeading
          v-if="content.title"
          :level="2"
          size="h2"
          weight="semibold"
          class="program-banners-grid__title"
          v-bind="edit('title')"
        >
          {{ content.title }}
        </AtomHeading>

        <span
          v-if="content.title"
          class="program-banners-grid__rule"
          aria-hidden="true"
        ></span>

        <AtomText
          v-if="content.subtitle"
          size="body-lg"
          weight="regular"
          class="program-banners-grid__subtitle"
          v-bind="edit('subtitle')"
        >
          {{ content.subtitle }}
        </AtomText>
      </header>

      <div v-if="content.cards.length" class="program-banners-grid__list">
        <article
          v-for="(card, index) in content.cards"
          :key="card.id"
          class="program-banners-grid__card"
          v-bind="edit(`cards.${index}`)"
        >
          <div class="program-banners-grid__card-inner">
            <div class="program-banners-grid__media" v-bind="edit('.image')">
              <img
                v-if="card.image"
                :src="card.image"
                :alt="card.imageAlt || card.title"
                class="program-banners-grid__img image-focus-responsive"
                :style="imageFocusProfilesStyle(card.imageFocusProfiles)"
                loading="lazy"
                decoding="async"
              />
              <div v-else class="program-banners-grid__placeholder">
                <AtomIcon name="image" :size="28" aria-hidden="true" />
                <span>Lienzo para imagen</span>
              </div>
            </div>

            <div class="program-banners-grid__content">
              <div class="program-banners-grid__top">
                <h3
                  v-if="card.title"
                  class="program-banners-grid__card-title"
                  v-bind="edit('.title')"
                >
                  {{ card.title }}
                </h3>
                <p
                  v-if="card.description"
                  class="program-banners-grid__card-desc"
                  v-bind="edit('.description')"
                >
                  {{ card.description }}
                </p>
              </div>

              <template v-if="card.durationValue || card.modalityValue">
                <span class="program-banners-grid__divider" aria-hidden="true"></span>

                <div class="program-banners-grid__meta">
                  <div
                    v-if="card.durationValue"
                    class="program-banners-grid__meta-row"
                    v-bind="edit('.durationValue')"
                  >
                    <AtomIcon name="clock" :size="20" class="program-banners-grid__meta-icon" aria-hidden="true" />
                    <span class="program-banners-grid__meta-label">{{ card.durationLabel || 'Duración:' }}</span>
                    <span class="program-banners-grid__meta-value">{{ card.durationValue }}</span>
                  </div>

                  <div
                    v-if="card.modalityValue"
                    class="program-banners-grid__meta-row"
                    v-bind="edit('.modalityValue')"
                  >
                    <AtomIcon name="monitor" :size="20" class="program-banners-grid__meta-icon" aria-hidden="true" />
                    <span class="program-banners-grid__meta-label">{{ card.modalityLabel || 'Modalidad:' }}</span>
                    <span class="program-banners-grid__meta-value">{{ card.modalityValue }}</span>
                  </div>
                </div>
              </template>

              <AtomLink
                v-if="card.ctaLabel"
                :href="card.ctaUrl || undefined"
                :target="card.ctaTarget || undefined"
                class="program-banners-grid__cta"
                v-bind="edit('.ctaLabel')"
              >
                <span>{{ card.ctaLabel }}</span>
                <AtomIcon name="arrow-right" :size="16" aria-hidden="true" />
              </AtomLink>
            </div>
          </div>
        </article>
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
  normalizeProgramBannersGridData,
  type ProgramBannersGridData,
} from './shared/types';

const props = defineProps<{ data?: Partial<ProgramBannersGridData> }>();

const edit = useEditTarget();
const content = computed(() => normalizeProgramBannersGridData(props.data));
</script>
