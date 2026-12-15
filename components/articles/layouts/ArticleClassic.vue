<template>
    <article class="container py-5">
        <div class="row justify-content-center">
            <div class="col-lg-8">
                <div class="mb-4 text-center">
                    <span v-if="data.category_name" class="badge bg-primary mb-3">{{ data.category_name }}</span>
                    <AtomHeading :level="1" class="fw-bold display-5 mb-3">{{ data.title }}</AtomHeading>
                    <AtomText v-if="data.excerpt" class="lead text-muted">{{ data.excerpt }}</AtomText>
                    
                    <div class="d-flex align-items-center justify-content-center gap-3 mt-4 text-muted small">
                        <div v-if="authorName" class="d-flex align-items-center">
                            <img v-if="authorAvatar" :src="formatImageUrl(authorAvatar)" class="rounded-circle me-2" width="30" height="30" style="object-fit: cover;" loading="lazy" decoding="async">
                            <span class="fw-bold text-dark">{{ authorName }}</span>
                        </div>
                        <span>|</span>
                        <span><i class="las la-calendar"></i> {{ formatDate(data.start_date) }}</span>
                        <span>|</span>
                        <span><i class="las la-clock"></i> {{ readTime }}</span>
                    </div>
                </div>

                <img v-if="data.featured_image_path" :src="formatImageUrl(data.featured_image_path)" class="img-fluid rounded-4 shadow-sm w-100 mb-5 object-fit-cover" style="max-height: 500px;" :alt="data.title" decoding="async">

                <div class="article-content fs-5" style="line-height: 1.8;" v-html="htmlContent"></div>
                
                <!-- Pastillas de Tags / Temas Relacionados -->
                <div v-if="tagsList && tagsList.length > 0" class="mt-5 pt-4 border-top">
                    <span class="d-block small text-muted text-uppercase fw-bold mb-2">
                        <i class="las la-tags text-primary me-1"></i> Temas relacionados:
                    </span>
                    <div class="d-flex flex-wrap gap-2">
                        <AtomLink
                            v-for="tag in tagsList"
                            :key="tag.id || tag.slug"
                            :to="`/tema/${tag.slug}/`"
                            class="badge bg-light text-dark border text-decoration-none py-2 px-3 d-inline-flex align-items-center gap-1 shadow-sm hover-primary"
                            style="font-size: 0.85rem;"
                        >
                            <i class="las la-tag text-muted"></i>
                            {{ tag.name }}
                        </AtomLink>
                    </div>
                </div>
            </div>
        </div>
    </article>
</template>

<script setup lang="ts">
import AtomHeading from '../../atoms/AtomHeading.vue';
import AtomText from '../../atoms/AtomText.vue';
import AtomLink from '../../atoms/AtomLink.vue';
import { computed } from 'vue';
import { formatImageUrl } from '../../../helpers/url';
import { addLazyLoadingToHtmlImages } from '../../../helpers/lazyHtmlImages';

const props = defineProps({
    data: { type: Object, required: true }
});

const bodyData = computed(() => {
    let parsed = props.data.body || props.data.content_blocks;
    if (typeof parsed === 'string') {
        try { parsed = JSON.parse(parsed); } catch (e) { parsed = {}; }
    }
    return parsed || {};
});

const htmlContent = computed(() => addLazyLoadingToHtmlImages(bodyData.value.html || ''));
const authorName = computed(() => bodyData.value.author?.name || '');
const authorAvatar = computed(() => bodyData.value.author?.avatar || '');
const readTime = computed(() => bodyData.value.extra?.read_time || '5 min');

const tagsList = computed(() => {
    const p = props.data;
    const rawTags = p.tags || p.article?.tags || bodyData.value.tags || bodyData.value.extra?.tags || [];
    if (!Array.isArray(rawTags)) return [];
    return rawTags.map((t: any) => {
        if (typeof t === 'string') {
            const cleanSlug = t.toLowerCase().trim().replace(/ /g, '-').replace(/[^\w-]+/g, '');
            return { id: t, name: t, slug: cleanSlug };
        }
        return {
            id: t.id,
            name: t.name,
            slug: t.slug || String(t.name).toLowerCase().trim().replace(/ /g, '-').replace(/[^\w-]+/g, ''),
        };
    });
});

const formatDate = (dateString: string) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });
};
</script>

<style scoped>
.article-content :deep(img) { max-width: 100%; height: auto; border-radius: 8px; margin: 1.5rem 0; }
.article-content :deep(blockquote) { border-left: 4px solid #0d6efd; padding-left: 1rem; color: #6c757d; font-style: italic; }
.hover-primary {
    transition: all 0.2s ease-in-out;
}
.hover-primary:hover {
    background-color: #0d6efd !important;
    color: #ffffff !important;
    border-color: #0d6efd !important;
}
.hover-primary:hover i {
    color: #ffffff !important;
}
</style>
