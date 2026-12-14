<template>
  <section class="partners-strip">
    <div class="partners-strip__container">
      <AtomHeading
        v-if="content.title"
        :level="2"
        size="h3"
        weight="semibold"
        class="partners-strip__title"
        v-bind="edit('title')"
      >
        {{ content.title }}
      </AtomHeading>

      <div v-if="content.logos.length" class="partners-strip__row">
        <component
          :is="logo.url ? AtomLink : 'div'"
          v-for="(logo, index) in content.logos"
          :key="logo.id"
          :href="logo.url || undefined"
          :target="logo.url && logo.target ? logo.target : undefined"
          class="partners-strip__slot"
          v-bind="edit(`logos.${index}`)"
        >
          <img
            v-if="logo.image"
            :src="logo.image"
            :alt="logo.imageAlt"
            class="partners-strip__img"
            loading="lazy"
            decoding="async"
            v-bind="edit('.image')"
          />
          <div v-else class="partners-strip__placeholder" v-bind="edit('.image')">
            <AtomIcon name="image" :size="20" aria-hidden="true" />
            <span>Lienzo para imagen</span>
          </div>
        </component>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import AtomHeading from '../../../atoms/AtomHeading.vue';
import AtomIcon from '../../../atoms/AtomIcon.vue';
import AtomLink from '../../../atoms/AtomLink.vue';
import { useEditTarget } from '../../../../core/editFocus';
import { normalizePartnersStripData, type PartnersStripData } from './shared/types';

const props = defineProps<{ data?: Partial<PartnersStripData> }>();

const edit = useEditTarget();
const content = computed(() => normalizePartnersStripData(props.data));
</script>
