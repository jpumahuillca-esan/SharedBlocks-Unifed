<template>
  <section class="editorial-section">
    <div class="editorial-section__container">
      <header
        v-if="content.eyebrow || content.title || content.subtitle"
        class="editorial-section__header"
      >
        <AtomEyebrow
          v-if="content.eyebrow"
          as="p"
          variant="dark"
          class="editorial-section__eyebrow"
          v-bind="edit('eyebrow')"
        >
          {{ content.eyebrow }}
        </AtomEyebrow>

        <AtomHeading
          v-if="content.title"
          :level="2"
          size="h2"
          weight="semibold"
          class="editorial-section__title"
          v-bind="edit('title')"
        >
          {{ content.title }}
        </AtomHeading>

        <span
          v-if="content.title"
          class="editorial-section__rule"
          aria-hidden="true"
        ></span>

        <AtomText
          v-if="content.subtitle"
          size="body-lg"
          weight="regular"
          class="editorial-section__subtitle"
          v-bind="edit('subtitle')"
        >
          {{ content.subtitle }}
        </AtomText>
      </header>

      <div
        v-if="content.showImage"
        class="editorial-section__media"
        v-bind="edit('image')"
      >
        <img
          v-if="content.image"
          :src="content.image"
          :alt="content.imageAlt"
          class="editorial-section__img image-focus-responsive"
          :style="imageFocusStyle"
          loading="lazy"
          decoding="async"
        />
        <div v-else class="editorial-section__media-placeholder">
          <AtomIcon name="image" :size="36" aria-hidden="true" />
          <span>Lienzo para imagen</span>
        </div>
      </div>

      <div
        v-if="safeBody"
        class="editorial-section__body"
        v-html="safeBody"
        v-bind="edit('body')"
      ></div>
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
import { sanitizeRichHtml } from '../../../../helpers/sanitizeRichHtml';
import {
  normalizeEditorialSectionData,
  type EditorialSectionData,
} from './shared/types';

const props = defineProps<{ data?: Partial<EditorialSectionData> }>();

const edit = useEditTarget();
const content = computed(() => normalizeEditorialSectionData(props.data));
const safeBody = computed(() => sanitizeRichHtml(content.value.body));
const imageFocusStyle = computed(() => imageFocusProfilesStyle(content.value.imageFocusProfiles));
</script>
