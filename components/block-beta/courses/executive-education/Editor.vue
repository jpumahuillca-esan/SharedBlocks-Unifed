<template>
  <div class="executive-education-editor">
    <h6 class="fw-bold small text-uppercase mb-2">Encabezado</h6>

    <EditorText
      v-model="localData.title"
      data-edit-target="title"
      class="mb-2"
      label="Título de la sección"
      placeholder="Programas de Educación Ejecutiva"
    />

    <EditorTextarea
      v-model="localData.subtitle"
      data-edit-target="subtitle"
      class="mb-3"
      label="Subtítulo / descripción"
      :rows="2"
      placeholder="Desde cursos intensivos de un fin de semana al PADE, el programa más senior de ESAN"
    />

    <hr />

    <h6 class="fw-bold small text-uppercase mb-1">Imagen lateral</h6>
    <p class="ee-hint">
      Se muestra a la izquierda en escritorio (proporción de referencia 425 × 523 px). Puedes ajustar el punto focal.
    </p>

    <EditorImage
      v-model="localData.image"
      v-model:alt="localData.imageAlt"
      :focus-values="localData.imageFocusProfiles"
      :focus-modes="imageFocusModes"
      data-edit-target="image"
      alt-edit-target="imageAlt"
      alt-only-with-image
      alt-label="Texto alternativo"
      alt-placeholder="Ejecutivos de Educación Ejecutiva ESAN"
      alt-hint="Describe la imagen si aporta información; déjalo vacío si es decorativa."
      focus-ratio="425 / 523"
      :focus-height="180"
      focus-crop-preview
      label=""
      class="mb-3"
      @select="selectImage"
      @update:focus-values="saveImageFocusProfiles(localData, $event)"
      @remove="resetImageExtras"
    />

    <hr />

    <div class="d-flex align-items-center justify-content-between mb-1">
      <h6 class="fw-bold small text-uppercase m-0">Tarjetas de programas</h6>
      <span class="badge bg-secondary">{{ localData.cards.length }}</span>
    </div>
    <p class="ee-hint">
      Se muestran en dos columnas en escritorio y una columna en móvil.
    </p>

    <CardAccordionItem
      v-for="(card, index) in localData.cards"
      :key="card.id"
      :edit-key="`cards.${index}`"
      :title="card.title || `Programa ${index + 1}`"
      :index="index"
      :total="localData.cards.length"
      :open="openIndex === index"
      item-label="Programa"
      remove-label="Quitar programa"
      @toggle="toggle(index)"
      @move="moveCard(index, $event)"
      @remove="removeCard(index)"
    >
      <EditorText
        v-model="card.title"
        data-edit-target=".title"
        class="mb-2"
        label="Título del programa"
        placeholder="Nombre del programa"
      />

      <EditorTextarea
        v-model="card.description"
        data-edit-target=".description"
        class="mb-2"
        label="Descripción (opcional)"
        :rows="2"
        placeholder="Breve descripción del programa"
      />

      <EditorUrl
        v-model="card.url"
        v-model:target="card.target"
        data-edit-target=".url"
        label="Enlace de la tarjeta (opcional)"
        placeholder="/ruta o https://"
      />
    </CardAccordionItem>

    <div v-if="!localData.cards.length" class="ee-empty">
      No hay tarjetas. Agrega una para mostrar los programas.
    </div>

    <button type="button" class="btn btn-sm btn-danger w-100 mt-2" @click="addCard">
      <i class="las la-plus me-1"></i> Agregar programa
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import CardAccordionItem from '../../events/_shared/CardAccordionItem.vue';
import EditorImage from '../../../editor-beta/EditorImage/EditorImage.vue';
import EditorText from '../../../editor-beta/EditorText/EditorText.vue';
import EditorTextarea from '../../../editor-beta/EditorTextarea/EditorTextarea.vue';
import EditorUrl from '../../../editor-beta/EditorUrl/EditorUrl.vue';
import {
  createImageFocusModes,
  normalizeImageFocusProfiles,
  saveImageFocusProfiles,
} from '../../../../helpers/imageFocus';
import {
  createExecutiveEducationCard,
  normalizeExecutiveEducationData,
  type ExecutiveEducationData,
} from './shared/types';

const props = defineProps<{
  modelValue?: Partial<ExecutiveEducationData>;
  availableSections?: Array<{ id: string; title?: string }>;
}>();

const emit = defineEmits<{
  (event: 'update:modelValue', value: ExecutiveEducationData): void;
  (event: 'select-image', payload: { item: any; field: string }): void;
}>();

const localData = ref(normalizeExecutiveEducationData(props.modelValue));
const openIndex = ref<number | null>(0);

const imageFocusModes = createImageFocusModes({
  web: '425 / 523',
  tablet: '728 / 279',
  mobile: '328 / 202',
});

const selectImage = () => {
  emit('select-image', { item: localData.value, field: 'image' });
};

const resetImageExtras = () => {
  localData.value.imageAlt = '';
  localData.value.imageFocusX = 50;
  localData.value.imageFocusY = 50;
  localData.value.imageFocusProfiles = normalizeImageFocusProfiles();
};

const toggle = (index: number) => {
  openIndex.value = openIndex.value === index ? null : index;
};

const addCard = () => {
  localData.value.cards.push(createExecutiveEducationCard());
  openIndex.value = localData.value.cards.length - 1;
};

const removeCard = (index: number) => {
  localData.value.cards.splice(index, 1);
  if (openIndex.value === index) openIndex.value = null;
  else if (openIndex.value !== null && openIndex.value > index) openIndex.value -= 1;
};

const moveCard = (index: number, delta: number) => {
  const target = index + delta;
  const cards = localData.value.cards;
  if (target < 0 || target >= cards.length) return;
  [cards[index], cards[target]] = [cards[target], cards[index]];
  if (openIndex.value === index) openIndex.value = target;
  else if (openIndex.value === target) openIndex.value = index;
};

watch(
  () => props.modelValue,
  (value) => {
    if (!value) return;
    const normalized = normalizeExecutiveEducationData(value);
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
.ee-hint {
  margin: 0 0 8px;
  color: #6b7688;
  font-size: 11.5px;
  line-height: 1.45;
}

.ee-empty {
  padding: 12px;
  border: 1px dashed #c6cedb;
  border-radius: 6px;
  color: #6b7688;
  font-size: 12px;
  text-align: center;
}
</style>
