<template>
  <section
    :class="['benefits-mosaic-section', `benefits-mosaic-section--${content.backgroundVariant}`]"
    v-bind="edit('backgroundVariant')"
  >
    <div class="benefits-mosaic__container">
      <header
        v-if="content.eyebrow || content.title || content.subtitle"
        class="benefits-mosaic__header"
      >
        <AtomEyebrow
          v-if="content.eyebrow"
          v-bind="edit('eyebrow')"
          as="p"
          variant="brand"
          class="benefits-mosaic__eyebrow"
        >
          {{ content.eyebrow }}
        </AtomEyebrow>

        <AtomHeading
          v-if="content.title"
          v-bind="edit('title')"
          :level="2"
          size="h2"
          weight="semibold"
          class="benefits-mosaic__title"
        >
          {{ content.title }}
        </AtomHeading>

        <span
          v-if="content.title && content.showTitleRule"
          class="benefits-mosaic__rule"
          aria-hidden="true"
        ></span>

        <AtomText
          v-if="content.subtitle"
          v-bind="edit('subtitle')"
          size="body-lg"
          weight="regular"
          class="benefits-mosaic__subtitle"
        >
          {{ content.subtitle }}
        </AtomText>
      </header>

      <div v-if="content.cells.length" class="benefits-mosaic__grid">
        <div
          v-for="(cell, index) in content.cells"
          :key="cell.id"
          v-bind="edit(`cells.${index}`)"
          class="benefits-mosaic__cell"
          :class="`benefits-mosaic__cell--${cell.type}`"
          :style="cell.type === 'card' ? cellStyle(cell.bgColorToken) : undefined"
        >
          <template v-if="cell.type === 'image'">
            <img
              v-if="cell.image"
              v-bind="edit('.image')"
              :src="cell.image"
              :alt="cell.imageAlt || content.title || 'Imagen de beneficio'"
              class="benefits-mosaic__cell-img image-focus-responsive"
              :style="imageFocusProfilesStyle(cell.imageFocusProfiles, cell.imageFocusX, cell.imageFocusY)"
              loading="lazy"
              decoding="async"
            />
            <div
              v-else
              v-bind="edit('.image')"
              class="benefits-mosaic__cell-placeholder"
              aria-label="Espacio reservado para imagen"
            >
              <AtomIcon name="image" :size="28" aria-hidden="true" />
              <AtomText size="body-sm" weight="medium" color="secondary">
                Lienzo para imagen
              </AtomText>
            </div>
          </template>

          <template v-else>
            <AtomIcon
              v-if="cell.icon"
              v-bind="edit('.icon')"
              :name="cell.icon"
              :size="44"
              class="benefits-mosaic__cell-icon"
              aria-hidden="true"
            />

            <AtomHeading
              v-if="cell.title"
              v-bind="edit('.title')"
              :level="3"
              size="h5"
              weight="bold"
              class="benefits-mosaic__cell-title"
            >
              {{ cell.title }}
            </AtomHeading>

            <AtomText
              v-if="cell.description"
              v-bind="edit('.description')"
              as="p"
              size="body"
              weight="regular"
              class="benefits-mosaic__cell-desc"
            >
              {{ cell.description }}
            </AtomText>
          </template>
        </div>
      </div>

      <div
        v-if="safeFootnote"
        v-bind="edit('footnote')"
        class="benefits-mosaic__footnote"
        v-html="safeFootnote"
      ></div>

      <div
        v-if="content.ctaLabel"
        class="benefits-mosaic__actions"
        :class="`benefits-mosaic__actions--align-${content.ctaAlign}`"
      >
        <AtomButton
          v-bind="edit('ctaLabel')"
          :variant="content.ctaVariant"
          :href="content.ctaUrl || undefined"
          :target="normalizeLinkTarget(content.ctaTarget)"
          class="benefits-mosaic__cta"
        >
          <span>{{ content.ctaLabel }}</span>
          <AtomIcon v-if="content.ctaIcon" :name="content.ctaIcon" :size="16" aria-hidden="true" />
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
import {
  DARK_TEXT_BACKGROUND_TOKENS,
  resolveBrandContentToken,
} from '../../../editor-beta/EditorBrandColor/brandColors';
import { useEditTarget } from '../../../../core/editFocus';
import { imageFocusProfilesStyle } from '../../../../helpers/imageFocus';
import { normalizeLinkTarget } from '../../../../helpers/linkTarget';
import { sanitizeRichHtml } from '../../../../helpers/sanitizeRichHtml';
import {
  normalizeBenefitsMosaicData,
  type BenefitsMosaicData,
} from './shared/types';

const props = defineProps<{ data?: Partial<BenefitsMosaicData> }>();

const edit = useEditTarget();
const content = computed(() => normalizeBenefitsMosaicData(props.data));
const safeFootnote = computed(() => sanitizeRichHtml(content.value.footnote));

const LIGHT_CELL_TOKENS = new Set([
  '--ds-color-background-default',
  '--ds-color-background-light',
  '--ds-color-white',
  '--ds-color-gsb-ee',
  ...DARK_TEXT_BACKGROUND_TOKENS,
]);

const cellStyle = (rawToken: string) => {
  const token = rawToken || '--ds-color-surface-primary';
  let textToken = '--ds-color-text-inverse';

  if (LIGHT_CELL_TOKENS.has(token)) {
    textToken =
      token === '--ds-color-gsb-ee' || token === '--ds-color-background-default'
        ? '--ds-color-gsb-mba-primary'
        : '--ds-color-text-primary';
  } else if (
    token !== '--ds-color-background-inverse' &&
    token !== '--ds-color-background-dark' &&
    token !== '--ds-color-surface-primary'
  ) {
    textToken = resolveBrandContentToken(token);
  }

  return {
    '--bm-cell-bg': `var(${token})`,
    '--bm-cell-color': `var(${textToken})`,
  };
};
</script>
