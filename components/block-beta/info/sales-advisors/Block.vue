<template>
  <section class="sales-advisors-section">
    <div class="sales-advisors__container">
      <header
        v-if="content.title || content.subtitle"
        class="sales-advisors__header"
      >
        <AtomHeading
          v-if="content.title"
          v-bind="edit('title')"
          :level="2"
          size="h2"
          weight="semibold"
          class="sales-advisors__title"
        >
          {{ content.title }}
        </AtomHeading>

        <span
          v-if="content.title"
          class="sales-advisors__rule"
          aria-hidden="true"
        ></span>

        <AtomText
          v-if="content.subtitle"
          v-bind="edit('subtitle')"
          size="body-lg"
          weight="regular"
          class="sales-advisors__subtitle"
        >
          {{ content.subtitle }}
        </AtomText>
      </header>

      <div class="sales-advisors__body">
        <AtomHeading
          v-if="content.groupTitle"
          v-bind="edit('groupTitle')"
          :level="3"
          size="h5"
          weight="semibold"
          class="sales-advisors__group-title"
        >
          {{ content.groupTitle }}
        </AtomHeading>

        <div
          v-if="content.regions.length"
          class="sales-advisors__grid"
          :class="`sales-advisors__grid--cols-${content.columns}`"
          :style="{
            '--sa-accent-color': `var(${content.accentColorToken})`,
            '--sa-columns': String(content.columns),
          }"
        >
          <article
            v-for="(region, regionIndex) in content.regions"
            :key="region.id"
            v-bind="edit(`regions.${regionIndex}`)"
            class="sales-advisors__card"
          >
            <AtomHeading
              v-if="region.regionName"
              v-bind="edit('.regionName')"
              :level="4"
              size="h6"
              weight="bold"
              class="sales-advisors__region-title"
            >
              {{ region.regionName }}
            </AtomHeading>

            <ul v-if="region.advisors.length" class="sales-advisors__list">
              <li
                v-for="(advisor, advisorIndex) in region.advisors"
                :key="advisor.id"
                v-bind="edit(`.advisors.${advisorIndex}`)"
                class="sales-advisors__advisor"
              >
                <AtomText
                  v-if="advisor.name"
                  v-bind="edit('.name')"
                  as="p"
                  size="body"
                  weight="bold"
                  color="secondary"
                  class="sales-advisors__advisor-name"
                >
                  {{ advisor.name }}
                </AtomText>

                <div class="sales-advisors__contacts">
                  <AtomLink
                    v-if="advisor.whatsappLabel"
                    v-bind="edit('.whatsappLabel')"
                    as="span"
                    :href="resolveWhatsAppHref(advisor) || undefined"
                    target="_blank"
                    class="sales-advisors__contact-link"
                  >
                    <AtomIcon name="message-circle" :size="16" aria-hidden="true" />
                    <span>{{ advisor.whatsappLabel }}</span>
                  </AtomLink>

                  <AtomLink
                    v-if="advisor.phone"
                    v-bind="edit('.phone')"
                    as="span"
                    :href="resolvePhoneHref(advisor.phone) || undefined"
                    class="sales-advisors__contact-link"
                  >
                    <AtomIcon name="phone" :size="16" aria-hidden="true" />
                    <span>{{ advisor.phone }}</span>
                  </AtomLink>

                  <AtomLink
                    v-if="advisor.email"
                    v-bind="edit('.email')"
                    as="span"
                    :href="`mailto:${advisor.email}`"
                    class="sales-advisors__contact-link"
                  >
                    <AtomIcon name="mail" :size="16" aria-hidden="true" />
                    <span>{{ advisor.email }}</span>
                  </AtomLink>
                </div>
              </li>
            </ul>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import AtomHeading from '../../../atoms/AtomHeading.vue';
import AtomIcon from '../../../atoms/AtomIcon.vue';
import AtomLink from '../../../atoms/AtomLink.vue';
import AtomText from '../../../atoms/AtomText.vue';
import { useEditTarget } from '../../../../core/editFocus';
import {
  normalizeSalesAdvisorsData,
  type SalesAdvisorContact,
  type SalesAdvisorsData,
} from './shared/types';

const props = defineProps<{ data?: Partial<SalesAdvisorsData> }>();

const edit = useEditTarget();
const content = computed(() => normalizeSalesAdvisorsData(props.data));

const resolvePhoneHref = (phone: string): string => {
  const digits = String(phone || '').replace(/[^\d+]/g, '');
  return digits ? `tel:${digits}` : '';
};

const resolveWhatsAppHref = (advisor: SalesAdvisorContact): string => {
  if (advisor.whatsappUrl) return advisor.whatsappUrl;
  const digits = String(advisor.phone || '').replace(/\D/g, '');
  return digits ? `https://wa.me/${digits}` : '';
};
</script>
