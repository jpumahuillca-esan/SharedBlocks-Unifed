<template>
  <section class="institutions-grid">
    <div class="institutions-grid__container">
      <header
        v-if="content.eyebrow || content.title"
        class="institutions-grid__header"
      >
        <AtomEyebrow
          v-if="content.eyebrow"
          as="p"
          variant="dark"
          class="institutions-grid__eyebrow"
          v-bind="edit('eyebrow')"
        >
          {{ content.eyebrow }}
        </AtomEyebrow>

        <AtomHeading
          v-if="content.title"
          :level="2"
          size="h2"
          weight="semibold"
          class="institutions-grid__title"
          v-bind="edit('title')"
        >
          {{ content.title }}
        </AtomHeading>

        <span
          v-if="content.title"
          class="institutions-grid__rule"
          aria-hidden="true"
        ></span>
      </header>

      <AtomText
        v-if="content.description"
        size="body"
        weight="regular"
        class="institutions-grid__description"
        v-bind="edit('description')"
      >
        {{ content.description }}
      </AtomText>

      <div v-if="content.items.length" class="institutions-grid__list">
        <article
          v-for="(item, index) in content.items"
          :key="item.id"
          class="institutions-grid__card"
          v-bind="edit(`items.${index}`)"
        >
          <div class="institutions-grid__media" v-bind="edit('.image')">
            <img
              v-if="item.image"
              :src="item.image"
              :alt="item.imageAlt || item.name"
              class="institutions-grid__img image-focus-responsive"
              :style="imageFocusProfilesStyle(item.imageFocusProfiles)"
              loading="lazy"
              decoding="async"
            />
            <div v-else class="institutions-grid__placeholder">
              <AtomIcon name="image" :size="20" aria-hidden="true" />
              <span>Lienzo para imagen</span>
            </div>
          </div>

          <div class="institutions-grid__info">
            <h3
              v-if="item.name"
              class="institutions-grid__name"
              v-bind="edit('.name')"
            >
              {{ item.name }}
            </h3>
            <p
              v-if="item.country"
              class="institutions-grid__country"
              v-bind="edit('.country')"
            >
              {{ item.country }}
            </p>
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
import AtomText from '../../../atoms/AtomText.vue';
import { useEditTarget } from '../../../../core/editFocus';
import { imageFocusProfilesStyle } from '../../../../helpers/imageFocus';
import {
  normalizeInstitutionsGridData,
  type InstitutionsGridData,
} from './shared/types';

const props = defineProps<{ data?: Partial<InstitutionsGridData> }>();

const edit = useEditTarget();
const content = computed(() => normalizeInstitutionsGridData(props.data));
</script>
