<template>
  <div class="program-target-editor">
    <!-- 1. Apariencia -->
    <div class="pt-editor__section">
      <button type="button" class="pt-editor__toggle" @click="toggleSection('appearance')">
        <span>Apariencia y líneas</span>
        <i :class="['las', openSection === 'appearance' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'appearance'" class="pt-editor__body">
        <div class="mb-2" data-edit-target="backgroundVariant">
          <label class="form-label small fw-semibold mb-1">Fondo de la sección</label>
          <select v-model="localData.backgroundVariant" class="form-select form-select-sm">
            <option value="default">Blanco (por defecto)</option>
            <option value="light">Gris claro</option>
          </select>
        </div>

        <div class="form-check form-switch">
          <input id="pt-title-rule" v-model="localData.showTitleRule" type="checkbox" class="form-check-input" />
          <label for="pt-title-rule" class="form-check-label small">Línea roja bajo el título principal</label>
        </div>
      </div>
    </div>

    <!-- 2. Encabezado -->
    <div class="pt-editor__section">
      <button type="button" class="pt-editor__toggle" @click="toggleSection('header')">
        <span>Encabezado</span>
        <i :class="['las', openSection === 'header' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'header'" class="pt-editor__body">
        <EditorText
          v-model="localData.eyebrow"
          data-edit-target="eyebrow"
          class="mb-2"
          label="Eyebrow (opcional)"
          placeholder="Ej. Perfil del participante"
        />

        <EditorText
          v-model="localData.title"
          data-edit-target="title"
          label="Título"
          placeholder="Dirigido a"
        />
      </div>
    </div>

    <!-- 3. Tarjeta destacada (texto + imagen) -->
    <div class="pt-editor__section">
      <button type="button" class="pt-editor__toggle" @click="toggleSection('card')">
        <span>Tarjeta de perfil e imagen</span>
        <i :class="['las', openSection === 'card' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'card'" class="pt-editor__body">
        <div class="mb-2" data-edit-target="cardText">
          <label class="form-label small fw-semibold mb-1">Descripción principal</label>
          <QuillEditor
            v-model:content="localData.cardText"
            content-type="html"
            theme="snow"
            :toolbar="toolbar"
          />
        </div>

        <EditorText
          v-model="localData.cardNote"
          data-edit-target="cardNote"
          class="mb-3"
          label="Nota inferior (opcional)"
          placeholder="(*) Programa sujeto a un proceso de Admisión."
        />

        <div class="form-check form-switch mb-2">
          <input id="pt-show-media" v-model="localData.showCardMedia" type="checkbox" class="form-check-input" />
          <label for="pt-show-media" class="form-check-label small fw-semibold">Mostrar espacio de imagen derecha</label>
        </div>

        <EditorImage
          v-if="localData.showCardMedia"
          v-model="localData.cardImage"
          v-model:alt="localData.cardImageAlt"
          data-edit-target="cardImage"
          alt-edit-target="cardImageAlt"
          label="Imagen lateral"
          noun="imagen"
          alt-label="Texto alternativo"
          :focus-values="localData.cardImageFocusProfiles"
          :focus-modes="imageFocusModes"
          focus-crop-preview
          :focus-sliders="false"
          @select="emit('select-image', { item: localData, field: 'cardImage' })"
          @update:focus-values="saveCardFocusProfiles($event)"
          @remove="resetImageExtras"
        />
      </div>
    </div>

    <!-- 4. Tabla de información -->
    <div class="pt-editor__section">
      <button type="button" class="pt-editor__toggle" @click="toggleSection('table')">
        <span>Información del programa ({{ localData.rows.length }})</span>
        <i :class="['las', openSection === 'table' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'table'" class="pt-editor__body">
        <EditorText
          v-model="localData.tableTitle"
          data-edit-target="tableTitle"
          class="mb-3"
          label="Subtítulo de la tabla (opcional)"
          placeholder="Información del programa"
        />

        <CardAccordionItem
          v-for="(row, index) in localData.rows"
          :key="row.id"
          :edit-key="`rows.${index}`"
          :title="row.label || `Fila ${index + 1}`"
          :index="index"
          :total="localData.rows.length"
          :open="openRowIndex === index"
          item-label="Fila"
          remove-label="Quitar fila"
          @toggle="openRowIndex = openRowIndex === index ? null : index"
          @move="moveRow(index, $event)"
          @remove="removeRow(index)"
        >
          <EditorText
            v-model="row.label"
            data-edit-target=".label"
            class="mb-2"
            label="Etiqueta izquierda"
            placeholder="Inicio:"
          />

          <EditorTextarea
            v-model="row.value"
            data-edit-target=".value"
            class="mb-2"
            label="Valor principal"
            :rows="2"
          />

          <hr class="my-2" />

          <EditorText
            v-model="row.linkLabel"
            data-edit-target=".linkLabel"
            class="mb-2"
            label="Enlace rojo bajo el valor (opcional)"
            placeholder="Ej. Ver requerimientos"
          />

          <template v-if="row.linkLabel">
            <EditorUrl
              v-model="row.linkUrl"
              v-model:target="row.linkTarget"
              :sections="availableSections"
              class="mb-2"
              label="Destino del enlace"
            />

            <div class="form-check form-switch">
              <input :id="`pt-row-icon-${row.id}`" v-model="row.showLinkIcon" type="checkbox" class="form-check-input" />
              <label :for="`pt-row-icon-${row.id}`" class="form-check-label small">Mostrar flecha derecha</label>
            </div>
          </template>
        </CardAccordionItem>

        <button type="button" class="btn btn-sm btn-outline-danger w-100 mt-1" @click="addRow">
          <i class="las la-plus me-1"></i> Agregar fila
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { inject, ref, watch } from 'vue';
import { QuillEditor } from '@vueup/vue-quill';
import '@vueup/vue-quill/dist/vue-quill.snow.css';
import CardAccordionItem from '../../events/_shared/CardAccordionItem.vue';
import EditorImage from '../../../editor-beta/EditorImage/EditorImage.vue';
import EditorText from '../../../editor-beta/EditorText/EditorText.vue';
import EditorTextarea from '../../../editor-beta/EditorTextarea/EditorTextarea.vue';
import EditorUrl from '../../../editor-beta/EditorUrl/EditorUrl.vue';
import { EDIT_FOCUS_KEY } from '../../../../core/editFocus';
import {
  createImageFocusModes,
  normalizeImageFocusProfiles,
} from '../../../../helpers/imageFocus';
import {
  createProgramTargetRow,
  normalizeProgramTargetAudienceData,
  type ProgramTargetAudienceData,
} from './shared/types';

type SectionKey = 'appearance' | 'header' | 'card' | 'table';

const props = defineProps<{
  modelValue?: Partial<ProgramTargetAudienceData>;
  availableSections?: Array<{ id: string; title?: string }>;
}>();

const emit = defineEmits<{
  (event: 'update:modelValue', value: ProgramTargetAudienceData): void;
  (event: 'select-image', payload: { item: any; field: string }): void;
}>();

const toolbar = [['bold', 'italic'], [{ list: 'bullet' }, { list: 'ordered' }], ['clean']];
const localData = ref(normalizeProgramTargetAudienceData(props.modelValue));
const openSection = ref<SectionKey | null>('card');
const openRowIndex = ref<number | null>(0);
const imageFocusModes = createImageFocusModes('400 / 303');
const editFocus = inject(EDIT_FOCUS_KEY, null);

const toggleSection = (key: SectionKey) => {
  openSection.value = openSection.value === key ? null : key;
};

const resetImageExtras = () => {
  localData.value.cardImageAlt = '';
  localData.value.cardImageFocusX = 50;
  localData.value.cardImageFocusY = 50;
  localData.value.cardImageFocusProfiles = normalizeImageFocusProfiles(undefined, 50, 50);
};

const saveCardFocusProfiles = (profiles: unknown) => {
  const normalized = normalizeImageFocusProfiles(
    profiles as Parameters<typeof normalizeImageFocusProfiles>[0],
    localData.value.cardImageFocusX,
    localData.value.cardImageFocusY,
  );
  localData.value.cardImageFocusProfiles = normalized;
  localData.value.cardImageFocusX = normalized.web.x;
  localData.value.cardImageFocusY = normalized.web.y;
};

const addRow = () => {
  localData.value.rows.push(createProgramTargetRow());
  openRowIndex.value = localData.value.rows.length - 1;
};

const removeRow = (index: number) => {
  localData.value.rows.splice(index, 1);
  if (openRowIndex.value === index) openRowIndex.value = null;
  else if (openRowIndex.value !== null && openRowIndex.value > index) openRowIndex.value -= 1;
};

const moveRow = (index: number, delta: -1 | 1) => {
  const target = index + delta;
  if (target < 0 || target >= localData.value.rows.length) return;
  const rows = localData.value.rows;
  [rows[index], rows[target]] = [rows[target], rows[index]];
  if (openRowIndex.value === index) openRowIndex.value = target;
  else if (openRowIndex.value === target) openRowIndex.value = index;
};

watch(
  () => editFocus?.value,
  (req) => {
    if (!req?.path) return;
    if (req.path === 'backgroundVariant') {
      openSection.value = 'appearance';
    } else if (['eyebrow', 'title'].includes(req.path)) {
      openSection.value = 'header';
    } else if (['cardText', 'cardNote', 'cardImage', 'cardImageAlt'].includes(req.path)) {
      openSection.value = 'card';
    } else if (req.path === 'tableTitle' || req.path.startsWith('rows')) {
      openSection.value = 'table';
      const match = req.path.match(/^rows\.(\d+)/);
      if (match) openRowIndex.value = Number(match[1]);
    }
  },
  { immediate: true },
);

watch(
  () => props.modelValue,
  (value) => {
    const next = normalizeProgramTargetAudienceData(value);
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
.program-target-editor { display: flex; flex-direction: column; gap: 8px; }
.pt-editor__section { border: 1px solid #dee2e6; border-radius: 6px; background: #fff; overflow: hidden; }
.pt-editor__toggle {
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
.pt-editor__toggle:hover { background: #eef1f4; }
.pt-editor__body { padding: 12px; border-top: 1px solid #dee2e6; }
.program-target-editor :deep(.ql-container) { min-height: 80px; font-size: 14px; }
</style>
