<template>
  <section class="faculty-showcase-section">
    <div class="faculty-showcase__container">
      <header v-if="content.title" class="faculty-showcase__header">
        <AtomHeading
          v-bind="edit('title')"
          :level="2"
          size="h2"
          weight="semibold"
          class="faculty-showcase__title"
        >
          {{ content.title }}
        </AtomHeading>
        <span class="faculty-showcase__rule" aria-hidden="true"></span>
      </header>

      <div class="faculty-showcase__body">
        <blockquote
          v-if="content.quote"
          v-bind="edit('quote')"
          class="faculty-showcase__quote"
        >
          <p class="faculty-showcase__quote-text">{{ content.quote }}</p>
        </blockquote>

        <article
          v-if="content.featured.name || content.featured.role || content.featured.bio"
          v-bind="edit('featured')"
          class="faculty-showcase__featured"
        >
          <div class="faculty-showcase__featured-photo" v-bind="edit('.image')">
            <img
              v-if="content.featured.image"
              :src="content.featured.image"
              :alt="content.featured.imageAlt || content.featured.name"
              class="faculty-showcase__photo-img image-focus-responsive"
              :style="imageFocusProfilesStyle(content.featured.imageFocusProfiles, content.featured.imageFocusX, content.featured.imageFocusY)"
              loading="lazy"
              decoding="async"
            />
            <div v-else class="faculty-showcase__photo-placeholder" aria-hidden="true">
              <AtomIcon name="user" :size="36" />
            </div>
          </div>

          <div class="faculty-showcase__featured-content">
            <div class="faculty-showcase__featured-info">
              <AtomHeading
                v-if="content.featured.name"
                v-bind="edit('.name')"
                :level="3"
                size="h5"
                weight="semibold"
                class="faculty-showcase__featured-name"
              >
                {{ content.featured.name }}
              </AtomHeading>

              <AtomText
                v-if="content.featured.role"
                v-bind="edit('.role')"
                size="body-lg"
                weight="regular"
                class="faculty-showcase__featured-role"
              >
                {{ content.featured.role }}
              </AtomText>

              <AtomText
                v-if="content.featured.bio"
                v-bind="edit('.bio')"
                size="body-compact"
                weight="regular"
                class="faculty-showcase__featured-bio"
              >
                {{ content.featured.bio }}
              </AtomText>
            </div>

            <div v-if="content.featured.ctaLabel" class="faculty-showcase__item-action">
              <AtomButton
                v-bind="edit('.ctaLabel')"
                variant="link"
                :href="content.featured.ctaUrl || undefined"
                :target="normalizeLinkTarget(content.featured.ctaTarget)"
              >
                {{ content.featured.ctaLabel }}
                <AtomIcon name="arrow-right" :size="16" />
              </AtomButton>
            </div>
          </div>
        </article>

        <ul v-if="content.teachers.length" class="faculty-showcase__list">
          <li
            v-for="(teacher, index) in content.teachers"
            :key="teacher.id"
            v-bind="edit(`teachers.${index}`)"
            class="faculty-showcase__item"
          >
            <div class="faculty-showcase__item-photo" v-bind="edit('.image')">
              <img
                v-if="teacher.image"
                :src="teacher.image"
                :alt="teacher.imageAlt || teacher.name"
                class="faculty-showcase__photo-img image-focus-responsive"
                :style="imageFocusProfilesStyle(teacher.imageFocusProfiles, teacher.imageFocusX, teacher.imageFocusY)"
                loading="lazy"
                decoding="async"
              />
              <div v-else class="faculty-showcase__photo-placeholder" aria-hidden="true">
                <AtomIcon name="user" :size="32" />
              </div>
            </div>

            <div class="faculty-showcase__item-info">
              <AtomHeading
                v-if="teacher.name"
                v-bind="edit('.name')"
                :level="3"
                size="h5"
                weight="semibold"
                class="faculty-showcase__item-name"
              >
                {{ teacher.name }}
              </AtomHeading>

              <AtomText
                v-if="teacher.degree"
                v-bind="edit('.degree')"
                size="body"
                weight="bold"
                class="faculty-showcase__item-degree"
              >
                {{ teacher.degree }}
              </AtomText>

              <AtomText
                v-if="teacher.specialty"
                v-bind="edit('.specialty')"
                size="body"
                weight="regular"
                class="faculty-showcase__item-specialty"
              >
                {{ teacher.specialty }}
              </AtomText>
            </div>

            <div v-if="teacher.ctaLabel" class="faculty-showcase__item-action">
              <AtomButton
                v-bind="edit('.ctaLabel')"
                variant="link"
                :href="teacher.ctaUrl || undefined"
                :target="normalizeLinkTarget(teacher.ctaTarget)"
              >
                {{ teacher.ctaLabel }}
                <AtomIcon name="arrow-right" :size="16" />
              </AtomButton>
            </div>
          </li>
        </ul>

        <div v-if="content.bottomCtaLabel" class="faculty-showcase__actions">
          <AtomButton
            v-bind="edit('bottomCtaLabel')"
            variant="secondary"
            :href="content.bottomCtaUrl || undefined"
            :target="normalizeLinkTarget(content.bottomCtaTarget)"
          >
            {{ content.bottomCtaLabel }}
          </AtomButton>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import AtomButton from '../../../atoms/AtomButton.vue';
import AtomHeading from '../../../atoms/AtomHeading.vue';
import AtomIcon from '../../../atoms/AtomIcon.vue';
import AtomText from '../../../atoms/AtomText.vue';
import { useEditTarget } from '../../../../core/editFocus';
import { imageFocusProfilesStyle } from '../../../../helpers/imageFocus';
import { normalizeLinkTarget } from '../../../../helpers/linkTarget';
import {
  normalizeFacultyShowcaseData,
  type FacultyShowcaseData,
} from './shared/types';

const props = defineProps<{ data?: Partial<FacultyShowcaseData> }>();

const edit = useEditTarget();
const content = computed(() => normalizeFacultyShowcaseData(props.data));
</script>
