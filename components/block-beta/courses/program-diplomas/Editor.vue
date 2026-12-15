<template>
  <div class="program-diplomas-editor">
    <!-- 1. Apariencia -->
    <div class="pd-editor__section">
      <button type="button" class="pd-editor__toggle" @click="toggleSection('appearance')">
        <span>Apariencia y líneas</span>
        <i :class="['las', openSection === 'appearance' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'appearance'" class="pd-editor__body">
        <div class="mb-2" data-edit-target="backgroundVariant">
          <label class="form-label small fw-semibold mb-1">Fondo de la sección</label>
          <select v-model="localData.backgroundVariant" class="form-select form-select-sm">
            <option value="dark">Oscuro (por defecto)</option>
            <option value="default">Blanco</option>
            <option value="light">Gris claro</option>
          </select>
        </div>

        <div class="form-check form-switch">
          <input id="pd-title-rule" v-model="localData.showTitleRule" type="checkbox" class="form-check-input" />
          <label for="pd-title-rule" class="form-check-label small">Línea roja bajo el título principal</label>
        </div>
      </div>
    </div>

    <!-- 2. Encabezado -->
    <div class="pd-editor__section">
      <button type="button" class="pd-editor__toggle" @click="toggleSection('header')">
        <span>Encabezado</span>
        <i :class="['las', openSection === 'header' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'header'" class="pd-editor__body">
        <EditorText
          v-model="localData.eyebrow"
          data-edit-target="eyebrow"
          class="mb-2"
          label="Eyebrow (opcional)"
        />

        <EditorText
          v-model="localData.title"
          data-edit-target="title"
          class="mb-2"
          label="Título"
          placeholder="Diplomas: 4 certificaciones"
        />

        <EditorTextarea
          v-model="localData.subtitle"
          data-edit-target="subtitle"
          label="Subtítulo (opcional)"
          :rows="2"
        />
      </div>
    </div>

    <!-- 3. Certificaciones / Columnas -->
    <div class="pd-editor__section">
      <button type="button" class="pd-editor__toggle" @click="toggleSection('items')">
        <span>Certificaciones ({{ localData.items.length }})</span>
        <i :class="['las', openSection === 'items' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'items'" class="pd-editor__body">
        <CardAccordionItem
          v-for="(item, index) in localData.items"
          :key="item.id"
          :edit-key="`items.${index}`"
          :title="item.title || `Certificación ${index + 1}`"
          :index="index"
          :total="localData.items.length"
          :open="openItemIndex === index"
          item-label="Certificación"
          remove-label="Quitar certificación"
          @toggle="openItemIndex = openItemIndex === index ? null : index"
          @move="moveItem(index, $event)"
          @remove="removeItem(index)"
        >
          <EditorText
            v-model="item.title"
            data-edit-target=".title"
            class="mb-2"
            label="Título"
            placeholder="Diploma en PADE Internacional"
          />

          <EditorTextarea
            v-model="item.description"
            data-edit-target=".description"
            label="Descripción"
            :rows="2"
          />
        </CardAccordionItem>

        <button type="button" class="btn btn-sm btn-outline-danger w-100 mt-1" @click="addItem">
          <i class="las la-plus me-1"></i> Agregar certificación
        </button>
      </div>
    </div>

    <!-- 4. Nota inferior -->
    <div class="pd-editor__section">
      <button type="button" class="pd-editor__toggle" @click="toggleSection('footnote')">
        <span>Nota legal / pie de sección</span>
        <i :class="['las', openSection === 'footnote' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'footnote'" class="pd-editor__body">
        <div data-edit-target="footnote">
          <label class="form-label small fw-semibold mb-1">Nota inferior (opcional)</label>
          <QuillEditor
            v-model:content="localData.footnote"
            content-type="html"
            theme="snow"
            :toolbar="toolbar"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { inject, ref, watch } from 'vue';
import { QuillEditor } from '@vueup/vue-quill';
import '@vueup/vue-quill/dist/vue-quill.snow.css';
import CardAccordionItem from '../../events/_shared/CardAccordionItem.vue';
import EditorText from '../../../editor-beta/EditorText/EditorText.vue';
import EditorTextarea from '../../../editor-beta/EditorTextarea/EditorTextarea.vue';
import { EDIT_FOCUS_KEY } from '../../../../core/editFocus';
import {
  createProgramDiplomaItem,
  normalizeProgramDiplomasData,
  type ProgramDiplomasData,
} from './shared/types';

type SectionKey = 'appearance' | 'header' | 'items' | 'footnote';

const props = defineProps<{
  modelValue?: Partial<ProgramDiplomasData>;
}>();

const emit = defineEmits<{
  (event: 'update:modelValue', value: ProgramDiplomasData): void;
}>();

const toolbar = [['bold', 'italic'], ['clean']];
const localData = ref(normalizeProgramDiplomasData(props.modelValue));
const openSection = ref<SectionKey | null>('items');
const openItemIndex = ref<number | null>(0);
const editFocus = inject(EDIT_FOCUS_KEY, null);

const toggleSection = (key: SectionKey) => {
  openSection.value = openSection.value === key ? null : key;
};

const addItem = () => {
  localData.value.items.push(createProgramDiplomaItem());
  openItemIndex.value = localData.value.items.length - 1;
};

const removeItem = (index: number) => {
  localData.value.items.splice(index, 1);
  if (openItemIndex.value === index) openItemIndex.value = null;
  else if (openItemIndex.value !== null && openItemIndex.value > index) openItemIndex.value -= 1;
};

const moveItem = (index: number, delta: -1 | 1) => {
  const target = index + delta;
  if (target < 0 || target >= localData.value.items.length) return;
  const items = localData.value.items;
  [items[index], items[target]] = [items[target], items[index]];
  if (openItemIndex.value === index) openItemIndex.value = target;
  else if (openItemIndex.value === target) openItemIndex.value = index;
};

watch(
  () => editFocus?.value,
  (req) => {
    if (!req?.path) return;
    if (req.path === 'backgroundVariant') {
      openSection.value = 'appearance';
    } else if (['eyebrow', 'title', 'subtitle'].includes(req.path)) {
      openSection.value = 'header';
    } else if (req.path === 'footnote') {
      openSection.value = 'footnote';
    } else if (req.path.startsWith('items')) {
      openSection.value = 'items';
      const match = req.path.match(/^items\.(\d+)/);
      if (match) openItemIndex.value = Number(match[1]);
    }
  },
  { immediate: true },
);

watch(
  () => props.modelValue,
  (value) => {
    const next = normalizeProgramDiplomasData(value);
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
.program-diplomas-editor { display: flex; flex-direction: column; gap: 8px; }
.pd-editor__section { border: 1px solid #dee2e6; border-radius: 6px; background: #fff; overflow: hidden; }
.pd-editor__toggle {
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
.pd-editor__toggle:hover { background: #eef1f4; }
.pd-editor__body { padding: 12px; border-top: 1px solid #dee2e6; }
.program-diplomas-editor :deep(.ql-container) { min-height: 90px; font-size: 14px; }
</style>
