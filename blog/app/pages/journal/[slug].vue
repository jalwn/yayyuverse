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
  articlePublishedTime: () => post.value.publishedDate,
})
useSocialMeta({
  title: () => post.value.title,
  description: () => post.value.excerpt,
  image: () => post.value.cover?.url,
  imageAlt: () => post.value.cover?.alt,
  type: 'article',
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
