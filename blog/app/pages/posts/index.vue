<script setup lang="ts">
const route = useRoute()
const router = useRouter()

const { data: posts, error: postsError } = await usePosts()
const { data: tags } = await useTags()

if (postsError.value) {
  throw createError({
    statusCode: postsError.value.statusCode || 503,
    statusMessage: 'The content service is temporarily unavailable.',
    fatal: true,
  })
}

const perPage = 6

const activeTagSlug = computed(() => {
  const value = route.query.tag
  return typeof value === 'string' ? value : ''
})

const currentPage = computed(() => {
  const value = Number(route.query.page)
  return Number.isFinite(value) && value > 0 ? Math.floor(value) : 1
})

const activeTag = computed(() => (tags.value ?? []).find(tag => tag.slug === activeTagSlug.value) ?? null)

const essayPosts = computed(() => (posts.value ?? []).filter(post => post.kind === 'essay'))

const filteredPosts = computed(() => {
  if (!activeTagSlug.value)
    return essayPosts.value
  return essayPosts.value.filter(post => post.tags.some(tag => tag.slug === activeTagSlug.value))
})

const totalPages = computed(() => Math.max(1, Math.ceil(filteredPosts.value.length / perPage)))
const safePage = computed(() => Math.min(currentPage.value, totalPages.value))
const pagedPosts = computed(() => {
  const start = (safePage.value - 1) * perPage
  return filteredPosts.value.slice(start, start + perPage)
})

function selectTag(slug: string) {
  router.push({ query: slug ? { tag: slug } : {} })
}

function goToPage(page: number) {
  router.push({
    query: {
      ...(activeTagSlug.value ? { tag: activeTagSlug.value } : {}),
      ...(page > 1 ? { page: String(page) } : {}),
    },
  })
}

const title = computed(() => activeTag.value ? `${activeTag.value.name} — Posts` : 'Posts')
const description = computed(() => activeTag.value
  ? `Posts on ${activeTag.value.name.toLowerCase()} by Yayyu.`
  : "Longer essays and notes on whatever I'm curious about.")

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
      <p class="eyebrow">Archive</p>
      <h1 class="mt-3 font-heading text-5xl leading-[0.98] font-medium tracking-[-0.025em] sm:text-6xl">
        {{ activeTag ? activeTag.name : 'Posts' }}
      </h1>
      <p class="mt-4 max-w-xl font-serif text-lg leading-relaxed text-muted-foreground sm:text-xl">
        {{ activeTag
          ? `Posts filed under ${activeTag.name}.`
          : "Longer essays and notes on whatever I'm curious about." }}
      </p>
      <p class="mt-4 font-sans text-xs uppercase tracking-[0.14em] text-muted-foreground">
        {{ filteredPosts.length }} {{ filteredPosts.length === 1 ? 'post' : 'posts' }}
      </p>
    </header>

    <div class="mt-7 flex flex-wrap items-center gap-2" aria-label="Filter by topic">
      <Button
        size="sm"
        class="h-8 rounded-full px-3.5 font-sans text-xs"
        :variant="!activeTagSlug ? 'default' : 'outline'"
        @click="selectTag('')"
      >
        All
      </Button>
      <Button
        v-for="tag in tags"
        :key="tag.id"
        size="sm"
        class="h-8 rounded-full px-3.5 font-sans text-xs"
        :variant="activeTagSlug === tag.slug ? 'default' : 'outline'"
        @click="selectTag(tag.slug)"
      >
        {{ tag.name }}
      </Button>
    </div>

    <section class="mt-10 pb-8">
      <div v-if="pagedPosts.length" class="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        <PostCard v-for="post in pagedPosts" :key="post.id" :post="post" />
      </div>
      <EmptyState
        v-else
        :title="activeTag ? `No posts in ${activeTag.name} yet` : 'No posts yet'"
        description="Try another topic, or check back soon for new writing."
      >
        <Button v-if="activeTag" variant="outline" size="sm" class="mt-5 rounded-full" @click="selectTag('')">
          View all posts
        </Button>
      </EmptyState>

      <div class="mt-14">
        <BlogPagination :page="safePage" :total-pages="totalPages" @update:page="goToPage" />
      </div>
    </section>
  </div>
</template>
