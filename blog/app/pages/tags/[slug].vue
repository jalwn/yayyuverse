<script setup lang="ts">
const route = useRoute()
const slug = route.params.slug as string

const { data: tags, error: tagsError } = await useTags()
const { data: posts, error: postsError } = await usePosts()

if (tagsError.value || postsError.value) {
  throw createError({
    statusCode: 503,
    statusMessage: 'The content service is temporarily unavailable.',
    fatal: true,
  })
}

const tag = computed(() => (tags.value ?? []).find(item => item.slug === slug) ?? null)

if (!tag.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Topic not found',
    fatal: true,
  })
}

const tagPosts = computed(() => (posts.value ?? []).filter(post => post.tags.some(item => item.slug === slug)))

const title = computed(() => tag.value ? `${tag.value.name} — Topic` : 'Topic')
const description = computed(() => tag.value ? `Posts and journal entries tagged ${tag.value.name} by Yayyu.` : '')

useSeoMeta({
  title,
  description,
})
useSocialMeta({
  title: () => title.value,
  description: () => description.value,
  type: 'website',
})
</script>

<template>
  <div class="mx-auto max-w-6xl px-5 pt-10 sm:px-6 sm:pt-14 lg:px-8">
    <header class="border-b border-border pb-10">
      <p class="eyebrow">Topic</p>
      <h1 class="mt-3 font-heading text-5xl leading-[0.98] font-medium tracking-[-0.025em] sm:text-6xl">
        {{ tag?.name }}
      </h1>
      <p class="mt-4 max-w-xl font-serif text-lg leading-relaxed text-muted-foreground sm:text-xl">
        Posts and journal entries filed under {{ tag?.name }}.
      </p>
      <p class="mt-4 font-sans text-xs uppercase tracking-[0.14em] text-muted-foreground">
        {{ tagPosts.length }} {{ tagPosts.length === 1 ? 'post' : 'posts' }}
      </p>
    </header>

    <nav class="mt-7 flex flex-wrap items-center gap-2" aria-label="Browse topics">
      <Button as-child variant="outline" size="sm" class="h-8 rounded-full px-3.5 font-sans text-xs">
        <NuxtLink to="/posts">All</NuxtLink>
      </Button>
      <Button
        v-for="item in tags"
        :key="item.id"
        as-child
        size="sm"
        class="h-8 rounded-full px-3.5 font-sans text-xs"
        :variant="item.slug === slug ? 'default' : 'outline'"
      >
        <NuxtLink :to="`/tags/${item.slug}`">{{ item.name }}</NuxtLink>
      </Button>
    </nav>

    <section class="mt-10 pb-8">
      <div v-if="tagPosts.length" class="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        <PostCard v-for="post in tagPosts" :key="post.id" :post="post" />
      </div>
      <EmptyState
        v-else
        :title="`No posts in ${tag?.name} yet`"
        description="Check back soon, or browse another topic."
      >
        <Button as-child variant="outline" size="sm" class="mt-5 rounded-full">
          <NuxtLink to="/posts">View all posts</NuxtLink>
        </Button>
      </EmptyState>
    </section>
  </div>
</template>
