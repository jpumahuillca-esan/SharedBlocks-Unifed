<template>
  <div class="faculty-highlight-editor">
    <!-- 1. Apariencia -->
    <div class="fh-editor__section">
      <button type="button" class="fh-editor__toggle" @click="toggleSection('appearance')">
        <span>Apariencia y líneas</span>
        <i :class="['las', openSection === 'appearance' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'appearance'" class="fh-editor__body">
        <div class="mb-2" data-edit-target="backgroundVariant">
          <label class="form-label small fw-semibold mb-1">Fondo de la sección</label>
          <select v-model="localData.backgroundVariant" class="form-select form-select-sm">
            <option value="light">Gris claro (por defecto)</option>
            <option value="default">Blanco</option>
          </select>
        </div>

        <div class="form-check form-switch">
          <input id="fh-title-rule" v-model="localData.showTitleRule" type="checkbox" class="form-check-input" />
          <label for="fh-title-rule" class="form-check-label small">Línea roja bajo el título</label>
        </div>
      </div>
    </div>

    <!-- 2. Encabezado -->
    <div class="fh-editor__section">
      <button type="button" class="fh-editor__toggle" @click="toggleSection('header')">
        <span>Encabezado</span>
        <i :class="['las', openSection === 'header' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'header'" class="fh-editor__body">
        <EditorText
          v-model="localData.eyebrow"
          data-edit-target="eyebrow"
          class="mb-2"
          label="Eyebrow (opcional)"
        />

        <EditorText
          v-model="localData.title"
          data-edit-target="title"
          label="Título"
          placeholder="Docentes"
        />
      </div>
    </div>

    <!-- 3. Tarjeta oscura del docente -->
    <div class="fh-editor__section">
      <button type="button" class="fh-editor__toggle" @click="toggleSection('card')">
        <span>Tarjeta del docente</span>
        <i :class="['las', openSection === 'card' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'card'" class="fh-editor__body">
        <div class="form-check form-switch mb-2">
          <input id="fh-show-image" v-model="localData.showImage" type="checkbox" class="form-check-input" />
          <label for="fh-show-image" class="form-check-label small fw-semibold">Mostrar espacio de foto</label>
        </div>

        <EditorImage
          v-if="localData.showImage"
          v-model="localData.image"
          v-model:alt="localData.imageAlt"
          data-edit-target="image"
          alt-edit-target="imageAlt"
          label="Foto del docente"
          noun="foto"
          alt-label="Texto alternativo"
          :focus-values="localData.imageFocusProfiles"
          :focus-modes="imageFocusModes"
          focus-crop-preview
          :focus-sliders="false"
          class="mb-3"
          @select="emit('select-image', { item: localData, field: 'image' })"
          @update:focus-values="saveImageFocusProfiles(localData, $event)"
          @remove="resetImageExtras"
        />

        <EditorTextarea
          v-model="localData.quote"
          data-edit-target="quote"
          class="mb-2"
          label="Cita destacada (opcional)"
          :rows="3"
        />

        <EditorText
          v-model="localData.name"
          data-edit-target="name"
          class="mb-2"
          label="Nombre del docente"
          placeholder="Jose Antonio Robles"
        />

        <EditorText
          v-model="localData.role"
          data-edit-target="role"
          class="mb-3"
          label="Cargo / especialidad (opcional)"
          placeholder="Coordinador académico del programa"
        />

        <hr class="my-2" />

        <EditorText
          v-model="localData.profileLabel"
          data-edit-target="profileLabel"
          class="mb-2"
          label="Enlace de perfil (opcional)"
          placeholder="Perfil del docente"
        />

        <template v-if="localData.profileLabel">
          <EditorUrl
            v-model="localData.profileUrl"
            v-model:target="localData.profileTarget"
            :sections="availableSections"
            class="mb-2"
            label="URL del perfil"
          />

          <div class="form-check form-switch">
            <input id="fh-profile-icon" v-model="localData.showProfileIcon" type="checkbox" class="form-check-input" />
            <label for="fh-profile-icon" class="form-check-label small">Mostrar flecha derecha</label>
          </div>
        </template>
      </div>
    </div>

    <!-- 4. Botón inferior -->
    <div class="fh-editor__section">
      <button type="button" class="fh-editor__toggle" @click="toggleSection('cta')">
        <span>Botón inferior</span>
        <i :class="['las', openSection === 'cta' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'cta'" class="fh-editor__body">
        <EditorText
          v-model="localData.ctaLabel"
          data-edit-target="ctaLabel"
          class="mb-2"
          label="Texto del botón (opcional)"
          placeholder="Conoce a los docentes"
        />

        <EditorUrl
          v-if="localData.ctaLabel"
          v-model="localData.ctaUrl"
          v-model:target="localData.ctaTarget"
          :sections="availableSections"
          label="Destino del botón"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { inject, ref, watch } from 'vue';
import EditorImage from '../../../editor-beta/EditorImage/EditorImage.vue';
import EditorText from '../../../editor-beta/EditorText/EditorText.vue';
import EditorTextarea from '../../../editor-beta/EditorTextarea/EditorTextarea.vue';
import EditorUrl from '../../../editor-beta/EditorUrl/EditorUrl.vue';
import { EDIT_FOCUS_KEY } from '../../../../core/editFocus';
import {
  createImageFocusModes,
  normalizeImageFocusProfiles,
  saveImageFocusProfiles,
} from '../../../../helpers/imageFocus';
import {
  normalizeFacultyHighlightCardData,
  type FacultyHighlightCardData,
} from './shared/types';

type SectionKey = 'appearance' | 'header' | 'card' | 'cta';

const props = defineProps<{
  modelValue?: Partial<FacultyHighlightCardData>;
  availableSections?: Array<{ id: string; title?: string }>;
}>();

const emit = defineEmits<{
  (event: 'update:modelValue', value: FacultyHighlightCardData): void;
  (event: 'select-image', payload: { item: any; field: string }): void;
}>();

const localData = ref(normalizeFacultyHighlightCardData(props.modelValue));
const openSection = ref<SectionKey | null>('card');
const imageFocusModes = createImageFocusModes({
  web: '15 / 16',
  tablet: '15 / 16',
  mobile: '1 / 1',
});
const editFocus = inject(EDIT_FOCUS_KEY, null);

const toggleSection = (key: SectionKey) => {
  openSection.value = openSection.value === key ? null : key;
};

const resetImageExtras = () => {
  localData.value.imageAlt = '';
  localData.value.imageFocusX = 50;
  localData.value.imageFocusY = 50;
  localData.value.imageFocusProfiles = normalizeImageFocusProfiles(undefined, 50, 50);
};

watch(
  () => editFocus?.value,
  (req) => {
    if (!req?.path) return;
    if (req.path === 'backgroundVariant') {
      openSection.value = 'appearance';
    } else if (['eyebrow', 'title'].includes(req.path)) {
      openSection.value = 'header';
    } else if (['image', 'imageAlt', 'quote', 'name', 'role', 'profileLabel'].includes(req.path)) {
      openSection.value = 'card';
    } else if (req.path === 'ctaLabel') {
      openSection.value = 'cta';
    }
  },
  { immediate: true },
);

watch(
  () => props.modelValue,
  (value) => {
    const next = normalizeFacultyHighlightCardData(value);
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
.faculty-highlight-editor { display: flex; flex-direction: column; gap: 8px; }
.fh-editor__section { border: 1px solid #dee2e6; border-radius: 6px; background: #fff; overflow: hidden; }
.fh-editor__toggle {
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
.fh-editor__toggle:hover { background: #eef1f4; }
.fh-editor__body { padding: 12px; border-top: 1px solid #dee2e6; }
</style>
