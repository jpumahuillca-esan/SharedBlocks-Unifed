<template>
  <div class="subhero__background">
    <div class="subhero__brand" :style="panelStyle" v-bind="edit('panelColorToken')"></div>

    <div class="subhero__media" v-bind="edit('image')">
      <img
        v-if="image"
        :src="image"
        :alt="imageAlt"
        width="880"
        height="360"
        class="image-focus-responsive"
        loading="eager"
        fetchpriority="high"
        :style="imageFocusProfilesStyle(imageFocusProfiles, imageFocusX, imageFocusY)"
      />
      <div v-else class="subhero__media-placeholder">
        <AtomIcon name="image" :size="36" aria-hidden="true" />
        <span>Lienzo para imagen</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import AtomIcon from '../../../../atoms/AtomIcon.vue';
import { useEditTarget } from '../../../../../core/editFocus';
import {
  imageFocusProfilesStyle,
  type ImageFocusProfiles,
} from '../../../../../helpers/imageFocus';

/* Marcas para el enfoque de campos del constructor (core/editFocus.ts). */
const edit = useEditTarget();

withDefaults(
  defineProps<{
    image: string;
    imageAlt?: string;
    imageFocusX?: number;
    imageFocusY?: number;
    imageFocusProfiles?: ImageFocusProfiles;
    panelStyle: Record<string, string>;
  }>(),
  {
    imageAlt: '',
    imageFocusX: 50,
    imageFocusY: 50,
    imageFocusProfiles: undefined,
  }
);
</script>
