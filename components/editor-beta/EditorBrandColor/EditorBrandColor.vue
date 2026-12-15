<template>
  <div class="brand-color-picker">
    <label v-if="label" class="form-label">
      {{ label }}
    </label>

    <!-- ================================================================
         Selección actual
         ================================================================ -->

    <button
      type="button"
      class="brand-color-picker__current"
      :class="{ 'is-open': isOpen }"
      :aria-expanded="isOpen"
      @click="togglePicker"
    >
      <span
        class="brand-color-picker__swatch"
        :style="{
          backgroundColor: `var(${selectedColor.token})`,
        }"
        aria-hidden="true"
      ></span>

      <span class="brand-color-picker__current-content">
        <strong>
          {{ selectedColor.label }}
        </strong>

        <small>
          {{ selectedColorGroup.label }}
        </small>
      </span>

      <span class="brand-color-picker__current-action">
        <span>
          {{ isOpen ? 'Cerrar' : 'Cambiar' }}
        </span>

        <i
          class="las la-angle-down"
          :class="{ 'is-open': isOpen }"
          aria-hidden="true"
        ></i>
      </span>
    </button>

    <!-- ================================================================
         Opciones
         ================================================================ -->

    <div
      v-if="isOpen"
      class="brand-color-picker__panel"
    >
      <label class="form-label">
        Familia
      </label>

      <select
        v-model="selectedGroupId"
        class="form-select form-select-sm mb-2"
      >
        <option
          v-for="group in availableGroups"
          :key="group.id"
          :value="group.id"
        >
          {{ group.label }}
        </option>
      </select>

      <div class="brand-color-picker__options">
        <button
          v-for="color in visibleColors"
          :key="color.token"
          type="button"
          class="brand-color-picker__option"
          :class="{
            'is-active': normalizedValue === color.token,
          }"
          @click="selectColor(color.token)"
        >
          <span
            class="brand-color-picker__swatch"
            :style="{
              backgroundColor: `var(${color.token})`,
            }"
            aria-hidden="true"
          ></span>

          <span class="brand-color-picker__option-label">
            {{ color.label }}
          </span>

          <i
            v-if="normalizedValue === color.token"
            class="las la-check brand-color-picker__check"
            aria-hidden="true"
          ></i>
        </button>
      </div>

      <p
        v-if="usesDarkContent"
        class="brand-color-picker__hint"
      >
        Este color utiliza texto oscuro para mantener el contraste.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * Selector de color institucional del panel de edición.
 *
 * Guarda el TOKEN (`--ds-color-…`), nunca el hex: si Diseño corrige un tono, las
 * páginas ya publicadas lo siguen solas.
 *
 * Antes vivía en block-beta/_shared/ como BrandColorPicker. La paleta
 * (brandColors.ts) vive aquí, junto al selector, y es TypeScript puro sin
 * Vue: también la importan los bloques del sitio público (EcosystemEsanCard,
 * ecosystem-esan/types, sub-hero/config) para resolver el token a su color.
 *
 * `class` y `data-edit-target` caen en la raíz: al pulsar el color en el
 * lienzo se resalta el selector entero y el foco va al botón que lo abre.
 */
import {
  computed,
  ref,
  watch,
} from 'vue';

import {
  BASE_SURFACE_COLOR_GROUP,
  BRAND_COLOR_GROUPS,
  DEFAULT_BRAND_COLOR_GROUP,
  DEFAULT_BRAND_COLOR_TOKEN,
  resolveBrandContentToken,
  type BrandColorGroupId,
} from './brandColors';

const props = withDefaults(
  defineProps<{
    modelValue: string;
    label?: string;
    includeSurfaces?: boolean;
  }>(),
  {
    label: 'Color institucional',
    includeSurfaces: false,
  },
);

const emit = defineEmits<{
  (
    event: 'update:modelValue',
    value: string,
  ): void;
}>();

const isOpen = ref(false);

const availableGroups = computed(() =>
  props.includeSurfaces
    ? [...BRAND_COLOR_GROUPS, BASE_SURFACE_COLOR_GROUP]
    : BRAND_COLOR_GROUPS,
);

const availableTokens = computed(() =>
  new Set(availableGroups.value.flatMap((group) => group.colors.map((c) => c.token))),
);

const resolveAliasToken = (value: unknown): unknown =>
  value === '--ds-color-surface-primary' ? '--ds-color-esan-corp' : value;

const normalizeToken = (value: unknown): string => {
  const aliased = resolveAliasToken(value);
  return typeof aliased === 'string' && availableTokens.value.has(aliased)
    ? aliased
    : DEFAULT_BRAND_COLOR_TOKEN;
};

const findGroupForToken = (token: unknown) => {
  const aliased = resolveAliasToken(token);
  if (typeof aliased === 'string') {
    const match = availableGroups.value.find((group) =>
      group.colors.some((color) => color.token === aliased),
    );
    if (match) return match;
  }
  return (
    availableGroups.value.find((group) => group.id === DEFAULT_BRAND_COLOR_GROUP) ??
    availableGroups.value[0]
  );
};

const normalizedValue = computed(() => normalizeToken(props.modelValue));

const initialGroup = findGroupForToken(normalizedValue.value);

const selectedGroupId = ref<BrandColorGroupId>(
  initialGroup?.id ?? DEFAULT_BRAND_COLOR_GROUP,
);

const selectedColorGroup = computed(() =>
  findGroupForToken(normalizedValue.value),
);

const selectedColor = computed(() => {
  const group = selectedColorGroup.value;

  return (
    group.colors.find((color) => color.token === normalizedValue.value) ??
    group.colors[0]
  );
});

const visibleColors = computed(() =>
  (
    availableGroups.value.find((group) => group.id === selectedGroupId.value) ??
    availableGroups.value[0]
  ).colors,
);

const usesDarkContent = computed(
  () =>
    resolveBrandContentToken(normalizedValue.value) === '--ds-color-text-primary',
);

const togglePicker = () => {
  isOpen.value = !isOpen.value;

  if (isOpen.value) {
    selectedGroupId.value = selectedColorGroup.value.id;
  }
};

const selectColor = (token: string) => {
  emit('update:modelValue', normalizeToken(token));

  isOpen.value = false;
};

watch(
  () => props.modelValue,
  (value) => {
    if (!isOpen.value) {
      selectedGroupId.value = findGroupForToken(value).id;
    }
  },
);
</script>

<style scoped>
.brand-color-picker {
  width: 100%;
}

.brand-color-picker__current {
  display: flex;
  align-items: center;

  width: 100%;

  gap: 10px;

  padding: 9px 10px;

  border: 1px solid #d7dde6;
  border-radius: 7px;

  background: #fff;
  color: #1f2733;

  text-align: left;

  cursor: pointer;

  transition:
    border-color 0.15s ease,
    background-color 0.15s ease;
}

.brand-color-picker__current:hover,
.brand-color-picker__current.is-open {
  border-color: #aab4c2;
  background: #f8f9fb;
}

.brand-color-picker__swatch {
  flex: 0 0 auto;

  width: 26px;
  height: 26px;

  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 5px;
}

.brand-color-picker__current-content {
  display: flex;
  flex: 1;
  flex-direction: column;

  min-width: 0;
}

.brand-color-picker__current-content strong {
  overflow: hidden;

  color: #1f2733;

  font-size: 12px;
  font-weight: 700;

  text-overflow: ellipsis;
  white-space: nowrap;
}

.brand-color-picker__current-content small {
  overflow: hidden;

  margin-top: 1px;

  color: #778292;

  font-size: 10.5px;

  text-overflow: ellipsis;
  white-space: nowrap;
}

.brand-color-picker__current-action {
  display: flex;
  flex: 0 0 auto;
  align-items: center;

  gap: 5px;

  color: #6b7688;

  font-size: 10.5px;
  font-weight: 600;
}

.brand-color-picker__current-action i {
  font-size: 11px;

  transition: transform 0.15s ease;
}

.brand-color-picker__current-action i.is-open {
  transform: rotate(180deg);
}

.brand-color-picker__panel {
  margin-top: 8px;
  padding: 10px;

  border: 1px solid #dde3ec;
  border-radius: 7px;

  background: #f8f9fb;
}

.brand-color-picker__options {
  display: flex;
  flex-direction: column;

  gap: 6px;
}

.brand-color-picker__option {
  display: flex;
  align-items: center;

  width: 100%;

  gap: 9px;

  padding: 7px 8px;

  border: 1px solid #dde3ec;
  border-radius: 6px;

  background: #fff;
  color: #303846;

  text-align: left;

  cursor: pointer;

  transition:
    border-color 0.15s ease,
    background-color 0.15s ease;
}

.brand-color-picker__option:hover {
  border-color: #aeb8c6;

  background: #f4f6fa;
}

.brand-color-picker__option.is-active {
  border-color: #697586;

  background: #eef1f5;
}

.brand-color-picker__option .brand-color-picker__swatch {
  width: 22px;
  height: 22px;
}

.brand-color-picker__option-label {
  flex: 1;

  min-width: 0;

  font-size: 11.5px;
  font-weight: 600;
}

.brand-color-picker__check {
  flex: 0 0 auto;

  color: #303846;

  font-size: 14px;
}

.brand-color-picker__hint {
  margin: 8px 0 0;

  color: #6b7688;

  font-size: 10.5px;
  line-height: 1.4;
}
</style>