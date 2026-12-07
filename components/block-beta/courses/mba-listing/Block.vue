<template>
  <section class="mba-listing-section">
    <div class="mba-listing__container">
      <header
        v-if="content.eyebrow || content.title || content.subtitle"
        class="mba-listing__header"
      >
        <AtomText
          v-if="content.eyebrow"
          v-bind="edit('eyebrow')"
          as="p"
          size="body-sm"
          weight="semibold"
          color="brand"
          class="mba-listing__eyebrow"
        >
          {{ content.eyebrow }}
        </AtomText>

        <AtomHeading
          v-if="content.title"
          v-bind="edit('title')"
          :level="2"
          size="h2"
          weight="semibold"
          class="mba-listing__title"
        >
          {{ content.title }}
        </AtomHeading>

        <span
          v-if="content.title"
          class="mba-listing__rule"
          aria-hidden="true"
        ></span>

        <AtomText
          v-if="content.subtitle"
          v-bind="edit('subtitle')"
          size="body-lg"
          weight="regular"
          class="mba-listing__subtitle"
        >
          {{ content.subtitle }}
        </AtomText>
      </header>

      <div v-if="content.tabs.length" class="mba-listing__body">
        <div
          class="mba-listing__tabs"
          role="tablist"
          aria-label="Modalidades de MBA"
        >
          <button
            v-for="(tab, tabIndex) in content.tabs"
            :key="tab.id"
            v-bind="edit(`tabs.${tabIndex}.label`)"
            type="button"
            role="tab"
            :aria-selected="activeTabIndex === tabIndex"
            class="mba-listing__tab"
            :class="{ 'is-active': activeTabIndex === tabIndex }"
            @click="activeTabIndex = tabIndex"
          >
            {{ tab.label }}
          </button>
        </div>

        <div
          v-if="activeTab && activeTab.cards.length"
          class="mba-listing__grid"
          role="tabpanel"
        >
          <article
            v-for="(card, cardIndex) in activeTab.cards"
            :key="card.id"
            v-bind="edit(`tabs.${activeTabIndex}.cards.${cardIndex}`)"
            class="mba-listing__card"
          >
            <div class="mba-listing__card-media" v-bind="edit('.image')">
              <img
                v-if="card.image"
                :src="card.image"
                :alt="card.imageAlt"
                class="mba-listing__card-img image-focus-responsive"
                :style="imageFocusProfilesStyle(card.imageFocusProfiles, card.imageFocusX, card.imageFocusY)"
                loading="lazy"
                decoding="async"
              />
              <div
                v-else
                class="mba-listing__card-placeholder"
                aria-label="Espacio reservado para imagen"
              >
                <AtomIcon name="image" :size="24" aria-hidden="true" />
                <AtomText size="body-sm" weight="medium" color="secondary">
                  Lienzo para imagen
                </AtomText>
              </div>
            </div>

            <div class="mba-listing__card-body">
              <div class="mba-listing__card-head">
                <AtomText
                  v-if="card.modality"
                  v-bind="edit('.modality')"
                  as="span"
                  size="body-sm"
                  weight="semibold"
                  class="mba-listing__card-modality"
                >
                  {{ card.modality }}
                </AtomText>

                <AtomHeading
                  v-if="card.title"
                  v-bind="edit('.title')"
                  :level="3"
                  size="h5"
                  weight="regular"
                  class="mba-listing__card-title"
                >
                  {{ card.title }}
                </AtomHeading>
              </div>

              <span class="mba-listing__card-divider" aria-hidden="true"></span>

              <div class="mba-listing__card-meta">
                <div v-if="card.startDate" class="mba-listing__card-row">
                  <AtomIcon name="calendar" :size="20" class="mba-listing__card-meta-icon" aria-hidden="true" />
                  <AtomText
                    v-bind="edit('.startDate')"
                    as="span"
                    size="body"
                    class="mba-listing__card-meta-text"
                  >
                    {{ card.startDate }}
                  </AtomText>
                </div>

                <div v-if="card.duration" class="mba-listing__card-row">
                  <AtomIcon name="clock" :size="20" class="mba-listing__card-meta-icon" aria-hidden="true" />
                  <AtomText
                    v-bind="edit('.duration')"
                    as="span"
                    size="body"
                    class="mba-listing__card-meta-text"
                  >
                    {{ card.duration }}
                  </AtomText>
                </div>
              </div>

              <div v-if="card.ctaLabel" class="mba-listing__card-actions">
                <AtomButton
                  v-bind="edit('.ctaLabel')"
                  variant="link"
                  :href="card.ctaUrl || undefined"
                  :target="normalizeLinkTarget(card.ctaTarget)"
                  class="mba-listing__card-cta"
                >
                  {{ card.ctaLabel }}
                  <AtomIcon name="arrow-right" :size="16" />
                </AtomButton>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import AtomButton from '../../../atoms/AtomButton.vue';
import AtomHeading from '../../../atoms/AtomHeading.vue';
import AtomIcon from '../../../atoms/AtomIcon.vue';
import AtomText from '../../../atoms/AtomText.vue';
import { useEditTarget } from '../../../../core/editFocus';
import { imageFocusProfilesStyle } from '../../../../helpers/imageFocus';
import { normalizeLinkTarget } from '../../../../helpers/linkTarget';
import {
  normalizeMbaListingData,
  type MbaListingData,
} from './shared/types';

const props = defineProps<{ data?: Partial<MbaListingData> }>();

const edit = useEditTarget();
const content = computed(() => normalizeMbaListingData(props.data));
const activeTabIndex = ref(content.value.defaultTabIndex);

watch(
  () => content.value.defaultTabIndex,
  (nextIndex) => {
    activeTabIndex.value = nextIndex;
  },
);

watch(
  () => content.value.tabs.length,
  (len) => {
    if (activeTabIndex.value >= len) {
      activeTabIndex.value = Math.max(0, len - 1);
    }
  },
);

const activeTab = computed(() => content.value.tabs[activeTabIndex.value] ?? null);
</script>
