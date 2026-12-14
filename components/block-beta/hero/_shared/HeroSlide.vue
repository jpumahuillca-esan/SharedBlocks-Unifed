<template>
  <div class="hero__slide" :class="{ 'hero__slide--photo': image }">
    <div class="hero__media" v-bind="edit('.image')">
      <!-- Sin imagen no se emite <img>: un src vacío da un icono roto. -->
      <img
        v-if="image"
        :src="image"
        :alt="imageAlt || ''"
        :class="{ 'image-focus-responsive': imageFocusProfiles }"
        :style="imageFocusProfiles
          ? imageFocusProfilesStyle(imageFocusProfiles, imageFocusX, imageFocusY)
          : imageFocusStyle(imageFocusX, imageFocusY)"
        :loading="eager ? 'eager' : 'lazy'"
      />
    </div>

    <div class="hero__inner">
      <div class="hero__content">
        <!-- Logo opcional antes del antetítulo (Figma Hero-Program-CF: 240×63px Desktop/Tablet, 200×48px Mobile). -->
        <img
          v-if="logo"
          :src="logo"
          :alt="logoAlt || ''"
          class="hero__logo"
          :style="logoStyle"
          width="240"
          height="63"
          :loading="eager ? 'eager' : 'lazy'"
          decoding="async"
          v-bind="edit('.logo')"
        />

        <h1 v-if="seoHeadingSource === 'eyebrow-title'" class="hero__combined-heading">
          <AtomText
            v-if="eyebrow"
            as="span"
            size="body-compact"
            :class="['hero__eyebrow', { 'hero__eyebrow--no-rule': !showEyebrowRule }]"
            v-bind="edit('.eyebrow')"
          >
            {{ eyebrow }}
          </AtomText>
          <AtomHeading v-if="title" as="span" size="h1" weight="bold" class="hero__title" v-bind="edit('.title')">
            {{ title }}
          </AtomHeading>
        </h1>

        <AtomText
          v-if="eyebrow && seoHeadingSource !== 'eyebrow-title'"
          :as="seoHeadingSource === 'eyebrow' ? 'h1' : 'p'"
          size="body-compact"
          :class="['hero__eyebrow', { 'hero__eyebrow--no-rule': !showEyebrowRule }]"
          v-bind="edit('.eyebrow')"
        >
          {{ eyebrow }}
        </AtomText>

        <!-- Subtítulo opcional encima del título (sin filete, ej. "Expande tus habilidades con") -->
        <AtomHeading
          v-if="subtitle"
          as="p"
          size="h6"
          weight="regular"
          class="hero__subtitle"
          v-bind="edit('.subtitle')"
        >
          {{ subtitle }}
        </AtomHeading>

        <!-- AtomHeading conserva el estilo visual cuando cambia su etiqueta a H1. -->
        <AtomHeading
          v-if="title && seoHeadingSource !== 'eyebrow-title'"
          :as="seoHeadingSource === 'title' ? 'h1' : 'p'"
          size="h1"
          weight="bold"
          class="hero__title"
          v-bind="edit('.title')"
        >
          {{ title }}
        </AtomHeading>

        <span
          v-if="badgeText"
          class="hero__badge"
          :style="badgeStyle"
          v-bind="edit('.badgeText')"
        >
          {{ badgeText }}
        </span>

        <!-- Opcional, según la maqueta (admite saltos de línea, negrita y listas). -->
        <div
          v-if="sanitizedDesc"
          class="hero__desc hero__desc--rich"
          v-bind="edit('.desc')"
          v-html="sanitizedDesc"
        ></div>

        <div v-if="primary.label || secondary.label" class="hero__actions">
          <AtomButton v-if="primary.label" variant="primary" :href="primary.url || undefined" :target="primary.target" v-bind="edit('.primary.label')">
            <AtomIcon v-if="primary.icon && primary.iconPosition === 'start'" :name="primary.icon" :size="16" aria-hidden="true" />
            {{ primary.label }}
            <AtomIcon v-if="primary.icon && primary.iconPosition === 'end'" :name="primary.icon" :size="16" aria-hidden="true" />
          </AtomButton>

          <!-- Opcional, según la maqueta. -->
          <AtomButton
            v-if="secondary.label"
            variant="secondary"
            v-bind="edit('.secondary.label')"
            negative
            :href="secondary.url || undefined"
            :target="secondary.target"
          >
            <AtomIcon v-if="secondary.icon && secondary.iconPosition === 'start'" :name="secondary.icon" :size="16" aria-hidden="true" />
            {{ secondary.label }}
            <AtomIcon v-if="secondary.icon && secondary.iconPosition === 'end'" :name="secondary.icon" :size="16" aria-hidden="true" />
          </AtomButton>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * Una diapositiva de la portada: foto de fondo y, sobre ella, el bloque de
 * texto con sus acciones.
 *
 * Se compone de átomos (AtomHeading, AtomText, AtomButton) en lugar de marcado
 * plano: el tamaño de un titular, la familia de un párrafo y la forma de un
 * botón se deciden en un solo sitio para toda la librería. La hoja de estilos
 * solo aporta el encuadre y el color, que es lo que depende de ir sobre foto.
 *
 * No usa AtomEyebrow a propósito: ese átomo impone mayúsculas y un punto
 * decorativo que la maqueta de la portada no lleva.
 */
import { computed } from 'vue';
import AtomHeading from '../../../atoms/AtomHeading.vue';
import AtomText from '../../../atoms/AtomText.vue';
import AtomButton from '../../../atoms/AtomButton.vue';
import AtomIcon from '../../../atoms/AtomIcon.vue';
import type { HeroAction, HeroSeoHeadingSource } from './types';
import {
  imageFocusProfilesStyle,
  imageFocusStyle,
  type ImageFocusProfiles,
} from '../../../../helpers/imageFocus';
import { sanitizeRichHtml } from '../../../../helpers/sanitizeRichHtml';
import { resolveBrandContentToken } from '../../../editor-beta/EditorBrandColor/brandColors';
import { useEditTarget } from '../../../../core/editFocus';

/* Marcas para el enfoque de campos del constructor (core/editFocus.ts). */
const edit = useEditTarget();

const props = withDefaults(
  defineProps<{
    seoHeadingSource: HeroSeoHeadingSource;
    logo?: string;
    logoAlt?: string;
    logoHeight?: number;
    eyebrow: string;
    showEyebrowRule?: boolean;
    subtitle?: string;
    title: string;
    badgeText?: string;
    badgeColorToken?: string;
    desc: string;
    image: string;
    imageAlt: string;
    /** Punto focal de la foto (0-100). Sin ellos la foto no lleva `object-position`. */
    imageFocusX?: number;
    imageFocusY?: number;
    imageFocusProfiles?: ImageFocusProfiles;
    primary: HeroAction;
    secondary: HeroAction;
    /** La primera se carga de inmediato: está a la vista al abrir la página. */
    eager?: boolean;
  }>(),
  { eager: false, showEyebrowRule: true },
);

const sanitizedDesc = computed(() => sanitizeRichHtml(props.desc));
const logoStyle = computed(() =>
  props.logoHeight ? { '--hero-logo-max-h': `${props.logoHeight}px` } : undefined,
);
const badgeStyle = computed(() => {
  const token = String(props.badgeColorToken || '').trim() || '--ds-color-gsb-mba-secondary';
  return {
    '--hero-badge-bg': `var(${token})`,
    '--hero-badge-color': `var(${resolveBrandContentToken(token)})`,
  };
});
</script>
