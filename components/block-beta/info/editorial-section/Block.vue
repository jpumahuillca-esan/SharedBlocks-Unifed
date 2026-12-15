<template>
  <section
    class="editorial-section"
    :class="{
      'is-dark-surface': isOnDark,
      'is-title-secondary': !isOnDark && content.titleTone === 'secondary',
      'has-bg-image': content.showBackgroundImage,
      'editorial-section--no-border': !content.showBottomBorder,
    }"
    :style="{ '--ed-bg': `var(${effectiveBaseBgToken})` }"
    v-bind="edit('backgroundToken')"
  >
    <div
      v-if="content.showBackgroundImage"
      class="editorial-section__bg"
      aria-hidden="true"
    >
      <img
        v-if="content.backgroundImage"
        :src="content.backgroundImage"
        alt=""
        class="editorial-section__bg-img image-focus-responsive"
        :style="backgroundMediaStyle"
        loading="lazy"
        decoding="async"
      />
      <div
        v-if="content.backgroundImage && content.overlayBlendMode === 'normal'"
        class="editorial-section__bg-tint"
        :style="{
          backgroundColor: `var(${content.overlayColorToken})`,
          opacity: content.overlayOpacity / 100,
        }"
      ></div>
    </div>

    <div class="editorial-section__container">
      <header
        v-if="content.eyebrow || content.title || content.subtitle"
        class="editorial-section__header"
      >
        <AtomEyebrow
          v-if="content.eyebrow"
          as="p"
          :variant="isOnDark ? 'inverse' : 'brand'"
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
          v-if="content.title && content.showTitleRule"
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

      <div
        v-if="ctaText"
        class="editorial-section__actions"
        :class="`editorial-section__actions--align-${content.ctaAlign}`"
      >
        <AtomButton
          v-bind="edit('ctaLabel')"
          :variant="content.ctaVariant"
          :negative="isOnDark"
          :href="content.ctaUrl || undefined"
          :target="normalizeLinkTarget(content.ctaTarget)"
          class="editorial-section__cta"
        >
          <span>{{ ctaText }}</span>
          <AtomIcon v-if="content.ctaIcon" :name="content.ctaIcon" :size="16" aria-hidden="true" />
        </AtomButton>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, type CSSProperties } from 'vue';
import AtomButton from '../../../atoms/AtomButton.vue';
import AtomEyebrow from '../../../atoms/AtomEyebrow.vue';
import AtomHeading from '../../../atoms/AtomHeading.vue';
import AtomIcon from '../../../atoms/AtomIcon.vue';
import AtomText from '../../../atoms/AtomText.vue';
import { DARK_TEXT_BACKGROUND_TOKENS } from '../../../editor-beta/EditorBrandColor/brandColors';
import { useEditTarget } from '../../../../core/editFocus';
import { imageFocusProfilesStyle } from '../../../../helpers/imageFocus';
import { normalizeLinkTarget } from '../../../../helpers/linkTarget';
import { sanitizeRichHtml } from '../../../../helpers/sanitizeRichHtml';
import {
  normalizeEditorialSectionData,
  type EditorialSectionData,
} from './shared/types';

const props = defineProps<{ data?: Partial<EditorialSectionData> }>();

const edit = useEditTarget();
const content = computed(() => normalizeEditorialSectionData(props.data));
const safeBody = computed(() => sanitizeRichHtml(content.value.body));
const ctaText = computed(() => content.value.ctaLabel.trim());
const imageFocusStyle = computed(() => imageFocusProfilesStyle(content.value.imageFocusProfiles));

const effectiveBaseBgToken = computed(() => {
  if (
    content.value.showBackgroundImage &&
    (content.value.overlayBlendMode === 'multiply' || !content.value.backgroundImage)
  ) {
    return content.value.overlayColorToken;
  }
  return content.value.backgroundToken;
});

const surfaceContrastToken = computed(() =>
  content.value.showBackgroundImage
    ? content.value.overlayColorToken
    : content.value.backgroundToken,
);

const isOnDark = computed(() => !DARK_TEXT_BACKGROUND_TOKENS.has(surfaceContrastToken.value));

const backgroundMediaStyle = computed<CSSProperties>(() => {
  const focus = imageFocusProfilesStyle(content.value.backgroundImageFocusProfiles);
  if (content.value.overlayBlendMode === 'multiply') {
    return {
      ...focus,
      mixBlendMode: 'multiply',
      opacity: (100 - content.value.overlayOpacity) / 100,
    };
  }
  return focus;
});
</script>
