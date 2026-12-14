<template>
  <div class="partners-strip-editor">
    <div class="ps-editor__section">
      <button type="button" class="ps-editor__toggle" @click="toggleSection('header')">
        <span>Encabezado</span>
        <i :class="['las', openSection === 'header' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'header'" class="ps-editor__body">
        <EditorText
          v-model="localData.title"
          data-edit-target="title"
          label="Título (opcional)"
          placeholder="Membresías"
        />
      </div>
    </div>

    <div class="ps-editor__section">
      <button type="button" class="ps-editor__toggle" @click="toggleSection('logos')">
        <span>Logos ({{ localData.logos.length }})</span>
        <i :class="['las', openSection === 'logos' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'logos'" class="ps-editor__body">
        <CardAccordionItem
          v-for="(logo, index) in localData.logos"
          :key="logo.id"
          :edit-key="`logos.${index}`"
          :title="logo.imageAlt || `Logo ${index + 1}`"
          :index="index"
          :total="localData.logos.length"
          :open="openIndex === index"
          item-label="Logo"
          remove-label="Quitar logo"
          @toggle="openIndex = openIndex === index ? null : index"
          @move="moveLogo(index, $event)"
          @remove="removeLogo(index)"
        >
          <EditorImage
            v-model="logo.image"
            v-model:alt="logo.imageAlt"
            data-edit-target=".image"
            alt-edit-target=".imageAlt"
            fit="contain"
            noun="logo"
            :height="80"
            alt-label="Texto alternativo / Nombre"
            label="Imagen del logo"
            class="mb-2"
            @select="emit('select-image', { item: logo, field: 'image' })"
          />
          <EditorUrl
            v-model="logo.url"
            v-model:target="logo.target"
            :sections="availableSections"
            data-edit-target=".url"
            label="Enlace (opcional)"
          />
        </CardAccordionItem>

        <button type="button" class="btn btn-sm btn-outline-danger w-100 mt-1" @click="addLogo">
          <i class="las la-plus me-1"></i> Agregar logo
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
  createPartnerLogoItem,
  normalizePartnersStripData,
  type PartnersStripData,
} from './shared/types';

type SectionKey = 'header' | 'logos';

const props = defineProps<{
  modelValue?: Partial<PartnersStripData>;
  availableSections?: Array<{ id: string; title?: string }>;
}>();

const emit = defineEmits<{
  (event: 'update:modelValue', value: PartnersStripData): void;
  (event: 'select-image', payload: { item: any; field: string }): void;
}>();

const localData = ref(normalizePartnersStripData(props.modelValue));
const openSection = ref<SectionKey | null>('header');
const openIndex = ref<number | null>(0);
const editFocus = inject(EDIT_FOCUS_KEY, null);

const toggleSection = (key: SectionKey) => {
  openSection.value = openSection.value === key ? null : key;
};

const addLogo = () => {
  localData.value.logos.push(createPartnerLogoItem(localData.value.logos.length));
  openIndex.value = localData.value.logos.length - 1;
};

const removeLogo = (index: number) => {
  localData.value.logos.splice(index, 1);
  if (openIndex.value === index) openIndex.value = null;
  else if (openIndex.value !== null && openIndex.value > index) openIndex.value -= 1;
};

const moveLogo = (index: number, delta: -1 | 1) => {
  const target = index + delta;
  if (target < 0 || target >= localData.value.logos.length) return;
  const logos = localData.value.logos;
  [logos[index], logos[target]] = [logos[target], logos[index]];
  if (openIndex.value === index) openIndex.value = target;
  else if (openIndex.value === target) openIndex.value = index;
};

watch(
  () => editFocus?.value,
  (req) => {
    if (!req?.path) return;
    if (req.path === 'title') openSection.value = 'header';
    else if (req.path.startsWith('logos')) openSection.value = 'logos';
  },
  { immediate: true },
);

watch(
  () => props.modelValue,
  (value) => {
    const next = normalizePartnersStripData(value);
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
.partners-strip-editor { display: flex; flex-direction: column; gap: 8px; }
.ps-editor__section { border: 1px solid #dee2e6; border-radius: 6px; background: #fff; overflow: hidden; }
.ps-editor__toggle {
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
.ps-editor__toggle:hover { background: #eef1f4; }
.ps-editor__body { padding: 12px; border-top: 1px solid #dee2e6; }
</style>
