<script setup lang="ts">
const { data: posts, error: postsError } = await usePosts()

if (postsError.value) {
  throw createError({
    statusCode: postsError.value.statusCode || 503,
    statusMessage: 'The content service is temporarily unavailable.',
    fatal: true,
  })
}

const journalPosts = computed(() => (posts.value ?? []).filter(post => post.kind === 'journal'))

const title = 'Journal'
const description = 'Short entries and little updates from the day to day.'

useSeoMeta({
  title,
  description,
})
useSocialMeta({
  title: () => `${title} · Yayyuverse`,
  description: () => description,
  type: 'website',
})
</script>

<template>
  <div class="mx-auto max-w-6xl px-5 pt-10 sm:px-6 sm:pt-14 lg:px-8">
    <header class="border-b border-border pb-10">
      <p class="eyebrow">Notes by Yayyu</p>
      <h1 class="mt-3 font-heading text-5xl leading-[0.98] font-medium tracking-[-0.025em] sm:text-6xl">
        Journal
      </h1>
      <p class="mt-4 max-w-xl font-serif text-lg leading-relaxed text-muted-foreground sm:text-xl">
        Short entries and little updates from the day to day.
      </p>
      <p class="mt-4 font-sans text-xs uppercase tracking-[0.14em] text-muted-foreground">
        {{ journalPosts.length }} {{ journalPosts.length === 1 ? 'entry' : 'entries' }}
      </p>
    </header>

    <section class="mx-auto mt-10 max-w-4xl pb-8">
      <div v-if="journalPosts.length" class="grid gap-x-10 gap-y-10 sm:grid-cols-2">
        <JournalCard v-for="post in journalPosts" :key="post.id" :post="post" :compact="true" />
      </div>
      <EmptyState
        v-else
        title="No journal entries yet"
        description="Little notes and updates will appear here as they are written."
      >
        <Button as-child variant="outline" size="sm" class="mt-5 rounded-full">
          <NuxtLink to="/posts">Browse posts</NuxtLink>
        </Button>
      </EmptyState>
    </section>
  </div>
</template>
