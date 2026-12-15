<template>
  <section
    :class="['program-target-section', `program-target-section--${content.backgroundVariant}`]"
    v-bind="edit('backgroundVariant')"
  >
    <div class="program-target__container">
      <header
        v-if="content.eyebrow || content.title"
        class="program-target__header"
      >
        <AtomEyebrow
          v-if="content.eyebrow"
          v-bind="edit('eyebrow')"
          as="p"
          variant="brand"
          class="program-target__eyebrow"
        >
          {{ content.eyebrow }}
        </AtomEyebrow>

        <AtomHeading
          v-if="content.title"
          v-bind="edit('title')"
          :level="2"
          size="h2"
          weight="semibold"
          class="program-target__title"
        >
          {{ content.title }}
        </AtomHeading>

        <span
          v-if="content.title && content.showTitleRule"
          class="program-target__rule"
          aria-hidden="true"
        ></span>
      </header>

      <div
        v-if="safeCardText || content.cardNote || content.showCardMedia"
        class="program-target__card"
      >
        <div
          v-if="safeCardText || content.cardNote"
          class="program-target__card-body"
        >
          <div
            v-if="safeCardText"
            v-bind="edit('cardText')"
            class="program-target__card-text"
            v-html="safeCardText"
          ></div>

          <AtomText
            v-if="content.cardNote"
            v-bind="edit('cardNote')"
            as="p"
            size="body-sm"
            weight="regular"
            class="program-target__card-note"
          >
            {{ content.cardNote }}
          </AtomText>
        </div>

        <div
          v-if="content.showCardMedia"
          class="program-target__media"
          v-bind="edit('cardImage')"
        >
          <img
            v-if="content.cardImage"
            :src="content.cardImage"
            :alt="content.cardImageAlt || content.title || 'Imagen del programa'"
            class="program-target__img image-focus-responsive"
            :style="imageFocusProfilesStyle(content.cardImageFocusProfiles, content.cardImageFocusX, content.cardImageFocusY)"
            loading="lazy"
            decoding="async"
          />
          <div
            v-else
            class="program-target__placeholder"
            aria-label="Espacio reservado para imagen"
          >
            <AtomIcon name="image" :size="28" aria-hidden="true" />
            <AtomText size="body-sm" weight="medium" color="secondary">
              Lienzo para imagen
            </AtomText>
          </div>
        </div>
      </div>

      <div
        v-if="content.tableTitle || content.rows.length"
        class="program-target__info"
      >
        <AtomHeading
          v-if="content.tableTitle"
          v-bind="edit('tableTitle')"
          :level="3"
          size="h4"
          weight="semibold"
          class="program-target__table-title"
        >
          {{ content.tableTitle }}
        </AtomHeading>

        <dl v-if="content.rows.length" class="program-target__table">
          <div
            v-for="(row, index) in content.rows"
            :key="row.id"
            v-bind="edit(`rows.${index}`)"
            class="program-target__row"
          >
            <dt v-if="row.label" v-bind="edit('.label')" class="program-target__row-label">
              {{ row.label }}
            </dt>

            <dd class="program-target__row-content">
              <p v-if="row.value" v-bind="edit('.value')" class="program-target__row-value">
                {{ row.value }}
              </p>

              <AtomButton
                v-if="row.linkLabel"
                v-bind="edit('.linkLabel')"
                variant="link"
                :href="row.linkUrl || undefined"
                :target="normalizeLinkTarget(row.linkTarget)"
                class="program-target__row-link"
              >
                <span>{{ row.linkLabel }}</span>
                <AtomIcon v-if="row.showLinkIcon" name="arrow-right" :size="16" aria-hidden="true" />
              </AtomButton>
            </dd>
          </div>
        </dl>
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
import { sanitizeRichHtml } from '../../../../helpers/sanitizeRichHtml';
import {
  normalizeProgramTargetAudienceData,
  type ProgramTargetAudienceData,
} from './shared/types';

const props = defineProps<{ data?: Partial<ProgramTargetAudienceData> }>();

const edit = useEditTarget();
const content = computed(() => normalizeProgramTargetAudienceData(props.data));
const safeCardText = computed(() => sanitizeRichHtml(content.value.cardText));
</script>
