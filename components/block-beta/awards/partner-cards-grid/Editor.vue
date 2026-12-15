<template>
  <div class="partner-cards-grid-editor">
    <div class="pcg-editor__section">
      <button type="button" class="pcg-editor__toggle" @click="toggleSection('header')">
        <span>Encabezado</span>
        <i :class="['las', openSection === 'header' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'header'" class="pcg-editor__body">
        <EditorText v-model="localData.eyebrow" data-edit-target="eyebrow" class="mb-2" label="Eyebrow (opcional)" />
        <EditorText v-model="localData.title" data-edit-target="title" class="mb-2" label="Título" placeholder="Partners Internacionales" />
        <EditorText v-model="localData.subtitle" data-edit-target="subtitle" label="Subtítulo (opcional)" />
      </div>
    </div>

    <div class="pcg-editor__section">
      <button type="button" class="pcg-editor__toggle" @click="toggleSection('items')">
        <span>Partners ({{ localData.items.length }})</span>
        <i :class="['las', openSection === 'items' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'items'" class="pcg-editor__body">
        <CardAccordionItem
          v-for="(item, index) in localData.items"
          :key="item.id"
          :edit-key="`items.${index}`"
          :title="item.imageAlt || `Partner ${index + 1}`"
          :index="index"
          :total="localData.items.length"
          :open="openIndex === index"
          item-label="Partner"
          remove-label="Quitar partner"
          @toggle="openIndex = openIndex === index ? null : index"
          @move="moveItem(index, $event)"
          @remove="removeItem(index)"
        >
          <EditorImage
            v-model="item.image"
            v-model:alt="item.imageAlt"
            data-edit-target=".image"
            alt-edit-target=".imageAlt"
            fit="contain"
            noun="logo"
            :height="110"
            alt-label="Texto alternativo / Institución"
            label="Imagen del partner"
            class="mb-2"
            @select="emit('select-image', { item, field: 'image' })"
          />
          <EditorUrl
            v-model="item.url"
            v-model:target="item.target"
            :sections="availableSections"
            data-edit-target=".url"
            label="Enlace (opcional)"
          />
        </CardAccordionItem>

        <button type="button" class="btn btn-sm btn-outline-danger w-100 mt-1" @click="addItem">
          <i class="las la-plus me-1"></i> Agregar partner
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
import EditorUrl from '../../../editor-beta/EditorUrl/EditorUrl.vue';
import { EDIT_FOCUS_KEY } from '../../../../core/editFocus';
import {
  createPartnerCardItem,
  normalizePartnerCardsGridData,
  type PartnerCardsGridData,
} from './shared/types';

type SectionKey = 'header' | 'items';

const props = defineProps<{
  modelValue?: Partial<PartnerCardsGridData>;
  availableSections?: Array<{ id: string; title?: string }>;
}>();

const emit = defineEmits<{
  (event: 'update:modelValue', value: PartnerCardsGridData): void;
  (event: 'select-image', payload: { item: any; field: string }): void;
}>();

const localData = ref(normalizePartnerCardsGridData(props.modelValue));
const openSection = ref<SectionKey | null>('header');
const openIndex = ref<number | null>(0);
const editFocus = inject(EDIT_FOCUS_KEY, null);

const toggleSection = (key: SectionKey) => {
  openSection.value = openSection.value === key ? null : key;
};

const addItem = () => {
  localData.value.items.push(createPartnerCardItem(localData.value.items.length));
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
    if (['eyebrow', 'title', 'subtitle'].includes(req.path)) openSection.value = 'header';
    else if (req.path.startsWith('items')) openSection.value = 'items';
  },
  { immediate: true },
);

watch(
  () => props.modelValue,
  (value) => {
    const next = normalizePartnerCardsGridData(value);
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
.partner-cards-grid-editor { display: flex; flex-direction: column; gap: 8px; }
.pcg-editor__section { border: 1px solid #dee2e6; border-radius: 6px; background: #fff; overflow: hidden; }
.pcg-editor__toggle {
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
.pcg-editor__toggle:hover { background: #eef1f4; }
.pcg-editor__body { padding: 12px; border-top: 1px solid #dee2e6; }
</style>
