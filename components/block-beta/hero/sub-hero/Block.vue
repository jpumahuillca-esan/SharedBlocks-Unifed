<template>
  <section class="subhero" :style="panelColorStyle">
    <SubHeroBackground
      :image="image"
      :image-alt="imageAlt"
      :image-focus-x="imageFocusX"
      :image-focus-y="imageFocusY"
      :image-focus-profiles="imageFocusProfiles"
      :panel-style="panelColorStyle"
    />

    <SubHeroContent
      :logo="logo"
      :logo-alt="logoAlt"
      :eyebrow="eyebrow"
      :show-eyebrow-dot="showEyebrowDot"
      :eyebrow-as-h1="eyebrowAsH1"
      :title="title"
      :desc="desc"
    />
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import SubHeroBackground from './shared/SubHeroBackground.vue';
import SubHeroContent from './shared/SubHeroContent.vue';
import {
  resolvePanelColorToken,
  resolvePanelContentToken,
} from './shared/config';
import { normalizeHeroLogo } from '../_shared/types';

const props = defineProps<{ data: any }>();

const logo = computed(() => normalizeHeroLogo(props.data?.logo));
const logoAlt = computed(() => props.data?.logoAlt ?? '');
const eyebrow = computed(() => props.data?.eyebrow ?? '');
const showEyebrowDot = computed(() => props.data?.showEyebrowDot !== false);
const eyebrowAsH1 = computed(() => props.data?.eyebrowAsH1 === true);
const title = computed(() => props.data?.title ?? '');
const desc = computed(() => props.data?.desc ?? '');
const image = computed(() => props.data?.image ?? '');
const imageAlt = computed(() => props.data?.imageAlt ?? '');
const imageFocusX = computed(() => props.data?.imageFocusX ?? 50);
const imageFocusY = computed(() => props.data?.imageFocusY ?? 50);
const imageFocusProfiles = computed(() =>
  props.data?.imageFocusProfiles ?? {
    web: { x: imageFocusX.value, y: imageFocusY.value },
    tablet: { x: imageFocusX.value, y: imageFocusY.value },
    mobile: { x: imageFocusX.value, y: imageFocusY.value },
  },
);

const panelColorToken = computed(() => resolvePanelColorToken(props.data));
const panelContentToken = computed(() => resolvePanelContentToken(props.data));

const panelColorStyle = computed(() => ({
  backgroundColor: `var(${panelColorToken.value})`,
  '--subhero-text-color': `var(${panelContentToken.value})`,
}));
</script>
