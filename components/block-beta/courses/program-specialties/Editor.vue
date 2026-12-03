<template>
  <div class="program-specialties-editor">
    <h6 class="fw-bold small text-uppercase mb-1">Imagen superior</h6>
    <p class="ps-spec-hint">
      Se muestra encima del encabezado (proporción de referencia 848 × 280 px).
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
      alt-placeholder="Clase magistral de MBA ESAN"
      alt-hint="Describe la imagen si aporta información; déjalo vacío si es decorativa."
      focus-ratio="848 / 280"
      :focus-height="130"
      focus-crop-preview
      label=""
      class="mb-3"
      @select="selectImage"
      @update:focus-values="saveImageFocusProfiles(localData, $event)"
      @remove="resetImageExtras"
    />

    <hr />

    <h6 class="fw-bold small text-uppercase mb-2">Encabezado</h6>

    <EditorText
      v-model="localData.eyebrow"
      data-edit-target="eyebrow"
      class="mb-2"
      label="Antetítulo"
      placeholder="Por qué elegir un MBA de ESAN"
    />

    <EditorText
      v-model="localData.title"
      data-edit-target="title"
      class="mb-2"
      label="Título de la sección"
      placeholder="Doce especialidades para definir tu camino"
    />

    <EditorTextarea
      v-model="localData.subtitle"
      data-edit-target="subtitle"
      class="mb-3"
      label="Descripción"
      :rows="2"
      placeholder="Terminas con dos credenciales: el grado de MBA más un diploma de especialidad."
    />

    <hr />

    <div class="d-flex align-items-center justify-content-between mb-1">
      <h6 class="fw-bold small text-uppercase m-0">Especialidades</h6>
      <span class="badge bg-secondary">{{ localData.items.length }}</span>
    </div>
    <p class="ps-spec-hint">
      Se muestran en 3 columnas en escritorio, 2 en tablet y 1 en móvil.
    </p>

    <CardAccordionItem
      v-for="(item, index) in localData.items"
      :key="item.id"
      :edit-key="`items.${index}`"
      :title="item.title || `Especialidad ${index + 1}`"
      :index="index"
      :total="localData.items.length"
      :open="openIndex === index"
      item-label="Especialidad"
      remove-label="Quitar especialidad"
      @toggle="toggle(index)"
      @move="moveItem(index, $event)"
      @remove="removeItem(index)"
    >
      <EditorIcon
        v-model="item.icon"
        data-edit-target=".icon"
        class="mb-2"
        label="Ícono"
        :optional="false"
      />

      <EditorText
        v-model="item.title"
        data-edit-target=".title"
        class="mb-2"
        label="Nombre de la especialidad"
        placeholder="Marketing digital y comercio electrónico"
      />

      <EditorUrl
        v-model="item.url"
        v-model:target="item.target"
        data-edit-target=".url"
        label="Enlace (opcional)"
        placeholder="/ruta o https://"
      />
    </CardAccordionItem>

    <div v-if="!localData.items.length" class="ps-spec-empty">
      No hay especialidades. Agrega una para mostrar la grilla.
    </div>

    <button type="button" class="btn btn-sm btn-danger w-100 mt-2" @click="addItem">
      <i class="las la-plus me-1"></i> Agregar especialidad
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import CardAccordionItem from '../../events/_shared/CardAccordionItem.vue';
import EditorIcon from '../../../editor-beta/EditorIcon/EditorIcon.vue';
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
  createProgramSpecialtyItem,
  normalizeProgramSpecialtiesData,
  type ProgramSpecialtiesData,
} from './shared/types';

const props = defineProps<{
  modelValue?: Partial<ProgramSpecialtiesData>;
  availableSections?: Array<{ id: string; title?: string }>;
}>();

const emit = defineEmits<{
  (event: 'update:modelValue', value: ProgramSpecialtiesData): void;
  (event: 'select-image', payload: { item: any; field: string }): void;
}>();

const localData = ref(normalizeProgramSpecialtiesData(props.modelValue));
const openIndex = ref<number | null>(null);

const imageFocusModes = createImageFocusModes({
  web: '848 / 280',
  tablet: '848 / 280',
  mobile: '16 / 9',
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

const addItem = () => {
  localData.value.items.push(createProgramSpecialtyItem());
  openIndex.value = localData.value.items.length - 1;
};

const removeItem = (index: number) => {
  localData.value.items.splice(index, 1);
  if (openIndex.value === index) openIndex.value = null;
  else if (openIndex.value !== null && openIndex.value > index) openIndex.value -= 1;
};

const moveItem = (index: number, delta: number) => {
  const target = index + delta;
  const items = localData.value.items;
  if (target < 0 || target >= items.length) return;
  [items[index], items[target]] = [items[target], items[index]];
  if (openIndex.value === index) openIndex.value = target;
  else if (openIndex.value === target) openIndex.value = index;
};

watch(
  () => props.modelValue,
  (value) => {
    if (!value) return;
    const normalized = normalizeProgramSpecialtiesData(value);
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
.ps-spec-hint {
  margin: 0 0 8px;
  color: #6b7688;
  font-size: 11.5px;
  line-height: 1.45;
}

.ps-spec-empty {
  padding: 12px;
  border: 1px dashed #c6cedb;
  border-radius: 6px;
  color: #6b7688;
  font-size: 12px;
  text-align: center;
}
</style>
