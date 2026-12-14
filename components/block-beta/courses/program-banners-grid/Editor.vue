<template>
  <div class="program-banners-grid-editor">
    <!-- 1. Encabezado -->
    <div class="pbg-editor__section">
      <button type="button" class="pbg-editor__toggle" @click="toggleSection('header')">
        <span>Encabezado</span>
        <i :class="['las', openSection === 'header' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'header'" class="pbg-editor__body">
        <EditorText v-model="localData.eyebrow" data-edit-target="eyebrow" class="mb-2" label="Eyebrow (opcional)" />
        <EditorText v-model="localData.title" data-edit-target="title" class="mb-2" label="Título" />
        <EditorTextarea v-model="localData.subtitle" data-edit-target="subtitle" label="Subtítulo (opcional)" :rows="2" />
      </div>
    </div>

    <!-- 2. Programas -->
    <div class="pbg-editor__section">
      <button type="button" class="pbg-editor__toggle" @click="toggleSection('cards')">
        <span>Programas ({{ localData.cards.length }})</span>
        <i :class="['las', openSection === 'cards' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'cards'" class="pbg-editor__body">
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
          @toggle="openIndex = openIndex === index ? null : index"
          @move="moveCard(index, $event)"
          @remove="removeCard(index)"
        >
          <EditorText v-model="card.title" data-edit-target=".title" class="mb-2" label="Título" />
          <EditorTextarea v-model="card.description" data-edit-target=".description" class="mb-2" label="Descripción (opcional)" :rows="2" />

          <div class="row g-2 mb-2">
            <div class="col-5">
              <EditorText v-model="card.durationLabel" label="Etiqueta duración" placeholder="Duración:" />
            </div>
            <div class="col-7">
              <EditorText v-model="card.durationValue" data-edit-target=".durationValue" label="Duración (opcional)" placeholder="11 meses aprox." />
            </div>
          </div>

          <div class="row g-2 mb-2">
            <div class="col-5">
              <EditorText v-model="card.modalityLabel" label="Etiqueta modalidad" placeholder="Modalidad:" />
            </div>
            <div class="col-7">
              <EditorText v-model="card.modalityValue" data-edit-target=".modalityValue" label="Modalidad (opcional)" placeholder="Online o presencial" />
            </div>
          </div>

          <EditorText v-model="card.ctaLabel" data-edit-target=".ctaLabel" class="mb-2" label="Texto del enlace (opcional)" placeholder="Conoce los programas" />
          <EditorUrl v-model="card.ctaUrl" v-model:target="card.ctaTarget" :sections="availableSections" data-edit-target=".ctaUrl" class="mb-3" label="Destino del enlace" />

          <EditorImage
            v-model="card.image"
            v-model:alt="card.imageAlt"
            data-edit-target=".image"
            alt-edit-target=".imageAlt"
            label="Foto del programa"
            noun="imagen"
            alt-label="Texto alternativo"
            :focus-values="card.imageFocusProfiles"
            :focus-modes="imageFocusModes"
            focus-crop-preview
            :focus-sliders="false"
            @select="emit('select-image', { item: card, field: 'image' })"
            @update:focus-values="saveImageFocusProfiles(card, $event)"
            @remove="resetCardImageExtras(card)"
          />
        </CardAccordionItem>

        <button type="button" class="btn btn-sm btn-outline-danger w-100 mt-1" @click="addCard">
          <i class="las la-plus me-1"></i> Agregar programa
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
import EditorUrl from '../../../editor-beta/EditorUrl/EditorUrl.vue';
import { EDIT_FOCUS_KEY } from '../../../../core/editFocus';
import {
  createImageFocusModes,
  normalizeImageFocusProfiles,
  saveImageFocusProfiles,
} from '../../../../helpers/imageFocus';
import {
  createProgramBannerCard,
  normalizeProgramBannersGridData,
  type ProgramBannerCard,
  type ProgramBannersGridData,
} from './shared/types';

type SectionKey = 'header' | 'cards';

const props = defineProps<{
  modelValue?: Partial<ProgramBannersGridData>;
  availableSections?: Array<{ id: string; title?: string }>;
}>();

const emit = defineEmits<{
  (event: 'update:modelValue', value: ProgramBannersGridData): void;
  (event: 'select-image', payload: { item: any; field: string }): void;
}>();

const localData = ref(normalizeProgramBannersGridData(props.modelValue));
const openSection = ref<SectionKey | null>('header');
const openIndex = ref<number | null>(0);
const imageFocusModes = createImageFocusModes({
  web: '240 / 340',
  tablet: '240 / 310',
  mobile: '337 / 200',
});
const editFocus = inject(EDIT_FOCUS_KEY, null);

const toggleSection = (key: SectionKey) => {
  openSection.value = openSection.value === key ? null : key;
};

const resetCardImageExtras = (card: ProgramBannerCard) => {
  card.imageAlt = '';
  card.imageFocusProfiles = normalizeImageFocusProfiles(undefined, 50, 50);
};

const addCard = () => {
  localData.value.cards.push(createProgramBannerCard(localData.value.cards.length));
  openIndex.value = localData.value.cards.length - 1;
};

const removeCard = (index: number) => {
  localData.value.cards.splice(index, 1);
  if (openIndex.value === index) openIndex.value = null;
  else if (openIndex.value !== null && openIndex.value > index) openIndex.value -= 1;
};

const moveCard = (index: number, delta: -1 | 1) => {
  const target = index + delta;
  if (target < 0 || target >= localData.value.cards.length) return;
  const cards = localData.value.cards;
  [cards[index], cards[target]] = [cards[target], cards[index]];
  if (openIndex.value === index) openIndex.value = target;
  else if (openIndex.value === target) openIndex.value = index;
};

watch(
  () => editFocus?.value,
  (req) => {
    if (!req?.path) return;
    if (['eyebrow', 'title', 'subtitle'].includes(req.path)) openSection.value = 'header';
    else if (req.path.startsWith('cards')) openSection.value = 'cards';
  },
  { immediate: true },
);

watch(
  () => props.modelValue,
  (value) => {
    const next = normalizeProgramBannersGridData(value);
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
.program-banners-grid-editor { display: flex; flex-direction: column; gap: 8px; }
.pbg-editor__section { border: 1px solid #dee2e6; border-radius: 6px; background: #fff; overflow: hidden; }
.pbg-editor__toggle {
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
.pbg-editor__toggle:hover { background: #eef1f4; }
.pbg-editor__body { padding: 12px; border-top: 1px solid #dee2e6; }
</style>
