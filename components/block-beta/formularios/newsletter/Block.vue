<template>
  <section class="newsletter-section">
    <img
      v-if="content.backgroundImage"
      :src="content.backgroundImage"
      :alt="content.backgroundImageAlt"
      class="newsletter-section__bg image-focus-responsive"
      :style="imageFocusProfilesStyle(content.imageFocusProfiles, content.imageFocusX, content.imageFocusY)"
      aria-hidden="true"
      loading="lazy"
      decoding="async"
    />

    <div class="newsletter-section__container">
      <div class="newsletter-section__content">
        <header
          v-if="content.title || content.subtitle"
          class="newsletter-section__header"
        >
          <AtomHeading
            v-if="content.title"
            v-bind="edit('title')"
            :level="2"
            size="h2"
            weight="semibold"
            class="newsletter-section__title"
          >
            {{ content.title }}
          </AtomHeading>

          <AtomText
            v-if="content.subtitle"
            v-bind="edit('subtitle')"
            size="body-lg"
            weight="regular"
            color="inverse"
            class="newsletter-section__subtitle"
          >
            {{ content.subtitle }}
          </AtomText>
        </header>

        <form class="newsletter-section__form" novalidate @submit.prevent="handleSubmit">
          <div class="newsletter-section__fields">
            <AtomFormSelect
              v-model="selectedInterest"
              :options="selectOptions"
              :placeholder="content.selectPlaceholder"
              :state="fieldError && !selectedInterest ? 'error' : undefined"
              aria-label="Área de interés"
            />

            <AtomFormInput
              v-model="email"
              type="email"
              :placeholder="content.emailPlaceholder"
              :state="fieldError && !isValidEmail ? 'error' : undefined"
              required
              aria-label="Correo electrónico"
            />
          </div>

          <div class="newsletter-section__checks">
            <AtomFormCheck
              v-model="acceptedPrivacy"
              size="sm"
              multiline
              required
              class="newsletter-section__check"
            >
              <span v-bind="edit('privacyLabel')">{{ content.privacyLabel }}</span>
            </AtomFormCheck>

            <AtomFormCheck
              v-if="content.marketingLabel"
              v-model="acceptedMarketing"
              size="sm"
              multiline
              class="newsletter-section__check"
            >
              <span v-bind="edit('marketingLabel')">{{ content.marketingLabel }}</span>
            </AtomFormCheck>
          </div>

          <AtomText
            v-if="feedbackMessage"
            size="body-sm"
            class="newsletter-section__feedback"
            :class="isSubmitted ? 'is-success' : 'is-error'"
            role="status"
          >
            {{ feedbackMessage }}
          </AtomText>

          <div class="newsletter-section__actions">
            <AtomButton
              v-bind="edit('submitLabel')"
              type="submit"
              variant="primary"
            >
              {{ content.submitLabel || 'Suscribirme' }}
            </AtomButton>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import AtomButton from '../../../atoms/AtomButton.vue';
import AtomFormCheck from '../../../atoms/AtomFormCheck.vue';
import AtomFormInput from '../../../atoms/AtomFormInput.vue';
import AtomFormSelect from '../../../atoms/AtomFormSelect.vue';
import AtomHeading from '../../../atoms/AtomHeading.vue';
import AtomText from '../../../atoms/AtomText.vue';
import { useEditTarget } from '../../../../core/editFocus';
import { imageFocusProfilesStyle } from '../../../../helpers/imageFocus';
import {
  normalizeNewsletterSectionData,
  type NewsletterSectionData,
} from './shared/types';

const props = defineProps<{ data?: Partial<NewsletterSectionData> }>();

const edit = useEditTarget();
const content = computed(() => normalizeNewsletterSectionData(props.data));

const selectedInterest = ref('');
const email = ref('');
const acceptedPrivacy = ref(false);
const acceptedMarketing = ref(false);
const fieldError = ref(false);
const isSubmitted = ref(false);
const feedbackMessage = ref('');

const selectOptions = computed(() =>
  content.value.interests
    .filter((item) => item.label.trim().length > 0)
    .map((item) => ({ value: item.value, label: item.label })),
);

const isValidEmail = computed(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()));

const handleSubmit = () => {
  fieldError.value = false;
  isSubmitted.value = false;

  if (!isValidEmail.value) {
    fieldError.value = true;
    feedbackMessage.value = 'Ingresa un correo electrónico válido.';
    return;
  }

  if (!acceptedPrivacy.value) {
    fieldError.value = true;
    feedbackMessage.value = 'Debes aceptar las condiciones de tratamiento de datos personales.';
    return;
  }

  isSubmitted.value = true;
  feedbackMessage.value = content.value.successMessage;
};
</script>
