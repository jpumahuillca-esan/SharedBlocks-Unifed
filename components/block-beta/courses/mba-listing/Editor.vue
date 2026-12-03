<template>
  <div class="mba-listing-editor">
    <h6 class="fw-bold small text-uppercase mb-2">Encabezado</h6>

    <EditorText
      v-model="localData.eyebrow"
      data-edit-target="eyebrow"
      class="mb-2"
      label="Antetítulo"
      placeholder="Elige tu MBA"
    />

    <EditorText
      v-model="localData.title"
      data-edit-target="title"
      class="mb-2"
      label="Título de la sección"
      placeholder="Nos adaptamos a tu ritmo y tu ciudad"
    />

    <EditorTextarea
      v-model="localData.subtitle"
      data-edit-target="subtitle"
      class="mb-3"
      label="Descripción"
      :rows="2"
      placeholder="Elige cómo deseas estudiar. Todos nuestros programas otorgan el mismo grado de MBA."
    />

    <hr />

    <div class="d-flex align-items-center justify-content-between mb-1">
      <h6 class="fw-bold small text-uppercase m-0">Pestañas / Modalidades</h6>
      <span class="badge bg-secondary">{{ localData.tabs.length }}</span>
    </div>
    <p class="ml-hint">
      Selecciona qué pestaña se muestra activa al cargar la página y configura sus programas.
    </p>

    <div v-if="localData.tabs.length" class="mb-3">
      <label class="form-label">Pestaña activa por defecto</label>
      <select v-model.number="localData.defaultTabIndex" class="form-select form-select-sm">
        <option
          v-for="(tab, idx) in localData.tabs"
          :key="tab.id"
          :value="idx"
        >
          {{ tab.label || `Pestaña ${idx + 1}` }}
        </option>
      </select>
    </div>

    <CardAccordionItem
      v-for="(tab, tabIndex) in localData.tabs"
      :key="tab.id"
      :edit-key="`tabs.${tabIndex}`"
      :title="tab.label || `Pestaña ${tabIndex + 1}`"
      :index="tabIndex"
      :total="localData.tabs.length"
      :open="openTabIndex === tabIndex"
      item-label="Pestaña"
      remove-label="Quitar pestaña"
      @toggle="toggleTab(tabIndex)"
      @move="moveTab(tabIndex, $event)"
      @remove="removeTab(tabIndex)"
    >
      <EditorText
        v-model="tab.label"
        data-edit-target=".label"
        class="mb-3"
        label="Nombre de la pestaña"
        placeholder="Regiones"
      />

      <div class="d-flex align-items-center justify-content-between mb-2">
        <span class="fw-semibold small">Programas en {{ tab.label || 'esta pestaña' }}</span>
        <span class="badge bg-secondary">{{ tab.cards.length }}</span>
      </div>

      <CardAccordionItem
        v-for="(card, cardIndex) in tab.cards"
        :key="card.id"
        :edit-key="`tabs.${tabIndex}.cards.${cardIndex}`"
        :title="card.title || `Programa ${cardIndex + 1}`"
        :index="cardIndex"
        :total="tab.cards.length"
        :open="openCardKey === `${tab.id}:${card.id}`"
        item-label="Programa"
        remove-label="Quitar programa"
        @toggle="toggleCard(tab.id, card.id)"
        @move="moveCard(tabIndex, cardIndex, $event)"
        @remove="removeCard(tabIndex, cardIndex)"
      >
        <EditorImage
          v-model="card.image"
          v-model:alt="card.imageAlt"
          :focus-values="card.imageFocusProfiles"
          :focus-modes="imageFocusModes"
          data-edit-target=".image"
          alt-edit-target=".imageAlt"
          alt-only-with-image
          alt-label="Texto alternativo"
          alt-placeholder="Imagen del programa MBA"
          focus-ratio="160 / 242"
          :focus-height="130"
          focus-crop-preview
          label="Imagen de la tarjeta"
          class="mb-2"
          @select="selectCardImage(card)"
          @update:focus-values="saveImageFocusProfiles(card, $event)"
          @remove="resetCardImageExtras(card)"
        />

        <EditorText
          v-model="card.modality"
          data-edit-target=".modality"
          class="mb-2"
          label="Modalidad (antetítulo)"
          placeholder="Presencial"
        />

        <EditorText
          v-model="card.title"
          data-edit-target=".title"
          class="mb-2"
          label="Título del programa"
          placeholder="MBA Arequipa"
        />

        <EditorText
          v-model="card.startDate"
          data-edit-target=".startDate"
          class="mb-2"
          label="Fecha de inicio"
          placeholder="Inicio: 29 de Setiembre"
        />

        <EditorText
          v-model="card.duration"
          data-edit-target=".duration"
          class="mb-2"
          label="Duración"
          placeholder="Duración: 24 meses"
        />

        <EditorText
          v-model="card.ctaLabel"
          data-edit-target=".ctaLabel"
          class="mb-2"
          label="Texto del enlace"
          placeholder="Ver el programa"
        />

        <EditorUrl
          v-model="card.ctaUrl"
          v-model:target="card.ctaTarget"
          data-edit-target=".ctaUrl"
          label="Destino del enlace"
          placeholder="/ruta o https://"
        />
      </CardAccordionItem>

      <button
        type="button"
        class="btn btn-sm btn-outline-danger w-100 mt-1"
        @click="addCard(tabIndex)"
      >
        <i class="las la-plus me-1"></i> Agregar programa
      </button>
    </CardAccordionItem>

    <button type="button" class="btn btn-sm btn-danger w-100 mt-2" @click="addTab">
      <i class="las la-plus me-1"></i> Agregar pestaña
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
  createMbaListingCard,
  createMbaListingTab,
  normalizeMbaListingData,
  type MbaListingCard,
  type MbaListingData,
} from './shared/types';

const props = defineProps<{
  modelValue?: Partial<MbaListingData>;
  availableSections?: Array<{ id: string; title?: string }>;
}>();

const emit = defineEmits<{
  (event: 'update:modelValue', value: MbaListingData): void;
  (event: 'select-image', payload: { item: any; field: string }): void;
}>();

const localData = ref(normalizeMbaListingData(props.modelValue));
const openTabIndex = ref<number | null>(localData.value.defaultTabIndex);
const openCardKey = ref<string | null>(null);

const imageFocusModes = createImageFocusModes({
  web: '160 / 242',
  tablet: '160 / 242',
  mobile: '16 / 10',
});

const selectCardImage = (card: MbaListingCard) => {
  emit('select-image', { item: card, field: 'image' });
};

const resetCardImageExtras = (card: MbaListingCard) => {
  card.imageAlt = '';
  card.imageFocusX = 50;
  card.imageFocusY = 50;
  card.imageFocusProfiles = normalizeImageFocusProfiles();
};

const toggleTab = (index: number) => {
  openTabIndex.value = openTabIndex.value === index ? null : index;
};

const toggleCard = (tabId: string, cardId: string) => {
  const key = `${tabId}:${cardId}`;
  openCardKey.value = openCardKey.value === key ? null : key;
};

const addTab = () => {
  localData.value.tabs.push(createMbaListingTab());
  openTabIndex.value = localData.value.tabs.length - 1;
};

const removeTab = (index: number) => {
  localData.value.tabs.splice(index, 1);
  if (openTabIndex.value === index) openTabIndex.value = null;
  else if (openTabIndex.value !== null && openTabIndex.value > index) openTabIndex.value -= 1;
  if (localData.value.defaultTabIndex >= localData.value.tabs.length) {
    localData.value.defaultTabIndex = Math.max(0, localData.value.tabs.length - 1);
  }
};

const moveTab = (index: number, delta: number) => {
  const target = index + delta;
  const tabs = localData.value.tabs;
  if (target < 0 || target >= tabs.length) return;
  [tabs[index], tabs[target]] = [tabs[target], tabs[index]];
  if (openTabIndex.value === index) openTabIndex.value = target;
  else if (openTabIndex.value === target) openTabIndex.value = index;
};

const addCard = (tabIndex: number) => {
  const tab = localData.value.tabs[tabIndex];
  if (!tab) return;
  const card = createMbaListingCard();
  tab.cards.push(card);
  openCardKey.value = `${tab.id}:${card.id}`;
};

const removeCard = (tabIndex: number, cardIndex: number) => {
  const tab = localData.value.tabs[tabIndex];
  if (!tab) return;
  tab.cards.splice(cardIndex, 1);
};

const moveCard = (tabIndex: number, cardIndex: number, delta: number) => {
  const tab = localData.value.tabs[tabIndex];
  if (!tab) return;
  const target = cardIndex + delta;
  if (target < 0 || target >= tab.cards.length) return;
  [tab.cards[cardIndex], tab.cards[target]] = [tab.cards[target], tab.cards[cardIndex]];
};

watch(
  () => props.modelValue,
  (value) => {
    if (!value) return;
    const normalized = normalizeMbaListingData(value);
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
.ml-hint {
  margin: 0 0 8px;
  color: #6b7688;
  font-size: 11.5px;
  line-height: 1.45;
}
</style>
