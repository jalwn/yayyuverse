<script setup lang="ts">
import { ArrowUpRightIcon } from '@lucide/vue'

const { data: site } = await useSite()
const { data: posts, error: postsError } = await usePosts()
const { data: tags } = await useTags()

if (postsError.value) {
  throw createError({
    statusCode: postsError.value.statusCode || 503,
    statusMessage: 'The content service is temporarily unavailable.',
    fatal: true,
  })
}

const siteTitle = computed(() => site.value?.siteTitle || 'Yayyuverse')
const tagline = computed(() => site.value?.tagline || 'A small universe of notes and days.')
const homeIntro = computed(() => site.value?.homeIntro || '')

const taglineParts = computed(() => {
  const commaIndex = tagline.value.indexOf(',')
  if (commaIndex !== -1) {
    return {
      lead: tagline.value.slice(0, commaIndex),
      separator: ', ',
      tail: tagline.value.slice(commaIndex + 1).trim(),
    }
  }
  const andIndex = tagline.value.lastIndexOf(' and ')
  if (andIndex !== -1) {
    return {
      lead: tagline.value.slice(0, andIndex).trim(),
      separator: ' ',
      tail: tagline.value.slice(andIndex + 1).trim(),
    }
  }
  return { lead: tagline.value, separator: '', tail: '' }
})

const allPosts = computed(() => posts.value ?? [])
const essays = computed(() => allPosts.value.filter(post => post.kind === 'essay'))

function compareFeatured(a: typeof allPosts.value[number], b: typeof allPosts.value[number]) {
  const orderA = a.featuredOrder ?? Number.MAX_SAFE_INTEGER
  const orderB = b.featuredOrder ?? Number.MAX_SAFE_INTEGER
  if (orderA !== orderB)
    return orderA - orderB
  return new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime()
}

const featuredPosts = computed(() =>
  allPosts.value.filter(post => post.featured).sort(compareFeatured),
)

const leadPost = computed(() => featuredPosts.value[0] ?? essays.value[0] ?? allPosts.value[0] ?? null)

const sidePosts = computed(() => {
  const lead = leadPost.value
  if (!lead)
    return []

  const side = featuredPosts.value.filter(post => post.id !== lead.id)
  const featuredIds = new Set(side.map(post => post.id))
  for (const essay of essays.value) {
    if (side.length >= 2)
      break
    if (essay.id === lead.id || featuredIds.has(essay.id))
      continue
    side.push(essay)
    featuredIds.add(essay.id)
  }
  return side.slice(0, 2)
})

const featuredBlockIds = computed(() => {
  const ids = new Set<string>()
  if (leadPost.value)
    ids.add(leadPost.value.id)
  for (const post of sidePosts.value)
    ids.add(post.id)
  return ids
})

const latestPosts = computed(() =>
  essays.value
    .filter(post => !featuredBlockIds.value.has(post.id))
    .slice(0, 6),
)

const homeJournalPosts = computed(() =>
  allPosts.value
    .filter(post => post.kind === 'journal' && post.showInHomeJournal && !featuredBlockIds.value.has(post.id))
    .slice(0, 3),
)

const tagsWithCounts = computed(() => {
  const counts = new Map<string, number>()
  for (const post of allPosts.value) {
    for (const tag of post.tags) {
      counts.set(tag.slug, (counts.get(tag.slug) ?? 0) + 1)
    }
  }
  return tags.value.map(tag => ({
    ...tag,
    count: counts.get(tag.slug) ?? 0,
  }))
})

const socialTitle = computed(() => siteTitle.value)
const socialDescription = computed(() => site.value?.homeIntro || site.value?.tagline || '')

useSeoMeta({
  title: siteTitle,
  description: socialDescription,
})
useSocialMeta({
  title: () => socialTitle.value,
  description: () => socialDescription.value,
  type: 'website',
})
</script>

<template>
  <div class="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
    <section class="pt-10 pb-14 sm:pt-16">
      <div class="flex items-center gap-3">
        <span class="h-px w-8 bg-primary" />
        <p class="eyebrow">Notes by Yayyu</p>
      </div>

      <div class="mt-5 flex items-end justify-between gap-6 sm:gap-8">
        <h1 class="max-w-4xl text-balance font-heading text-5xl leading-[0.95] font-medium tracking-[-0.03em] sm:text-6xl lg:text-7xl">
          {{ taglineParts.lead }}<template v-if="taglineParts.tail">{{ taglineParts.separator }}<em class="text-primary italic">{{ taglineParts.tail }}</em></template>
        </h1>
        <div class="hidden w-28 shrink-0 pb-2 text-foreground sm:block lg:w-36" aria-hidden="true">
          <PlanetArt :animated="true" fruit-style="juicy" />
        </div>
      </div>

      <div class="mt-7 flex flex-col justify-between gap-6 border-b border-border pb-10 sm:flex-row sm:items-end">
        <p class="max-w-xl font-serif text-lg leading-relaxed text-muted-foreground sm:text-xl">
          {{ homeIntro }}
        </p>
        <NuxtLink
          to="/about"
          class="group inline-flex w-fit shrink-0 items-center gap-1.5 font-sans text-sm font-medium text-foreground hover:text-primary"
        >
          About Yayyu
          <ArrowUpRightIcon class="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </NuxtLink>
      </div>
    </section>

    <template v-if="leadPost">
      <section class="pb-20">
        <SectionHeading eyebrow="Selected writing" title="Featured" />

        <div class="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div class="lg:col-span-7">
            <FeaturedStory :post="leadPost" />
          </div>

          <aside v-if="sidePosts.length" class="flex flex-col justify-between gap-8 lg:col-span-5">
            <div class="space-y-8">
              <PostCardCompact v-for="post in sidePosts" :key="post.id" :post="post" />
            </div>

            <div class="rounded-xl border border-border bg-card/70 p-5">
              <p class="eyebrow">A small corner of the internet</p>
              <p class="mt-2 font-serif text-lg leading-relaxed text-muted-foreground">
                Notes, journals, and whatever catches my eye. Kept here as they come.
              </p>
              <NuxtLink
                to="/about"
                class="mt-3 inline-flex items-center gap-1.5 font-sans text-sm font-medium text-primary hover:underline"
              >
                Read about Yayyu
              </NuxtLink>
            </div>
          </aside>
        </div>
      </section>

      <section v-if="latestPosts.length" class="pb-20">
        <SectionHeading eyebrow="The archive" title="Latest writing" link-text="All posts" link-to="/posts" />

        <div
          class="mt-8 grid gap-x-8 gap-y-12"
          :class="latestPosts.length >= 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2'"
        >
          <PostCard v-for="post in latestPosts" :key="post.id" :post="post" />
        </div>
      </section>
    </template>

    <EmptyState v-else description="No writing has been published yet. Check back soon." />

    <section v-if="homeJournalPosts.length" class="pb-20">
      <SectionHeading
        eyebrow="Journal"
        title="From the journal"
        link-text="View all journal entries"
        link-to="/journal"
      />
      <div class="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        <JournalCard v-for="post in homeJournalPosts" :key="post.id" :post="post" />
      </div>
    </section>

    <section v-if="tagsWithCounts.length" class="pb-8">
      <SectionHeading eyebrow="Browse by subject" title="Topics" />

      <div class="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
        <NuxtLink
          v-for="tag in tagsWithCounts"
          :key="tag.id"
          :to="`/tags/${tag.slug}`"
          class="group flex items-center justify-between border-b border-border py-4 transition-colors hover:border-primary/60"
        >
          <span class="font-heading text-2xl font-medium tracking-tight transition-colors group-hover:text-primary">
            {{ tag.name }}
          </span>
          <span class="font-sans text-xs text-muted-foreground">
            {{ tag.count }} {{ tag.count === 1 ? 'post' : 'posts' }}
          </span>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
