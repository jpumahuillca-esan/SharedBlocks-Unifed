<template>
  <div class="sales-advisors-editor">
    <h6 class="fw-bold small text-uppercase mb-2">Encabezado</h6>

    <EditorText
      v-model="localData.title"
      data-edit-target="title"
      class="mb-2"
      label="Título de la sección"
      placeholder="Conversa con una asesora de tu región"
    />

    <EditorTextarea
      v-model="localData.subtitle"
      data-edit-target="subtitle"
      class="mb-2"
      label="Descripción"
      :rows="2"
    />

    <EditorText
      v-model="localData.groupTitle"
      data-edit-target="groupTitle"
      class="mb-3"
      label="Subtítulo del directorio"
      placeholder="¿Desde dónde estudiarías?"
    />

    <EditorBrandColor
      v-model="localData.accentColorToken"
      data-edit-target="accentColorToken"
      class="mb-2"
      label="Color del borde superior de las tarjetas"
    />

    <div class="mb-3" data-edit-target="columns">
      <label class="form-label small fw-semibold mb-1">Columnas del directorio</label>
      <select v-model.number="localData.columns" class="form-select form-select-sm">
        <option :value="1">1 columna</option>
        <option :value="2">2 columnas (por defecto)</option>
        <option :value="3">3 columnas</option>
        <option :value="4">4 columnas</option>
      </select>
    </div>

    <hr />

    <div class="d-flex align-items-center justify-content-between mb-2">
      <h6 class="fw-bold small text-uppercase m-0">Regiones / Sedes</h6>
      <span class="badge bg-secondary">{{ localData.regions.length }}</span>
    </div>

    <CardAccordionItem
      v-for="(region, regionIndex) in localData.regions"
      :key="region.id"
      :edit-key="`regions.${regionIndex}`"
      :title="region.regionName || `Región ${regionIndex + 1}`"
      :index="regionIndex"
      :total="localData.regions.length"
      :open="openRegionIndex === regionIndex"
      item-label="Región"
      remove-label="Quitar región"
      @toggle="toggleRegion(regionIndex)"
      @move="moveRegion(regionIndex, $event)"
      @remove="removeRegion(regionIndex)"
    >
      <EditorText
        v-model="region.regionName"
        data-edit-target=".regionName"
        class="mb-3"
        label="Nombre de la región / sede"
        placeholder="Lima e Ica"
      />

      <div class="d-flex align-items-center justify-content-between mb-2">
        <span class="fw-semibold small">Asesores en {{ region.regionName || 'esta región' }}</span>
        <span class="badge bg-secondary">{{ region.advisors.length }}</span>
      </div>

      <div
        v-for="(advisor, advisorIndex) in region.advisors"
        :key="advisor.id"
        class="sa-advisor-editor"
      >
        <div class="d-flex align-items-center justify-content-between mb-1">
          <small class="text-muted fw-semibold">Asesor {{ advisorIndex + 1 }}</small>
          <button
            type="button"
            class="btn btn-sm btn-link text-danger p-0"
            @click="removeAdvisor(regionIndex, advisorIndex)"
          >
            Quitar
          </button>
        </div>

        <EditorText
          v-model="advisor.name"
          :data-edit-target="`regions.${regionIndex}.advisors.${advisorIndex}.name`"
          class="mb-2"
          label="Nombre completo"
          placeholder="Marissa Padilla"
        />

        <EditorText
          v-model="advisor.whatsappLabel"
          :data-edit-target="`regions.${regionIndex}.advisors.${advisorIndex}.whatsappLabel`"
          class="mb-2"
          label="Texto WhatsApp"
          placeholder="WhatsApp"
        />

        <EditorText
          v-model="advisor.whatsappUrl"
          :data-edit-target="`regions.${regionIndex}.advisors.${advisorIndex}.whatsappUrl`"
          class="mb-2"
          label="URL WhatsApp (opcional, si está vacío usa el teléfono)"
          placeholder="https://wa.me/51..."
        />

        <EditorText
          v-model="advisor.phone"
          :data-edit-target="`regions.${regionIndex}.advisors.${advisorIndex}.phone`"
          class="mb-2"
          label="Teléfono"
          placeholder="+51 942 045 231"
        />

        <EditorText
          v-model="advisor.email"
          :data-edit-target="`regions.${regionIndex}.advisors.${advisorIndex}.email`"
          label="Correo electrónico"
          placeholder="asesor@esan.edu.pe"
        />
      </div>

      <button
        type="button"
        class="btn btn-sm btn-outline-danger w-100 mt-1"
        @click="addAdvisor(regionIndex)"
      >
        <i class="las la-plus me-1"></i> Agregar asesor
      </button>
    </CardAccordionItem>

    <button type="button" class="btn btn-sm btn-danger w-100 mt-2" @click="addRegion">
      <i class="las la-plus me-1"></i> Agregar región
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import CardAccordionItem from '../../events/_shared/CardAccordionItem.vue';
import EditorBrandColor from '../../../editor-beta/EditorBrandColor/EditorBrandColor.vue';
import EditorText from '../../../editor-beta/EditorText/EditorText.vue';
import EditorTextarea from '../../../editor-beta/EditorTextarea/EditorTextarea.vue';
import {
  createSalesAdvisorContact,
  createSalesAdvisorRegion,
  normalizeSalesAdvisorsData,
  type SalesAdvisorsData,
} from './shared/types';

const props = defineProps<{
  modelValue?: Partial<SalesAdvisorsData>;
  availableSections?: Array<{ id: string; title?: string }>;
}>();

const emit = defineEmits<{
  (event: 'update:modelValue', value: SalesAdvisorsData): void;
}>();

const localData = ref(normalizeSalesAdvisorsData(props.modelValue));
const openRegionIndex = ref<number | null>(0);

const toggleRegion = (index: number) => {
  openRegionIndex.value = openRegionIndex.value === index ? null : index;
};

const addRegion = () => {
  localData.value.regions.push(createSalesAdvisorRegion());
  openRegionIndex.value = localData.value.regions.length - 1;
};

const removeRegion = (index: number) => {
  localData.value.regions.splice(index, 1);
  if (openRegionIndex.value === index) openRegionIndex.value = null;
  else if (openRegionIndex.value !== null && openRegionIndex.value > index) openRegionIndex.value -= 1;
};

const moveRegion = (index: number, delta: number) => {
  const target = index + delta;
  const list = localData.value.regions;
  if (target < 0 || target >= list.length) return;
  [list[index], list[target]] = [list[target], list[index]];
  if (openRegionIndex.value === index) openRegionIndex.value = target;
  else if (openRegionIndex.value === target) openRegionIndex.value = index;
};

const addAdvisor = (regionIndex: number) => {
  const region = localData.value.regions[regionIndex];
  if (!region) return;
  region.advisors.push(createSalesAdvisorContact());
};

const removeAdvisor = (regionIndex: number, advisorIndex: number) => {
  const region = localData.value.regions[regionIndex];
  if (!region) return;
  region.advisors.splice(advisorIndex, 1);
};

watch(
  () => props.modelValue,
  (value) => {
    if (!value) return;
    const normalized = normalizeSalesAdvisorsData(value);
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
.sa-advisor-editor {
  padding: 8px;
  margin-bottom: 8px;
  border: 1px solid #e2e6ec;
  border-radius: 6px;
  background: #f8fafc;
}
</style>
