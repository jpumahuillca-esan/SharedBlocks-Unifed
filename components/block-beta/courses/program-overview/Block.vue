<template>
  <section
    :class="['program-overview-section', `program-overview-section--${content.backgroundVariant}`]"
    v-bind="edit('backgroundVariant')"
  >
    <div class="program-overview__container">
      <!-- Parte 1: Sobre el programa -->
      <div
        v-if="content.title || content.intro || (content.showTable && content.rows.length) || (content.showActions && (content.primaryCtaLabel || content.secondaryCtaLabel))"
        class="program-overview__about"
      >
        <header v-if="content.title" class="program-overview__header">
          <AtomHeading
            v-bind="edit('title')"
            :level="2"
            size="h2"
            weight="semibold"
            class="program-overview__title"
          >
            {{ content.title }}
          </AtomHeading>
          <span v-if="content.showTitleRule" class="program-overview__rule" aria-hidden="true"></span>
        </header>

        <AtomText
          v-if="content.intro"
          v-bind="edit('intro')"
          size="body-lg"
          weight="regular"
          class="program-overview__intro"
        >
          {{ content.intro }}
        </AtomText>

        <dl v-if="content.showTable && content.rows.length" class="program-overview__table">
          <div
            v-for="(row, index) in content.rows"
            :key="row.id"
            v-bind="edit(`rows.${index}`)"
            class="program-overview__row"
          >
            <dt v-bind="edit('.label')" class="program-overview__row-label">
              {{ row.label }}
            </dt>
            <dd v-bind="edit('.value')" class="program-overview__row-value">
              {{ row.value }}
            </dd>
          </div>
        </dl>

        <div
          v-if="content.showActions && (content.primaryCtaLabel || content.secondaryCtaLabel)"
          class="program-overview__actions"
        >
          <AtomButton
            v-if="content.primaryCtaLabel"
            v-bind="edit('primaryCtaLabel')"
            variant="secondary"
            :href="content.primaryCtaUrl || undefined"
            :target="normalizeLinkTarget(content.primaryCtaTarget)"
          >
            {{ content.primaryCtaLabel }}
          </AtomButton>

          <AtomButton
            v-if="content.secondaryCtaLabel"
            v-bind="edit('secondaryCtaLabel')"
            variant="link"
            :href="content.secondaryCtaUrl || undefined"
            :target="normalizeLinkTarget(content.secondaryCtaTarget)"
          >
            {{ content.secondaryCtaLabel }}
            <AtomIcon name="download" :size="16" aria-hidden="true" />
          </AtomButton>
        </div>
      </div>

      <!-- Parte 2: Mosaico de beneficios -->
      <div
        v-if="content.benefitsTitle || content.mosaicCells.length || safeMosaicFootnote"
        class="program-overview__benefits"
      >
        <span v-if="content.showBenefitsDivider" class="program-overview__divider" aria-hidden="true"></span>

        <AtomHeading
          v-if="content.benefitsTitle"
          v-bind="edit('benefitsTitle')"
          :level="3"
          size="h3"
          weight="semibold"
          class="program-overview__benefits-title"
        >
          {{ content.benefitsTitle }}
        </AtomHeading>

        <div v-if="content.mosaicCells.length" class="program-overview__mosaic">
          <div
            v-for="(cell, index) in content.mosaicCells"
            :key="cell.id"
            v-bind="edit(`mosaicCells.${index}`)"
            class="program-overview__cell"
            :class="`program-overview__cell--${cell.type}`"
            :style="cell.type === 'card' ? cellStyle(cell.bgColorToken) : undefined"
          >
            <template v-if="cell.type === 'image'">
              <img
                v-if="cell.image"
                :src="cell.image"
                :alt="cell.imageAlt"
                class="program-overview__cell-img image-focus-responsive"
                :style="imageFocusProfilesStyle(cell.imageFocusProfiles, cell.imageFocusX, cell.imageFocusY)"
                loading="lazy"
                decoding="async"
              />
              <div
                v-else
                class="program-overview__cell-placeholder"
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
                :name="cell.icon"
                :size="40"
                class="program-overview__cell-icon"
                aria-hidden="true"
              />

              <AtomHeading
                v-if="cell.title"
                v-bind="edit('.title')"
                :level="4"
                size="h6"
                weight="bold"
                class="program-overview__cell-title"
              >
                {{ cell.title }}
              </AtomHeading>

              <AtomText
                v-if="cell.description"
                v-bind="edit('.description')"
                size="body"
                weight="regular"
                class="program-overview__cell-desc"
              >
                {{ cell.description }}
              </AtomText>
            </template>
          </div>
        </div>

        <div
          v-if="safeMosaicFootnote"
          class="program-overview__footnote"
          v-html="safeMosaicFootnote"
          v-bind="edit('mosaicFootnote')"
        ></div>
      </div>

      <!-- Parte 3: Reconocimientos -->
      <div
        v-if="content.recognitionsTitle || content.recognitions.length"
        class="program-overview__recognitions"
      >
        <span v-if="content.showRecognitionsDivider" class="program-overview__divider" aria-hidden="true"></span>

        <header v-if="content.recognitionsTitle" class="program-overview__rec-header">
          <AtomHeading
            v-bind="edit('recognitionsTitle')"
            :level="3"
            size="h4"
            weight="semibold"
            class="program-overview__rec-title"
          >
            {{ content.recognitionsTitle }}
          </AtomHeading>
          <span v-if="content.showRecognitionsRule" class="program-overview__rule" aria-hidden="true"></span>
        </header>

        <div v-if="content.recognitions.length" class="program-overview__logos">
          <div
            v-for="(logo, index) in content.recognitions"
            :key="logo.id"
            v-bind="edit(`recognitions.${index}`)"
            class="program-overview__logo-slot"
          >
            <img
              v-if="logo.image"
              :src="logo.image"
              :alt="logo.imageAlt"
              class="program-overview__logo-img"
              loading="lazy"
              decoding="async"
            />
            <div v-else class="program-overview__logo-placeholder">
              <AtomIcon name="award" :size="20" aria-hidden="true" />
              <span>{{ logo.imageAlt || 'Logo' }}</span>
            </div>
          </div>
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
import { resolveBrandContentToken } from '../../../editor-beta/EditorBrandColor/brandColors';
import { useEditTarget } from '../../../../core/editFocus';
import { imageFocusProfilesStyle } from '../../../../helpers/imageFocus';
import { normalizeLinkTarget } from '../../../../helpers/linkTarget';
import { sanitizeRichHtml } from '../../../../helpers/sanitizeRichHtml';
import {
  normalizeProgramOverviewData,
  type ProgramOverviewData,
} from './shared/types';

const props = defineProps<{ data?: Partial<ProgramOverviewData> }>();

const edit = useEditTarget();
const content = computed(() => normalizeProgramOverviewData(props.data));
const safeMosaicFootnote = computed(() => sanitizeRichHtml(content.value.mosaicFootnote));

const LIGHT_CELL_TOKENS = new Set([
  '--ds-color-background-default',
  '--ds-color-background-light',
  '--ds-color-white',
  '--ds-color-gsb-ee',
]);

const cellStyle = (rawToken: string) => {
  const token = rawToken || '--ds-color-surface-primary';
  const textToken = LIGHT_CELL_TOKENS.has(token)
    ? '--ds-color-gsb-mba-primary'
    : resolveBrandContentToken(token);

  return {
    '--po-cell-bg': `var(${token})`,
    '--po-cell-color': `var(${textToken})`,
  };
};
</script>
