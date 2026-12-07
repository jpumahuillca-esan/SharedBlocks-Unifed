<template>
  <div class="institutions-grid-editor">
    <!-- 1. Encabezado -->
    <div class="ig-editor__section">
      <button type="button" class="ig-editor__toggle" @click="toggleSection('header')">
        <span>Encabezado</span>
        <i :class="['las', openSection === 'header' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'header'" class="ig-editor__body">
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
          placeholder="Instituciones"
        />
        <EditorTextarea
          v-model="localData.description"
          data-edit-target="description"
          label="Descripción (opcional)"
          :rows="3"
        />
      </div>
    </div>

    <!-- 2. Instituciones -->
    <div class="ig-editor__section">
      <button type="button" class="ig-editor__toggle" @click="toggleSection('items')">
        <span>Instituciones ({{ localData.items.length }})</span>
        <i :class="['las', openSection === 'items' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'items'" class="ig-editor__body">
        <CardAccordionItem
          v-for="(item, index) in localData.items"
          :key="item.id"
          :edit-key="`items.${index}`"
          :title="item.name || `Institución ${index + 1}`"
          :index="index"
          :total="localData.items.length"
          :open="openIndex === index"
          item-label="Institución"
          remove-label="Quitar institución"
          @toggle="openIndex = openIndex === index ? null : index"
          @move="moveItem(index, $event)"
          @remove="removeItem(index)"
        >
          <EditorText
            v-model="item.name"
            data-edit-target=".name"
            class="mb-2"
            label="Nombre de la institución"
          />
          <EditorText
            v-model="item.country"
            data-edit-target=".country"
            class="mb-2"
            label="País"
          />
          <EditorImage
            v-model="item.image"
            v-model:alt="item.imageAlt"
            data-edit-target=".image"
            alt-edit-target=".imageAlt"
            label="Imagen o campus"
            noun="imagen"
            alt-label="Texto alternativo"
            :focus-values="item.imageFocusProfiles"
            :focus-modes="imageFocusModes"
            focus-crop-preview
            :focus-sliders="false"
            @select="emit('select-image', { item, field: 'image' })"
            @update:focus-values="saveImageFocusProfiles(item, $event)"
            @remove="resetItemImageExtras(item)"
          />
        </CardAccordionItem>

        <button type="button" class="btn btn-sm btn-outline-danger w-100 mt-1" @click="addItem">
          <i class="las la-plus me-1"></i> Agregar institución
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { inject, ref, watch } from 'vue';
import CardAccordionItem from '../../events/_shared/CardAccordionItem.vue';
import EditorImage from '../../../editor-beta/EditorImage/EditorImage.vue';
import EditorText from '../../../editor-beta/EditorText/EditorText.vue';
import EditorTextarea from '../../../editor-beta/EditorTextarea/EditorTextarea.vue';
import { EDIT_FOCUS_KEY } from '../../../../core/editFocus';
import {
  createImageFocusModes,
  normalizeImageFocusProfiles,
  saveImageFocusProfiles,
} from '../../../../helpers/imageFocus';
import {
  createInstitutionItem,
  normalizeInstitutionsGridData,
  type InstitutionItem,
  type InstitutionsGridData,
} from './shared/types';

type SectionKey = 'header' | 'items';

const props = defineProps<{
  modelValue?: Partial<InstitutionsGridData>;
}>();

const emit = defineEmits<{
  (event: 'update:modelValue', value: InstitutionsGridData): void;
  (event: 'select-image', payload: { item: any; field: string }): void;
}>();

const localData = ref(normalizeInstitutionsGridData(props.modelValue));
const openSection = ref<SectionKey | null>('header');
const openIndex = ref<number | null>(0);
const imageFocusModes = createImageFocusModes('192 / 102');
const editFocus = inject(EDIT_FOCUS_KEY, null);

const toggleSection = (key: SectionKey) => {
  openSection.value = openSection.value === key ? null : key;
};

const resetItemImageExtras = (item: InstitutionItem) => {
  item.imageAlt = '';
  item.imageFocusProfiles = normalizeImageFocusProfiles(undefined, 50, 50);
};

const addItem = () => {
  localData.value.items.push(createInstitutionItem(localData.value.items.length));
  openIndex.value = localData.value.items.length - 1;
};

const removeItem = (index: number) => {
  localData.value.items.splice(index, 1);
  if (openIndex.value === index) openIndex.value = null;
  else if (openIndex.value !== null && openIndex.value > index) openIndex.value -= 1;
};

const moveItem = (index: number, delta: -1 | 1) => {
  const target = index + delta;
  if (target < 0 || target >= localData.value.items.length) return;
  const items = localData.value.items;
  [items[index], items[target]] = [items[target], items[index]];
  if (openIndex.value === index) openIndex.value = target;
  else if (openIndex.value === target) openIndex.value = index;
};

watch(
  () => editFocus?.value,
  (req) => {
    if (!req?.path) return;
    if (['eyebrow', 'title', 'description'].includes(req.path)) openSection.value = 'header';
    else if (req.path.startsWith('items')) openSection.value = 'items';
  },
  { immediate: true },
);

watch(
  () => props.modelValue,
  (value) => {
    const next = normalizeInstitutionsGridData(value);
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
.institutions-grid-editor { display: flex; flex-direction: column; gap: 8px; }
.ig-editor__section { border: 1px solid #dee2e6; border-radius: 6px; background: #fff; overflow: hidden; }
.ig-editor__toggle {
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
.ig-editor__toggle:hover { background: #eef1f4; }
.ig-editor__body { padding: 12px; border-top: 1px solid #dee2e6; }
</style>
