<template>
  <div class="faculty-showcase-editor">
    <h6 class="fw-bold small text-uppercase mb-2">Encabezado y Cita</h6>

    <EditorText
      v-model="localData.title"
      data-edit-target="title"
      class="mb-2"
      label="Título de la sección"
      placeholder="Más de 95 docentes con grado de PhD"
    />

    <EditorTextarea
      v-model="localData.quote"
      data-edit-target="quote"
      class="mb-3"
      label="Cita destacada (opcional)"
      :rows="3"
      placeholder="“Un MBA no es solo un grado académico...”"
    />

    <hr />

    <h6 class="fw-bold small text-uppercase mb-2">Perfil Principal (Director)</h6>

    <EditorImage
      v-model="localData.featured.image"
      v-model:alt="localData.featured.imageAlt"
      :focus-values="localData.featured.imageFocusProfiles"
      :focus-modes="squareFocusModes"
      data-edit-target="featured.image"
      alt-edit-target="featured.imageAlt"
      alt-only-with-image
      alt-label="Texto alternativo"
      focus-ratio="1 / 1"
      :focus-height="130"
      focus-crop-preview
      label="Foto del director"
      class="mb-2"
      @select="selectImage(localData.featured)"
      @update:focus-values="saveImageFocusProfiles(localData.featured, $event)"
      @remove="resetImageExtras(localData.featured)"
    />

    <EditorText
      v-model="localData.featured.name"
      data-edit-target="featured.name"
      class="mb-2"
      label="Nombre"
      placeholder="Jorge Merzthal Toranzo, PhD"
    />

    <EditorText
      v-model="localData.featured.role"
      data-edit-target="featured.role"
      class="mb-2"
      label="Cargo / Puesto"
      placeholder="Director del MBA ESAN"
    />

    <EditorTextarea
      v-model="localData.featured.bio"
      data-edit-target="featured.bio"
      class="mb-2"
      label="Resumen / Trayectoria"
      :rows="2"
    />

    <EditorText
      v-model="localData.featured.ctaLabel"
      data-edit-target="featured.ctaLabel"
      class="mb-2"
      label="Texto del enlace"
      placeholder="Ver perfil"
    />

    <EditorUrl
      v-model="localData.featured.ctaUrl"
      v-model:target="localData.featured.ctaTarget"
      data-edit-target="featured.ctaUrl"
      class="mb-3"
      label="Destino del enlace"
      placeholder="/ruta o https://"
    />

    <hr />

    <div class="d-flex align-items-center justify-content-between mb-2">
      <h6 class="fw-bold small text-uppercase m-0">Docentes</h6>
      <span class="badge bg-secondary">{{ localData.teachers.length }}</span>
    </div>

    <CardAccordionItem
      v-for="(teacher, index) in localData.teachers"
      :key="teacher.id"
      :edit-key="`teachers.${index}`"
      :title="teacher.name || `Docente ${index + 1}`"
      :index="index"
      :total="localData.teachers.length"
      :open="openIndex === index"
      item-label="Docente"
      remove-label="Quitar docente"
      @toggle="toggle(index)"
      @move="moveTeacher(index, $event)"
      @remove="removeTeacher(index)"
    >
      <EditorImage
        v-model="teacher.image"
        v-model:alt="teacher.imageAlt"
        :focus-values="teacher.imageFocusProfiles"
        :focus-modes="squareFocusModes"
        data-edit-target=".image"
        alt-edit-target=".imageAlt"
        alt-only-with-image
        alt-label="Texto alternativo"
        focus-ratio="1 / 1"
        :focus-height="120"
        focus-crop-preview
        label="Foto del docente"
        class="mb-2"
        @select="selectImage(teacher)"
        @update:focus-values="saveImageFocusProfiles(teacher, $event)"
        @remove="resetImageExtras(teacher)"
      />

      <EditorText
        v-model="teacher.name"
        data-edit-target=".name"
        class="mb-2"
        label="Nombre"
        placeholder="Jaime Serida Nishimura"
      />

      <EditorText
        v-model="teacher.degree"
        data-edit-target=".degree"
        class="mb-2"
        label="Grado / Universidad"
        placeholder="PhD, University of Minnesota, Estados Unidos"
      />

      <EditorTextarea
        v-model="teacher.specialty"
        data-edit-target=".specialty"
        class="mb-2"
        label="Especialidad"
        :rows="2"
      />

      <EditorText
        v-model="teacher.ctaLabel"
        data-edit-target=".ctaLabel"
        class="mb-2"
        label="Texto del enlace"
        placeholder="Ver perfil"
      />

      <EditorUrl
        v-model="teacher.ctaUrl"
        v-model:target="teacher.ctaTarget"
        data-edit-target=".ctaUrl"
        label="Destino del enlace"
        placeholder="/ruta o https://"
      />
    </CardAccordionItem>

    <button type="button" class="btn btn-sm btn-danger w-100 mt-1 mb-3" @click="addTeacher">
      <i class="las la-plus me-1"></i> Agregar docente
    </button>

    <hr />

    <h6 class="fw-bold small text-uppercase mb-2">Botón inferior (opcional)</h6>

    <EditorText
      v-model="localData.bottomCtaLabel"
      data-edit-target="bottomCtaLabel"
      class="mb-2"
      label="Texto del botón"
      placeholder="Conoce la plana docente"
    />

    <EditorUrl
      v-model="localData.bottomCtaUrl"
      v-model:target="localData.bottomCtaTarget"
      data-edit-target="bottomCtaUrl"
      label="Destino del botón"
      placeholder="/ruta o https://"
    />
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
  createFacultyShowcaseTeacher,
  normalizeFacultyShowcaseData,
  type FacultyShowcaseData,
} from './shared/types';

const props = defineProps<{
  modelValue?: Partial<FacultyShowcaseData>;
  availableSections?: Array<{ id: string; title?: string }>;
}>();

const emit = defineEmits<{
  (event: 'update:modelValue', value: FacultyShowcaseData): void;
  (event: 'select-image', payload: { item: any; field: string }): void;
}>();

const localData = ref(normalizeFacultyShowcaseData(props.modelValue));
const openIndex = ref<number | null>(null);

const squareFocusModes = createImageFocusModes({
  web: '1 / 1',
  tablet: '1 / 1',
  mobile: '1 / 1',
});

const selectImage = (target: any) => {
  emit('select-image', { item: target, field: 'image' });
};

const resetImageExtras = (target: any) => {
  target.imageAlt = '';
  target.imageFocusX = 50;
  target.imageFocusY = 50;
  target.imageFocusProfiles = normalizeImageFocusProfiles();
};

const toggle = (index: number) => {
  openIndex.value = openIndex.value === index ? null : index;
};

const addTeacher = () => {
  localData.value.teachers.push(createFacultyShowcaseTeacher());
  openIndex.value = localData.value.teachers.length - 1;
};

const removeTeacher = (index: number) => {
  localData.value.teachers.splice(index, 1);
  if (openIndex.value === index) openIndex.value = null;
  else if (openIndex.value !== null && openIndex.value > index) openIndex.value -= 1;
};

const moveTeacher = (index: number, delta: number) => {
  const target = index + delta;
  const list = localData.value.teachers;
  if (target < 0 || target >= list.length) return;
  [list[index], list[target]] = [list[target], list[index]];
  if (openIndex.value === index) openIndex.value = target;
  else if (openIndex.value === target) openIndex.value = index;
};

watch(
  () => props.modelValue,
  (value) => {
    if (!value) return;
    const normalized = normalizeFacultyShowcaseData(value);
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
