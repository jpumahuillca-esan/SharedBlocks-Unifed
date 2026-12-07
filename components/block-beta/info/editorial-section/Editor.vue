<template>
  <div class="editorial-section-editor">
    <!-- 1. Encabezado -->
    <div class="ed-editor__section">
      <button type="button" class="ed-editor__toggle" @click="toggleSection('header')">
        <span>Encabezado</span>
        <i :class="['las', openSection === 'header' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'header'" class="ed-editor__body">
        <EditorText
          v-model="localData.eyebrow"
          data-edit-target="eyebrow"
          class="mb-2"
          label="Eyebrow (opcional)"
          placeholder="Ej. MBA ESAN"
        />
        <EditorText
          v-model="localData.title"
          data-edit-target="title"
          class="mb-2"
          label="Título"
          placeholder="Flexibilidad"
        />
        <EditorText
          v-model="localData.subtitle"
          data-edit-target="subtitle"
          label="Subtítulo (opcional)"
          placeholder="Con opciones para diseñar tu propio camino"
        />
      </div>
    </div>

    <!-- 2. Imagen (opcional) -->
    <div class="ed-editor__section">
      <button type="button" class="ed-editor__toggle" @click="toggleSection('image')">
        <span>Imagen (opcional)</span>
        <i :class="['las', openSection === 'image' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'image'" class="ed-editor__body">
        <div class="form-check form-switch mb-2">
          <input
            id="editorial-show-image"
            v-model="localData.showImage"
            type="checkbox"
            class="form-check-input"
          />
          <label for="editorial-show-image" class="form-check-label small fw-semibold">
            Mostrar imagen
          </label>
        </div>

        <EditorImage
          v-if="localData.showImage"
          v-model="localData.image"
          v-model:alt="localData.imageAlt"
          label="Imagen destacada"
          noun="imagen"
          alt-label="Texto alternativo"
          alt-placeholder="Descripción breve de la imagen"
          :focus-values="localData.imageFocusProfiles"
          :focus-modes="imageFocusModes"
          focus-crop-preview
          :focus-sliders="false"
          data-edit-target="image"
          alt-edit-target="imageAlt"
          @select="emit('select-image', { item: localData, field: 'image' })"
          @update:focus-values="saveImageFocusProfiles(localData, $event)"
          @remove="resetImageExtras"
        />
      </div>
    </div>

    <!-- 3. Contenido -->
    <div class="ed-editor__section">
      <button type="button" class="ed-editor__toggle" @click="toggleSection('body')">
        <span>Contenido</span>
        <i :class="['las', openSection === 'body' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'body'" class="ed-editor__body" data-edit-target="body">
        <QuillEditor
          v-model:content="localData.body"
          content-type="html"
          theme="snow"
          :toolbar="toolbar"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { inject, ref, watch } from 'vue';
import { QuillEditor } from '@vueup/vue-quill';
import '@vueup/vue-quill/dist/vue-quill.snow.css';
import EditorImage from '../../../editor-beta/EditorImage/EditorImage.vue';
import EditorText from '../../../editor-beta/EditorText/EditorText.vue';
import { EDIT_FOCUS_KEY } from '../../../../core/editFocus';
import {
  createImageFocusModes,
  normalizeImageFocusProfiles,
  saveImageFocusProfiles,
} from '../../../../helpers/imageFocus';
import {
  normalizeEditorialSectionData,
  type EditorialSectionData,
} from './shared/types';

type SectionKey = 'header' | 'image' | 'body';

const props = defineProps<{
  modelValue?: Partial<EditorialSectionData>;
}>();

const emit = defineEmits<{
  (event: 'update:modelValue', value: EditorialSectionData): void;
  (event: 'select-image', payload: { item: any; field: string }): void;
}>();

const toolbar = [['bold', 'italic'], [{ list: 'ordered' }, { list: 'bullet' }], ['clean']];
const localData = ref(normalizeEditorialSectionData(props.modelValue));
const openSection = ref<SectionKey | null>('header');
const imageFocusModes = createImageFocusModes({
  web: '860 / 280',
  tablet: '860 / 280',
  mobile: '328 / 280',
});
const editFocus = inject(EDIT_FOCUS_KEY, null);

const toggleSection = (key: SectionKey) => {
  openSection.value = openSection.value === key ? null : key;
};

const resetImageExtras = () => {
  localData.value.imageAlt = '';
  localData.value.imageFocusProfiles = normalizeImageFocusProfiles(undefined, 50, 50);
};

watch(
  () => editFocus?.value,
  (req) => {
    if (!req?.path) return;
    if (['eyebrow', 'title', 'subtitle'].includes(req.path)) openSection.value = 'header';
    else if (req.path === 'image' || req.path === 'imageAlt') openSection.value = 'image';
    else if (req.path === 'body') openSection.value = 'body';
  },
  { immediate: true },
);

watch(
  () => props.modelValue,
  (value) => {
    const next = normalizeEditorialSectionData(value);
    if (JSON.stringify(next) !== JSON.stringify(localData.value)) {
      localData.value = next;
    }
  },
  { deep: true },
);

watch(
  localData,
  (value) => {
    emit('update:modelValue', JSON.parse(JSON.stringify(value)));
  },
  { deep: true },
);
</script>

<style scoped>
.editorial-section-editor { display: flex; flex-direction: column; gap: 8px; }
.ed-editor__section { border: 1px solid #dee2e6; border-radius: 6px; background: #fff; overflow: hidden; }
.ed-editor__toggle {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 9px 12px;
  border: 0;
  background: #f8f9fa;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  color: #212529;
  cursor: pointer;
}
.ed-editor__toggle:hover { background: #eef1f4; }
.ed-editor__body { padding: 12px; border-top: 1px solid #dee2e6; }
.editorial-section-editor :deep(.ql-container) { min-height: 120px; font-size: 14px; }
</style>
