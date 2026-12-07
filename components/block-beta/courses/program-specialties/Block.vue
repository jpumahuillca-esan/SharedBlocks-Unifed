<template>
  <section class="program-specialties-section">
    <div class="program-specialties__container">
      <div class="program-specialties__media" v-bind="edit('image')">
        <img
          v-if="content.image"
          :src="content.image"
          :alt="content.imageAlt"
          class="program-specialties__img image-focus-responsive"
          :style="imageFocusProfilesStyle(content.imageFocusProfiles, content.imageFocusX, content.imageFocusY)"
          loading="lazy"
          decoding="async"
        />
        <div
          v-else
          class="program-specialties__media-placeholder"
          aria-label="Espacio reservado para imagen"
        >
          <AtomIcon name="image" :size="32" aria-hidden="true" />
          <AtomText size="body-compact" weight="medium" color="secondary">
            Lienzo para imagen
          </AtomText>
        </div>
      </div>

      <header
        v-if="content.eyebrow || content.title || content.subtitle"
        class="program-specialties__header"
      >
        <AtomText
          v-if="content.eyebrow"
          v-bind="edit('eyebrow')"
          as="p"
          size="body-sm"
          weight="semibold"
          color="brand"
          class="program-specialties__eyebrow"
        >
          {{ content.eyebrow }}
        </AtomText>

        <AtomHeading
          v-if="content.title"
          v-bind="edit('title')"
          :level="2"
          size="h2"
          weight="semibold"
          class="program-specialties__title"
        >
          {{ content.title }}
        </AtomHeading>

        <span
          v-if="content.title"
          class="program-specialties__rule"
          aria-hidden="true"
        ></span>

        <AtomText
          v-if="content.subtitle"
          v-bind="edit('subtitle')"
          size="body-lg"
          weight="regular"
          class="program-specialties__subtitle"
        >
          {{ content.subtitle }}
        </AtomText>
      </header>

      <div v-if="content.items.length" class="program-specialties__grid">
        <AtomLink
          v-for="(item, index) in content.items"
          :key="item.id"
          v-bind="edit(`items.${index}`)"
          :href="item.url || undefined"
          :target="normalizeLinkTarget(item.target)"
          as="article"
          class="program-specialties__card"
          :class="{ 'is-clickable': Boolean(item.url) }"
        >
          <span class="program-specialties__icon-box" aria-hidden="true" v-bind="edit('.icon')">
            <AtomIcon :name="item.icon" :size="32" />
          </span>

          <AtomText
            v-if="item.title"
            v-bind="edit('.title')"
            as="p"
            size="body"
            weight="regular"
            class="program-specialties__card-title"
          >
            {{ item.title }}
          </AtomText>
        </AtomLink>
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
import { normalizeLinkTarget } from '../../../../helpers/linkTarget';
import {
  normalizeProgramSpecialtiesData,
  type ProgramSpecialtiesData,
} from './shared/types';

const props = defineProps<{ data?: Partial<ProgramSpecialtiesData> }>();

const edit = useEditTarget();
const content = computed(() => normalizeProgramSpecialtiesData(props.data));
</script>
