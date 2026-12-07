<template>
  <section class="employability-section">
    <div class="employability-section__container">
      <header
        v-if="content.eyebrow || content.title || content.subtitle"
        class="employability-section__header"
      >
        <AtomEyebrow
          v-if="content.eyebrow"
          as="p"
          variant="dark"
          class="employability-section__eyebrow"
          v-bind="edit('eyebrow')"
        >
          {{ content.eyebrow }}
        </AtomEyebrow>

        <AtomHeading
          v-if="content.title"
          :level="2"
          size="h2"
          weight="semibold"
          class="employability-section__title"
          v-bind="edit('title')"
        >
          {{ content.title }}
        </AtomHeading>

        <span
          v-if="content.title"
          class="employability-section__rule"
          aria-hidden="true"
        ></span>

        <AtomText
          v-if="content.subtitle"
          size="body-lg"
          weight="regular"
          class="employability-section__subtitle"
          v-bind="edit('subtitle')"
        >
          {{ content.subtitle }}
        </AtomText>
      </header>

      <div v-if="content.items.length" class="employability-section__grid">
        <article
          v-for="(item, index) in content.items"
          :key="item.id"
          class="employability-section__item"
          v-bind="edit(`items.${index}`)"
        >
          <div class="employability-section__media" v-bind="edit('.image')">
            <img
              v-if="item.image"
              :src="item.image"
              :alt="item.imageAlt"
              class="employability-section__logo"
              loading="lazy"
              decoding="async"
            />
            <div v-else class="employability-section__placeholder">
              <AtomIcon name="image" :size="24" aria-hidden="true" />
              <span>Lienzo para imagen</span>
            </div>
          </div>

          <div
            v-if="sanitizeRichHtml(item.description)"
            class="employability-section__desc"
            v-html="sanitizeRichHtml(item.description)"
            v-bind="edit('.description')"
          ></div>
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
import AtomText from '../../../atoms/AtomText.vue';
import { useEditTarget } from '../../../../core/editFocus';
import { sanitizeRichHtml } from '../../../../helpers/sanitizeRichHtml';
import {
  normalizeEmployabilitySectionData,
  type EmployabilitySectionData,
} from './shared/types';

const props = defineProps<{ data?: Partial<EmployabilitySectionData> }>();

const edit = useEditTarget();
const content = computed(() => normalizeEmployabilitySectionData(props.data));
</script>
