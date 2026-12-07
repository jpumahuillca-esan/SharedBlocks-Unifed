<template>
  <section class="stacked-images">
    <div class="stacked-images__container">
      <header
        v-if="content.eyebrow || content.title || content.subtitle"
        class="stacked-images__header"
      >
        <AtomEyebrow
          v-if="content.eyebrow"
          as="p"
          variant="dark"
          class="stacked-images__eyebrow"
          v-bind="edit('eyebrow')"
        >
          {{ content.eyebrow }}
        </AtomEyebrow>

        <AtomHeading
          v-if="content.title"
          :level="2"
          size="h2"
          weight="semibold"
          class="stacked-images__title"
          v-bind="edit('title')"
        >
          {{ content.title }}
        </AtomHeading>

        <span
          v-if="content.title"
          class="stacked-images__rule"
          aria-hidden="true"
        ></span>

        <AtomText
          v-if="content.subtitle"
          size="body-lg"
          weight="regular"
          class="stacked-images__subtitle"
          v-bind="edit('subtitle')"
        >
          {{ content.subtitle }}
        </AtomText>
      </header>

      <div v-if="content.items.length" class="stacked-images__list">
        <div
          v-for="(item, index) in content.items"
          :key="item.id"
          class="stacked-images__item"
          v-bind="edit(`items.${index}`)"
        >
          <img
            v-if="item.image"
            :src="item.image"
            :alt="item.imageAlt"
            class="stacked-images__img"
            loading="lazy"
            decoding="async"
            v-bind="edit('.image')"
          />
          <div
            v-else
            class="stacked-images__placeholder"
            v-bind="edit('.image')"
          >
            <AtomIcon name="image" :size="36" aria-hidden="true" />
            <span>Lienzo para imagen</span>
          </div>
        </div>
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
import {
  normalizeStackedImagesSectionData,
  type StackedImagesSectionData,
} from './shared/types';

const props = defineProps<{ data?: Partial<StackedImagesSectionData> }>();

const edit = useEditTarget();
const content = computed(() => normalizeStackedImagesSectionData(props.data));
</script>
