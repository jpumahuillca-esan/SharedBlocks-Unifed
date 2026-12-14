<template>
  <section class="partner-cards-grid">
    <div class="partner-cards-grid__container">
      <header
        v-if="content.eyebrow || content.title || content.subtitle"
        class="partner-cards-grid__header"
      >
        <AtomEyebrow
          v-if="content.eyebrow"
          as="p"
          variant="dark"
          class="partner-cards-grid__eyebrow"
          v-bind="edit('eyebrow')"
        >
          {{ content.eyebrow }}
        </AtomEyebrow>

        <AtomHeading
          v-if="content.title"
          :level="2"
          size="h2"
          weight="semibold"
          class="partner-cards-grid__title"
          v-bind="edit('title')"
        >
          {{ content.title }}
        </AtomHeading>

        <span
          v-if="content.title"
          class="partner-cards-grid__rule"
          aria-hidden="true"
        ></span>

        <AtomText
          v-if="content.subtitle"
          size="body-lg"
          weight="regular"
          class="partner-cards-grid__subtitle"
          v-bind="edit('subtitle')"
        >
          {{ content.subtitle }}
        </AtomText>
      </header>

      <div v-if="content.items.length" class="partner-cards-grid__list">
        <component
          :is="item.url ? AtomLink : 'article'"
          v-for="(item, index) in content.items"
          :key="item.id"
          :href="item.url || undefined"
          :target="item.url && item.target ? item.target : undefined"
          class="partner-cards-grid__card"
          :class="{ 'is-clickable': Boolean(item.url) }"
          v-bind="edit(`items.${index}`)"
        >
          <div class="partner-cards-grid__media" v-bind="edit('.image')">
            <img
              v-if="item.image"
              :src="item.image"
              :alt="item.imageAlt"
              class="partner-cards-grid__img"
              loading="lazy"
              decoding="async"
            />
            <div v-else class="partner-cards-grid__placeholder">
              <AtomIcon name="image" :size="24" aria-hidden="true" />
              <span>Lienzo para imagen</span>
            </div>
          </div>
        </component>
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
import {
  normalizePartnerCardsGridData,
  type PartnerCardsGridData,
} from './shared/types';

const props = defineProps<{ data?: Partial<PartnerCardsGridData> }>();

const edit = useEditTarget();
const content = computed(() => normalizePartnerCardsGridData(props.data));
</script>
