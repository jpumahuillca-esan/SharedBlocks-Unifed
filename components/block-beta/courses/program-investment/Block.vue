<template>
  <section
    :class="['program-investment-section', `program-investment-section--${content.backgroundVariant}`]"
    v-bind="edit('backgroundVariant')"
  >
    <div class="program-investment__container">
      <header
        v-if="content.eyebrow || content.title"
        class="program-investment__header"
      >
        <AtomEyebrow
          v-if="content.eyebrow"
          v-bind="edit('eyebrow')"
          as="p"
          variant="brand"
          class="program-investment__eyebrow"
        >
          {{ content.eyebrow }}
        </AtomEyebrow>

        <AtomHeading
          v-if="content.title"
          v-bind="edit('title')"
          :level="2"
          size="h2"
          weight="semibold"
          class="program-investment__title"
        >
          {{ content.title }}
        </AtomHeading>

        <span
          v-if="content.title && content.showTitleRule"
          class="program-investment__rule"
          aria-hidden="true"
        ></span>
      </header>

      <!-- Fila 1: Financiamiento + Valor del Programa -->
      <div v-if="hasInvestmentSection" class="program-investment__row">
        <div
          v-if="content.financingTitle || safeFinancingContent"
          class="program-investment__col"
        >
          <AtomHeading
            v-if="content.financingTitle"
            v-bind="edit('financingTitle')"
            :level="3"
            size="h4"
            weight="semibold"
            class="program-investment__col-title"
          >
            {{ content.financingTitle }}
          </AtomHeading>

          <div
            v-if="safeFinancingContent"
            v-bind="edit('financingContent')"
            class="program-investment__rich program-investment__rich--primary"
            v-html="safeFinancingContent"
          ></div>
        </div>

        <div
          v-if="content.priceTitle || content.priceAmount || content.priceNote"
          class="program-investment__col"
        >
          <AtomHeading
            v-if="content.priceTitle"
            v-bind="edit('priceTitle')"
            :level="3"
            size="h4"
            weight="semibold"
            class="program-investment__col-title"
          >
            {{ content.priceTitle }}
          </AtomHeading>

          <div v-if="content.priceAmount || content.priceNote" class="program-investment__price-wrap">
            <AtomHeading
              v-if="content.priceAmount"
              v-bind="edit('priceAmount')"
              as="p"
              size="h2"
              weight="semibold"
              class="program-investment__price-amount"
            >
              {{ content.priceAmount }}
            </AtomHeading>

            <AtomText
              v-if="content.priceNote"
              v-bind="edit('priceNote')"
              as="p"
              size="body"
              weight="regular"
              class="program-investment__price-note"
            >
              {{ content.priceNote }}
            </AtomText>
          </div>
        </div>
      </div>

      <div
        v-if="content.showDividers && hasInvestmentSection && hasAdmissionSection"
        class="program-investment__divider"
        aria-hidden="true"
      ></div>

      <!-- Fila 2: Admisión + Proceso de admisión -->
      <div v-if="hasAdmissionSection" class="program-investment__row">
        <div
          v-if="content.admissionTitle || safeAdmissionContent || content.admissionLinkLabel"
          class="program-investment__col"
        >
          <AtomHeading
            v-if="content.admissionTitle"
            v-bind="edit('admissionTitle')"
            :level="3"
            size="h4"
            weight="semibold"
            class="program-investment__col-title"
          >
            {{ content.admissionTitle }}
          </AtomHeading>

          <div v-if="safeAdmissionContent || content.admissionLinkLabel" class="program-investment__admission-body">
            <div
              v-if="safeAdmissionContent"
              v-bind="edit('admissionContent')"
              class="program-investment__rich program-investment__rich--primary"
              v-html="safeAdmissionContent"
            ></div>

            <AtomButton
              v-if="content.admissionLinkLabel"
              v-bind="edit('admissionLinkLabel')"
              variant="link"
              :href="content.admissionLinkUrl || undefined"
              :target="normalizeLinkTarget(content.admissionLinkTarget)"
              class="program-investment__link"
            >
              <span>{{ content.admissionLinkLabel }}</span>
              <AtomIcon v-if="content.admissionShowLinkIcon" name="arrow-right" :size="16" aria-hidden="true" />
            </AtomButton>
          </div>
        </div>

        <div
          v-if="content.processTitle || safeProcessContent"
          class="program-investment__col"
        >
          <AtomHeading
            v-if="content.processTitle"
            v-bind="edit('processTitle')"
            :level="3"
            size="h4"
            weight="semibold"
            class="program-investment__col-title"
          >
            {{ content.processTitle }}
          </AtomHeading>

          <div
            v-if="safeProcessContent"
            v-bind="edit('processContent')"
            class="program-investment__rich program-investment__rich--secondary"
            v-html="safeProcessContent"
          ></div>
        </div>
      </div>

      <div
        v-if="content.showDividers && hasDiscountsSection && (hasInvestmentSection || hasAdmissionSection)"
        class="program-investment__divider"
        aria-hidden="true"
      ></div>

      <!-- Bloque 3: Descuentos y convenios -->
      <div v-if="hasDiscountsSection" class="program-investment__discounts">
        <AtomHeading
          v-if="content.discountsTitle"
          v-bind="edit('discountsTitle')"
          :level="3"
          size="h3"
          weight="semibold"
          class="program-investment__discounts-title"
        >
          {{ content.discountsTitle }}
        </AtomHeading>

        <div
          v-if="safeDiscountsContent"
          v-bind="edit('discountsContent')"
          class="program-investment__rich program-investment__rich--secondary"
          v-html="safeDiscountsContent"
        ></div>

        <AtomText
          v-if="content.discountsNote"
          v-bind="edit('discountsNote')"
          as="p"
          size="body"
          weight="regular"
          class="program-investment__discounts-note"
        >
          {{ content.discountsNote }}
        </AtomText>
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
import { normalizeLinkTarget } from '../../../../helpers/linkTarget';
import { sanitizeRichHtml } from '../../../../helpers/sanitizeRichHtml';
import {
  normalizeProgramInvestmentData,
  type ProgramInvestmentData,
} from './shared/types';

const props = defineProps<{ data?: Partial<ProgramInvestmentData> }>();

const edit = useEditTarget();
const content = computed(() => normalizeProgramInvestmentData(props.data));

const safeFinancingContent = computed(() => sanitizeRichHtml(content.value.financingContent));
const safeAdmissionContent = computed(() => sanitizeRichHtml(content.value.admissionContent));
const safeProcessContent = computed(() => sanitizeRichHtml(content.value.processContent));
const safeDiscountsContent = computed(() => sanitizeRichHtml(content.value.discountsContent));

const hasInvestmentSection = computed(() =>
  Boolean(
    content.value.financingTitle
      || safeFinancingContent.value
      || content.value.priceTitle
      || content.value.priceAmount
      || content.value.priceNote,
  ),
);

const hasAdmissionSection = computed(() =>
  Boolean(
    content.value.admissionTitle
      || safeAdmissionContent.value
      || content.value.admissionLinkLabel
      || content.value.processTitle
      || safeProcessContent.value,
  ),
);

const hasDiscountsSection = computed(() =>
  Boolean(
    content.value.discountsTitle
      || safeDiscountsContent.value
      || content.value.discountsNote,
  ),
);
</script>
