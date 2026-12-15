<template>
  <section class="program-portfolio">
    <div class="program-portfolio__container">
      <header
        v-if="content.eyebrow || content.title || safeSubtitle"
        class="program-portfolio__header"
      >
        <AtomEyebrow
          v-if="content.eyebrow"
          as="p"
          variant="dark"
          class="program-portfolio__eyebrow"
          v-bind="edit('eyebrow')"
        >
          {{ content.eyebrow }}
        </AtomEyebrow>

        <AtomHeading
          v-if="content.title"
          :level="2"
          size="h2"
          weight="semibold"
          class="program-portfolio__title"
          v-bind="edit('title')"
        >
          {{ content.title }}
        </AtomHeading>

        <span
          v-if="content.title"
          class="program-portfolio__rule"
          aria-hidden="true"
        ></span>

        <div
          v-if="safeSubtitle"
          class="program-portfolio__subtitle"
          v-html="safeSubtitle"
          v-bind="edit('subtitle')"
        ></div>
      </header>

      <div
        v-for="(group, gIndex) in content.groups"
        :key="group.id"
        class="program-portfolio__group"
        v-bind="edit(`groups.${gIndex}`)"
      >
        <AtomHeading
          v-if="group.title"
          :level="3"
          size="h3"
          weight="semibold"
          class="program-portfolio__group-title"
          v-bind="edit('.title')"
        >
          {{ group.title }}
        </AtomHeading>

        <div
          v-if="group.cards.length"
          :ref="(el) => setTrackRef(gIndex, el as HTMLElement | null)"
          class="program-portfolio__grid"
          @scroll.passive="onTrackScroll(gIndex)"
        >
          <div
            v-for="(slide, sIndex) in chunkCards(group.cards)"
            :key="`${group.id}-slide-${sIndex}`"
            class="program-portfolio__slide"
          >
            <AtomLink
              v-for="card in slide"
              :key="card.card.id"
              :href="card.card.url || undefined"
              :target="card.card.target || undefined"
              as="article"
              class="program-portfolio__card"
              :class="{ 'is-clickable': Boolean(card.card.url) }"
              :style="{ '--pp-accent': `var(${card.card.colorToken})` }"
              v-bind="edit(`.cards.${card.cardIndex}`)"
            >
              <div class="program-portfolio__media" v-bind="edit('.image')">
                <img
                  v-if="card.card.image"
                  :src="card.card.image"
                  :alt="card.card.imageAlt || card.card.title"
                  class="program-portfolio__img image-focus-responsive"
                  :style="imageFocusProfilesStyle(card.card.imageFocusProfiles)"
                  loading="lazy"
                  decoding="async"
                />
                <div v-else class="program-portfolio__placeholder">
                  <AtomIcon name="image" :size="24" aria-hidden="true" />
                  <span>Lienzo para imagen</span>
                </div>
                <span class="program-portfolio__lip" aria-hidden="true"></span>
              </div>

              <div class="program-portfolio__card-body">
                <h4
                  v-if="card.card.title"
                  class="program-portfolio__card-title"
                  v-bind="edit('.title')"
                >
                  {{ card.card.title }}
                </h4>
                <span class="program-portfolio__arrow" aria-hidden="true">
                  <AtomIcon name="chevron-right" :size="20" />
                </span>
              </div>
            </AtomLink>
          </div>
        </div>

        <div
          v-if="chunkCards(group.cards).length > 1"
          class="program-portfolio__dots"
          role="tablist"
          :aria-label="`Navegación de ${group.title || 'tarjetas'}`"
        >
          <button
            v-for="(_, sIndex) in chunkCards(group.cards)"
            :key="`${group.id}-dot-${sIndex}`"
            type="button"
            class="program-portfolio__dot"
            :class="{ 'is-active': (activeSlides[gIndex] ?? 0) === sIndex }"
            :aria-label="`Ir al grupo ${sIndex + 1}`"
            @click="scrollToSlide(gIndex, sIndex)"
          ></button>
        </div>
      </div>

      <p
        v-if="content.footnote"
        class="program-portfolio__footnote"
        v-bind="edit('footnote')"
      >
        {{ content.footnote }}
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import AtomEyebrow from '../../../atoms/AtomEyebrow.vue';
import AtomHeading from '../../../atoms/AtomHeading.vue';
import AtomIcon from '../../../atoms/AtomIcon.vue';
import AtomLink from '../../../atoms/AtomLink.vue';
import { useEditTarget } from '../../../../core/editFocus';
import { imageFocusProfilesStyle } from '../../../../helpers/imageFocus';
import { sanitizeRichHtml } from '../../../../helpers/sanitizeRichHtml';
import {
  normalizeProgramPortfolioData,
  type ProgramPortfolioCard,
  type ProgramPortfolioData,
} from './shared/types';

const props = defineProps<{ data?: Partial<ProgramPortfolioData> }>();

const edit = useEditTarget();
const content = computed(() => normalizeProgramPortfolioData(props.data));
const safeSubtitle = computed(() => sanitizeRichHtml(content.value.subtitle));

const trackRefs = ref<Record<number, HTMLElement | null>>({});
const activeSlides = reactive<Record<number, number>>({});

const setTrackRef = (gIndex: number, el: HTMLElement | null) => {
  trackRefs.value[gIndex] = el;
};

const chunkCards = (cards: ProgramPortfolioCard[]) => {
  const slides: Array<Array<{ card: ProgramPortfolioCard; cardIndex: number }>> = [];
  for (let i = 0; i < cards.length; i += 2) {
    const pair = [{ card: cards[i], cardIndex: i }];
    if (cards[i + 1]) {
      pair.push({ card: cards[i + 1], cardIndex: i + 1 });
    }
    slides.push(pair);
  }
  return slides;
};

const onTrackScroll = (gIndex: number) => {
  const el = trackRefs.value[gIndex];
  if (!el || !el.clientWidth) return;
  activeSlides[gIndex] = Math.round(el.scrollLeft / el.clientWidth);
};

const scrollToSlide = (gIndex: number, slideIndex: number) => {
  const el = trackRefs.value[gIndex];
  if (!el) return;
  activeSlides[gIndex] = slideIndex;
  el.scrollTo({ left: slideIndex * el.clientWidth, behavior: 'smooth' });
};
</script>
