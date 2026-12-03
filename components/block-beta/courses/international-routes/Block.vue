<template>
  <section class="international-routes-section">
    <div class="international-routes__container">
      <header
        v-if="content.eyebrow || content.title || content.subtitle"
        class="international-routes__header"
      >
        <AtomText
          v-if="content.eyebrow"
          v-bind="edit('eyebrow')"
          as="p"
          size="body-sm"
          weight="semibold"
          class="international-routes__eyebrow"
        >
          {{ content.eyebrow }}
        </AtomText>

        <AtomHeading
          v-if="content.title"
          v-bind="edit('title')"
          :level="2"
          size="h2"
          weight="semibold"
          class="international-routes__title"
        >
          {{ content.title }}
        </AtomHeading>

        <span
          v-if="content.title"
          class="international-routes__rule"
          aria-hidden="true"
        ></span>

        <AtomText
          v-if="content.subtitle"
          v-bind="edit('subtitle')"
          size="body-lg"
          weight="regular"
          color="inverse"
          class="international-routes__subtitle"
        >
          {{ content.subtitle }}
        </AtomText>
      </header>

      <div v-if="content.tabs.length" class="international-routes__body">
        <div
          class="international-routes__tabs"
          role="tablist"
          aria-label="Rutas internacionales"
        >
          <button
            v-for="(tab, tabIndex) in content.tabs"
            :key="tab.id"
            v-bind="edit(`tabs.${tabIndex}.tabLabel`)"
            type="button"
            role="tab"
            :aria-selected="activeTabIndex === tabIndex"
            class="international-routes__tab"
            :class="{ 'is-active': activeTabIndex === tabIndex }"
            @click="activeTabIndex = tabIndex"
          >
            {{ tab.tabLabel }}
          </button>
        </div>

        <article
          v-if="activeTab"
          class="international-routes__card"
          role="tabpanel"
        >
          <div
            v-if="activeTab.cardTitle || activeTab.cardDescription"
            class="international-routes__card-header"
          >
            <AtomHeading
              v-if="activeTab.cardTitle"
              v-bind="edit(`tabs.${activeTabIndex}.cardTitle`)"
              :level="3"
              size="h5"
              weight="semibold"
              class="international-routes__card-title"
            >
              {{ activeTab.cardTitle }}
            </AtomHeading>

            <AtomText
              v-if="activeTab.cardDescription"
              v-bind="edit(`tabs.${activeTabIndex}.cardDescription`)"
              size="body"
              weight="regular"
              color="inverse"
              class="international-routes__card-desc"
            >
              {{ activeTab.cardDescription }}
            </AtomText>
          </div>

          <ol
            v-if="activeTab.steps.length"
            class="international-routes__timeline"
          >
            <li
              v-for="(step, stepIndex) in activeTab.steps"
              :key="step.id"
              v-bind="edit(`tabs.${activeTabIndex}.steps.${stepIndex}`)"
              class="international-routes__step"
              :class="[
                `is-tone-${Math.min(stepIndex, 4)}`,
                { 'is-highlighted': step.highlight },
              ]"
            >
              <span class="international-routes__step-arrow" aria-hidden="true"></span>
              <AtomText
                v-bind="edit('.label')"
                as="span"
                size="body-compact"
                weight="regular"
                class="international-routes__step-label"
              >
                {{ step.label }}
              </AtomText>
            </li>
          </ol>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import AtomHeading from '../../../atoms/AtomHeading.vue';
import AtomText from '../../../atoms/AtomText.vue';
import { useEditTarget } from '../../../../core/editFocus';
import {
  normalizeInternationalRoutesData,
  type InternationalRoutesData,
} from './shared/types';

const props = defineProps<{ data?: Partial<InternationalRoutesData> }>();

const edit = useEditTarget();
const content = computed(() => normalizeInternationalRoutesData(props.data));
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
