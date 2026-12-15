<script setup lang="ts">
const route = useRoute()
const slug = route.params.slug as string

const { data, error } = await usePost(slug)

if (error.value || !data.value || data.value.post.kind !== 'journal') {
  throw createError({
    statusCode: 404,
    statusMessage: 'Journal entry not found',
    fatal: true,
  })
}

const post = computed(() => data.value!.post)
const related = computed(() => data.value!.related)

useSeoMeta({
  title: () => post.value.title,
  description: () => post.value.excerpt,
  ogTitle: () => post.value.title,
  ogDescription: () => post.value.excerpt,
  ogType: 'article',
  ogImage: () => post.value.cover?.url,
  articlePublishedTime: () => post.value.publishedDate,
  twitterCard: 'summary_large_image',
})
</script>

<template>
  <PostDetailView
    :post="post"
    :related="related"
    back-to="/journal"
    back-label="All journal entries"
    related-eyebrow="Keep reading"
    related-title="More from the journal"
    related-link-label="Journal"
  />
</template>
