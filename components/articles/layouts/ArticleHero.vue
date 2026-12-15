<template>
    <article class="w-100 bg-white">
        <div class="position-relative text-white d-flex align-items-end mb-5" style="min-height: 450px;">
            <div class="position-absolute w-100 h-100 top-0 start-0" 
                 :style="{ 
                     backgroundImage: data.featured_image_path ? `url(${formatImageUrl(data.featured_image_path)})` : 'none', 
                     backgroundSize: 'cover', 
                     backgroundPosition: 'center',
                     backgroundColor: '#2d3748'
                 }">
                <div class="position-absolute w-100 h-100 top-0 start-0 bg-dark" style="opacity: 0.7;"></div>
            </div>

            <div class="container position-relative z-1 pb-5">
                <div class="row justify-content-center text-center text-md-start">
                    <div class="col-lg-8 mx-auto mx-md-0">
                        <span v-if="data.category_name" class="badge bg-danger mb-3 px-3 py-2 text-uppercase fw-bold tracking-wide">
                            {{ data.category_name }}
                        </span>
                        
                        <AtomHeading :level="1" class="fw-bold display-4 text-white mb-3" style="line-height: 1.2; word-break: break-word;">
                            {{ data.title || 'Título de la Noticia' }}
                        </AtomHeading>
                        
                        <AtomText v-if="data.excerpt" class="lead text-light mb-4 opacity-75">
                            {{ data.excerpt }}
                        </AtomText>
                        
                        <div class="d-flex align-items-center justify-content-center justify-content-md-start gap-3 mt-4">
                            <img v-if="authorAvatar" 
                                 :src="formatImageUrl(authorAvatar)" 
                                 class="rounded-circle border border-2 border-white shadow-sm" 
                                 width="48" height="48" 
                                 style="object-fit: cover;" alt="Autor" loading="lazy" decoding="async">
                            <div class="text-start">
                                <span class="fw-bold d-block fs-6">{{ authorName || 'Redacción' }}</span>
                                <span class="text-light opacity-75 small">
                                    {{ formatDate(data.start_date) || 'Fecha de publicación' }} 
                                    <span v-if="readTime" class="ms-2 border-start ps-2 border-secondary">
                                        <i class="las la-clock me-1"></i>{{ readTime }}
                                    </span>
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="container pb-5 mb-5">
            <div class="row justify-content-center">
                <div class="col-lg-8">
                    
                    <div v-if="htmlContent" class="article-content" v-html="htmlContent"></div>
                    
                    <div v-else class="text-muted fst-italic py-5 text-center border border-dashed rounded bg-light">
                        El contenido de la noticia aparecerá aquí...
                    </div>

                    <!-- Pastillas de Tags / Temas Relacionados -->
                    <div v-if="tagsList && tagsList.length > 0" class="mt-5 pt-4 border-top">
                        <span class="d-block small text-muted text-uppercase fw-bold mb-2">
                            <i class="las la-tags text-danger me-1"></i> Temas relacionados:
                        </span>
                        <div class="d-flex flex-wrap gap-2">
                            <AtomLink
                                v-for="tag in tagsList"
                                :key="tag.id || tag.slug"
                                :to="`/tema/${tag.slug}/`"
                                class="badge bg-light text-dark border text-decoration-none py-2 px-3 d-inline-flex align-items-center gap-1 shadow-sm hover-danger"
                                style="font-size: 0.85rem;"
                            >
                                <i class="las la-tag text-muted"></i>
                                {{ tag.name }}
                            </AtomLink>
                        </div>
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
const readTime = computed(() => bodyData.value.extra?.read_time || '');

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
/* Utilidad visual temporal si está vacío */
.border-dashed { border-style: dashed !important; border-width: 2px !important; border-color: #dee2e6; }
.tracking-wide { letter-spacing: 0.05em; }

/* Estilos refinados para el contenido inyectado por v-html */
.article-content {
    font-size: 1.15rem;
    line-height: 1.8;
    color: #334155;
    
    word-wrap: break-word;
    overflow-wrap: break-word;
    white-space: pre-wrap; 
}

.article-content :deep(p) {
    margin-bottom: 1.5rem;
}

.article-content :deep(h2), 
.article-content :deep(h3) {
    color: #0f172a;
    font-weight: 700;
    margin-top: 2.5rem;
    margin-bottom: 1rem;
}

.article-content :deep(img) {
    max-width: 100%;
    height: auto;
    border-radius: 12px;
    margin: 2rem 0;
}

.article-content :deep(a) {
    color: #dc3545; 
    text-decoration: none;
    border-bottom: 1px solid currentColor;
    transition: opacity 0.2s;
}

.article-content :deep(a:hover) {
    opacity: 0.8;
}

.hover-danger {
    transition: all 0.2s ease-in-out;
}
.hover-danger:hover {
    background-color: #dc3545 !important;
    color: #ffffff !important;
    border-color: #dc3545 !important;
}
.hover-danger:hover i {
    color: #ffffff !important;
}
</style>
