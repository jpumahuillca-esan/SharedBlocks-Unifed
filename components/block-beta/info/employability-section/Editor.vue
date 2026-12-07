<template>
  <div class="employability-section-editor">
    <EditorText
      v-model="localData.eyebrow"
      data-edit-target="eyebrow"
      class="mb-2"
      label="Eyebrow (opcional)"
      placeholder="Ej. Desarrollo profesional"
    />

    <EditorText
      v-model="localData.title"
      data-edit-target="title"
      class="mb-2"
      label="Título"
      placeholder="Empleabilidad"
    />

    <EditorText
      v-model="localData.subtitle"
      data-edit-target="subtitle"
      class="mb-3"
      label="Subtítulo (opcional)"
    />

    <hr />

    <div class="d-flex align-items-center justify-content-between mb-2">
      <h6 class="fw-bold small text-uppercase mb-0">Columnas / Aliados</h6>
      <span class="badge bg-secondary">{{ localData.items.length }}</span>
    </div>

    <CardAccordionItem
      v-for="(item, index) in localData.items"
      :key="item.id"
      :edit-key="`items.${index}`"
      :title="item.imageAlt || `Columna ${index + 1}`"
      :index="index"
      :total="localData.items.length"
      :open="openIndex === index"
      item-label="Columna"
      remove-label="Quitar columna"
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
        :height="83"
        alt-label="Texto alternativo / Nombre"
        label="Logo o imagen"
        class="mb-2"
        @select="emit('select-image', { item, field: 'image' })"
      />

      <div data-edit-target=".description">
        <label class="form-label small fw-semibold mb-1">Descripción</label>
        <QuillEditor
          v-model:content="item.description"
          content-type="html"
          theme="snow"
          :toolbar="toolbar"
        />
      </div>
    </CardAccordionItem>

    <button type="button" class="btn btn-sm btn-outline-danger w-100 mt-1" @click="addItem">
      <i class="las la-plus me-1"></i> Agregar columna
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { QuillEditor } from '@vueup/vue-quill';
import '@vueup/vue-quill/dist/vue-quill.snow.css';
import CardAccordionItem from '../../events/_shared/CardAccordionItem.vue';
import EditorImage from '../../../editor-beta/EditorImage/EditorImage.vue';
import EditorText from '../../../editor-beta/EditorText/EditorText.vue';
import {
  createEmployabilityPartnerItem,
  normalizeEmployabilitySectionData,
  type EmployabilitySectionData,
} from './shared/types';

const props = defineProps<{
  modelValue?: Partial<EmployabilitySectionData>;
}>();

const emit = defineEmits<{
  (event: 'update:modelValue', value: EmployabilitySectionData): void;
  (event: 'select-image', payload: { item: any; field: string }): void;
}>();

const toolbar = [['bold', 'italic'], [{ list: 'ordered' }, { list: 'bullet' }], ['clean']];
const localData = ref(normalizeEmployabilitySectionData(props.modelValue));
const openIndex = ref<number | null>(0);

const addItem = () => {
  localData.value.items.push(createEmployabilityPartnerItem(localData.value.items.length));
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
  () => props.modelValue,
  (value) => {
    const next = normalizeEmployabilitySectionData(value);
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
.employability-section-editor :deep(.ql-container) {
  min-height: 96px;
  font-size: 14px;
}
</style>
