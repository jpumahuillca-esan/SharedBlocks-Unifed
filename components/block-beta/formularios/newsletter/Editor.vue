<template>
  <div class="newsletter-section-editor">
    <h6 class="fw-bold small text-uppercase mb-2">Encabezado</h6>

    <EditorText
      v-model="localData.title"
      data-edit-target="title"
      class="mb-2"
      label="Título"
      placeholder="Conexión ESAN, en tu correo"
    />

    <EditorTextarea
      v-model="localData.subtitle"
      data-edit-target="subtitle"
      class="mb-3"
      label="Subtítulo"
      :rows="2"
    />

    <hr />

    <h6 class="fw-bold small text-uppercase mb-1">Imagen de fondo (opcional)</h6>
    <p class="nl-hint">
      Se integra con mezcla suave sobre el fondo oscuro institucional.
    </p>

    <EditorImage
      v-model="localData.backgroundImage"
      v-model:alt="localData.backgroundImageAlt"
      :focus-values="localData.imageFocusProfiles"
      :focus-modes="bgFocusModes"
      data-edit-target="backgroundImage"
      alt-edit-target="backgroundImageAlt"
      alt-only-with-image
      alt-label="Texto alternativo"
      focus-ratio="16 / 4"
      :focus-height="110"
      focus-crop-preview
      label=""
      class="mb-3"
      @select="selectImage"
      @update:focus-values="saveImageFocusProfiles(localData, $event)"
      @remove="resetImageExtras"
    />

    <hr />

    <h6 class="fw-bold small text-uppercase mb-2">Formulario y Legales</h6>

    <EditorText
      v-model="localData.selectPlaceholder"
      class="mb-2"
      label="Placeholder del selector"
      placeholder="Área de interés"
    />

    <EditorText
      v-model="localData.emailPlaceholder"
      class="mb-2"
      label="Placeholder del correo"
      placeholder="Ingrese su email"
    />

    <EditorTextarea
      v-model="localData.privacyLabel"
      data-edit-target="privacyLabel"
      class="mb-2"
      label="Texto obligatorio de privacidad"
      :rows="2"
    />

    <EditorTextarea
      v-model="localData.marketingLabel"
      data-edit-target="marketingLabel"
      class="mb-2"
      label="Texto opcional de publicidad"
      :rows="3"
    />

    <EditorText
      v-model="localData.submitLabel"
      data-edit-target="submitLabel"
      class="mb-2"
      label="Texto del botón"
      placeholder="Suscribirme"
    />

    <EditorText
      v-model="localData.successMessage"
      class="mb-3"
      label="Mensaje de confirmación"
    />

    <hr />

    <div class="d-flex align-items-center justify-content-between mb-2">
      <h6 class="fw-bold small text-uppercase m-0">Áreas de interés</h6>
      <span class="badge bg-secondary">{{ localData.interests.length }}</span>
    </div>

    <div
      v-for="(item, index) in localData.interests"
      :key="item.id"
      class="d-flex align-items-center gap-2 mb-2"
    >
      <div class="flex-grow-1">
        <EditorText
          v-model="item.label"
          placeholder="Nombre del área"
        />
      </div>
      <button
        type="button"
        class="btn btn-sm btn-outline-danger flex-shrink-0"
        title="Quitar área"
        @click="removeInterest(index)"
      >
        <i class="las la-trash"></i>
      </button>
    </div>

    <button type="button" class="btn btn-sm btn-danger w-100 mt-1" @click="addInterest">
      <i class="las la-plus me-1"></i> Agregar área
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import EditorImage from '../../../editor-beta/EditorImage/EditorImage.vue';
import EditorText from '../../../editor-beta/EditorText/EditorText.vue';
import EditorTextarea from '../../../editor-beta/EditorTextarea/EditorTextarea.vue';
import {
  createImageFocusModes,
  normalizeImageFocusProfiles,
  saveImageFocusProfiles,
} from '../../../../helpers/imageFocus';
import {
  createNewsletterInterestOption,
  normalizeNewsletterSectionData,
  type NewsletterSectionData,
} from './shared/types';

const props = defineProps<{
  modelValue?: Partial<NewsletterSectionData>;
  availableSections?: Array<{ id: string; title?: string }>;
}>();

const emit = defineEmits<{
  (event: 'update:modelValue', value: NewsletterSectionData): void;
  (event: 'select-image', payload: { item: any; field: string }): void;
}>();

const localData = ref(normalizeNewsletterSectionData(props.modelValue));

const bgFocusModes = createImageFocusModes({
  web: '16 / 4',
  tablet: '16 / 6',
  mobile: '16 / 9',
});

const selectImage = () => {
  emit('select-image', { item: localData.value, field: 'backgroundImage' });
};

const resetImageExtras = () => {
  localData.value.backgroundImageAlt = '';
  localData.value.imageFocusX = 50;
  localData.value.imageFocusY = 50;
  localData.value.imageFocusProfiles = normalizeImageFocusProfiles();
};

const addInterest = () => {
  localData.value.interests.push(createNewsletterInterestOption());
};

const removeInterest = (index: number) => {
  localData.value.interests.splice(index, 1);
};

watch(
  () => props.modelValue,
  (value) => {
    if (!value) return;
    const normalized = normalizeNewsletterSectionData(value);
    if (JSON.stringify(normalized) === JSON.stringify(localData.value)) return;
    localData.value = normalized;
  },
  { deep: true },
);

watch(
  localData,
  (value) => emit('update:modelValue', JSON.parse(JSON.stringify(value))),
  { deep: true },
);
</script>

<style scoped>
.nl-hint {
  margin: 0 0 8px;
  color: #6b7688;
  font-size: 11.5px;
  line-height: 1.45;
}
</style>
