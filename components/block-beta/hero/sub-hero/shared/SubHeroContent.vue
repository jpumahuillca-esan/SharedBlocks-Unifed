<template>
  <div class="subhero__inner">
    <div class="subhero__columns">
      <div class="subhero__content">
        <!-- Logo opcional antes del antetítulo (Figma 240×63px Desktop/Tablet, 200×48px Mobile). -->
        <img
          v-if="logo"
          :src="logo"
          :alt="logoAlt || ''"
          class="subhero__logo"
          width="240"
          height="63"
          decoding="async"
          v-bind="edit('logo')"
        />

        <!--
          SWITCH ACTIVADO:
          el antetítulo pasa a ser el H1.

          AtomEyebrow mantiene exactamente
          sus estilos visuales.
        -->
        <h1
          v-if="eyebrow && eyebrowAsH1"
          class="subhero__eyebrow-heading"
          v-bind="edit('eyebrow')"
        >
          <AtomEyebrow
            variant="inverse"
            :show-dot="showEyebrowDot"
            class="subhero__eyebrow"
          >
            {{ eyebrow }}
          </AtomEyebrow>
        </h1>

        <!--
          SWITCH DESACTIVADO:
          comportamiento normal.
        -->
        <AtomEyebrow
          v-else-if="eyebrow"
          v-bind="edit('eyebrow')"
          variant="inverse"
          :show-dot="showEyebrowDot"
          class="subhero__eyebrow"
        >
          {{ eyebrow }}
        </AtomEyebrow>

        <!--
          Por defecto:
          h1

          Si eyebrow es H1:
          div

          AtomHeading mantiene exactamente
          el mismo diseño visual.
        -->
        <AtomHeading
          v-if="title"
          :as="eyebrowAsH1 ? 'div' : 'h1'"
          size="h1"
          weight="semibold"
          class="subhero__title"
          v-bind="edit('title')"
        >
          {{ title }}
        </AtomHeading>

        <AtomText
          v-if="desc"
          size="body-lg"
          class="subhero__desc"
          v-bind="edit('desc')"
        >
          {{ desc }}
        </AtomText>
      </div>

      <div
        class="subhero__empty"
        aria-hidden="true"
      ></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import AtomEyebrow from '../../../../atoms/AtomEyebrow.vue';
import AtomHeading from '../../../../atoms/AtomHeading.vue';
import AtomText from '../../../../atoms/AtomText.vue';
import { useEditTarget } from '../../../../../core/editFocus';

/* Marcas para el enfoque de campos del constructor (core/editFocus.ts). */
const edit = useEditTarget();

withDefaults(
  defineProps<{
    logo?: string;
    logoAlt?: string;
    eyebrow: string;
    showEyebrowDot?: boolean;
    eyebrowAsH1?: boolean;
    title: string;
    desc: string;
  }>(),
  {
    showEyebrowDot: true,
    eyebrowAsH1: false
  }
);
</script>