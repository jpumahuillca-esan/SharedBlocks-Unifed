<template>
  <section
    :class="['faculty-highlight-section', `faculty-highlight-section--${content.backgroundVariant}`]"
    v-bind="edit('backgroundVariant')"
  >
    <div class="faculty-highlight__container">
      <header
        v-if="content.eyebrow || content.title"
        class="faculty-highlight__header"
      >
        <AtomEyebrow
          v-if="content.eyebrow"
          v-bind="edit('eyebrow')"
          as="p"
          variant="brand"
          class="faculty-highlight__eyebrow"
        >
          {{ content.eyebrow }}
        </AtomEyebrow>

        <AtomHeading
          v-if="content.title"
          v-bind="edit('title')"
          :level="2"
          size="h2"
          weight="semibold"
          class="faculty-highlight__title"
        >
          {{ content.title }}
        </AtomHeading>

        <span
          v-if="content.title && content.showTitleRule"
          class="faculty-highlight__rule"
          aria-hidden="true"
        ></span>
      </header>

      <div
        v-if="content.showImage || content.quote || content.name || content.role || content.profileLabel"
        class="faculty-highlight__card"
      >
        <div
          v-if="content.showImage"
          v-bind="edit('image')"
          class="faculty-highlight__media"
        >
          <img
            v-if="content.image"
            :src="content.image"
            :alt="content.imageAlt || content.name || 'Docente destacado'"
            class="faculty-highlight__img image-focus-responsive"
            :style="imageFocusProfilesStyle(content.imageFocusProfiles, content.imageFocusX, content.imageFocusY)"
            loading="lazy"
            decoding="async"
          />
          <div
            v-else
            class="faculty-highlight__placeholder"
            aria-label="Espacio reservado para imagen"
          >
            <AtomIcon name="image" :size="28" aria-hidden="true" />
            <AtomText size="body-sm" weight="medium" color="secondary">
              Lienzo para imagen
            </AtomText>
          </div>
        </div>

        <div
          v-if="content.quote || content.name || content.role || content.profileLabel"
          class="faculty-highlight__content"
        >
          <blockquote
            v-if="content.quote"
            v-bind="edit('quote')"
            class="faculty-highlight__quote"
          >
            {{ content.quote }}
          </blockquote>

          <div
            v-if="content.name || content.role || content.profileLabel"
            class="faculty-highlight__meta"
          >
            <div v-if="content.name || content.role" class="faculty-highlight__identity">
              <AtomHeading
                v-if="content.name"
                v-bind="edit('name')"
                :level="3"
                size="h5"
                weight="semibold"
                class="faculty-highlight__name"
              >
                {{ content.name }}
              </AtomHeading>

              <AtomText
                v-if="content.role"
                v-bind="edit('role')"
                as="p"
                size="body"
                weight="regular"
                class="faculty-highlight__role"
              >
                {{ content.role }}
              </AtomText>
            </div>

            <AtomButton
              v-if="content.profileLabel"
              v-bind="edit('profileLabel')"
              variant="link"
              :negative="true"
              :href="content.profileUrl || undefined"
              :target="normalizeLinkTarget(content.profileTarget)"
              class="faculty-highlight__profile-link"
            >
              <span>{{ content.profileLabel }}</span>
              <AtomIcon v-if="content.showProfileIcon" name="arrow-right" :size="16" aria-hidden="true" />
            </AtomButton>
          </div>
        </div>
      </div>

      <div v-if="content.ctaLabel" class="faculty-highlight__actions">
        <AtomButton
          v-bind="edit('ctaLabel')"
          variant="secondary"
          :href="content.ctaUrl || undefined"
          :target="normalizeLinkTarget(content.ctaTarget)"
        >
          {{ content.ctaLabel }}
        </AtomButton>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import AtomButton from '../../../atoms/AtomButton.vue';
import AtomEyebrow from '../../../atoms/AtomEyebrow.vue';
import AtomHeading from '../../../atoms/AtomHeading.vue';
import AtomIcon from '../../../atoms/AtomIcon.vue';
import AtomText from '../../../atoms/AtomText.vue';
import { useEditTarget } from '../../../../core/editFocus';
import { imageFocusProfilesStyle } from '../../../../helpers/imageFocus';
import { normalizeLinkTarget } from '../../../../helpers/linkTarget';
import {
  normalizeFacultyHighlightCardData,
  type FacultyHighlightCardData,
} from './shared/types';

const props = defineProps<{ data?: Partial<FacultyHighlightCardData> }>();

const edit = useEditTarget();
const content = computed(() => normalizeFacultyHighlightCardData(props.data));
</script>
