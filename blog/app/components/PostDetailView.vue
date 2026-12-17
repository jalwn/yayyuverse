<script setup lang="ts">
import type { PostDetail, PostSummary } from '~~/shared/types/blog'
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from '@lucide/vue'

defineProps<{
  post: PostDetail
  related: PostSummary[]
  backTo: string
  backLabel: string
  relatedTitle: string
  relatedEyebrow?: string
  relatedLinkLabel: string
}>()
</script>

<template>
  <div class="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
    <div class="pt-8">
      <NuxtLink
        :to="backTo"
        class="group inline-flex items-center gap-2 font-sans text-sm text-muted-foreground hover:text-primary"
      >
        <ArrowLeftIcon class="size-4 transition-transform group-hover:-translate-x-0.5" />
        {{ backLabel }}
      </NuxtLink>
    </div>

    <article class="pt-8 pb-6 sm:pt-12">
      <header class="mx-auto max-w-4xl">
        <div class="flex flex-wrap items-center gap-2">
          <span
            v-if="post.kind === 'journal'"
            class="font-sans text-[0.68rem] font-medium uppercase tracking-[0.12em] text-primary"
          >
            Journal
          </span>
          <TagList v-if="post.tags.length" :tags="post.tags" />
        </div>

        <h1 class="mt-4 max-w-3xl text-balance font-heading text-4xl leading-[0.98] font-medium tracking-[-0.025em] sm:text-5xl lg:text-6xl">
          {{ post.title }}
        </h1>

        <p v-if="post.excerpt" class="mt-5 max-w-2xl font-serif text-xl leading-relaxed text-muted-foreground sm:text-2xl">
          {{ post.excerpt }}
        </p>

        <div class="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-border py-4 font-sans text-xs uppercase tracking-[0.12em] text-muted-foreground">
          <span class="text-foreground">By Yayyu</span>
          <span aria-hidden="true" class="text-border">/</span>
          <time :datetime="post.publishedDate">{{ formatPostDate(post.publishedDate) }}</time>
          <span aria-hidden="true" class="text-border">/</span>
          <span>{{ post.readingMinutes }} min read</span>
        </div>

        <p v-if="post.sourceUrl" class="mt-4 flex flex-wrap items-center gap-x-1.5 gap-y-1 font-sans text-xs text-muted-foreground">
          <span>Originally published on</span>
          <a
            :href="post.sourceUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1 font-medium text-primary underline decoration-primary/35 underline-offset-4 hover:decoration-primary"
          >
            {{ post.sourceLabel || 'the original blog' }}
            <ArrowUpRightIcon class="size-3" />
          </a>
          <span>on {{ formatPostDate(post.publishedDate) }}</span>
        </p>
      </header>

      <figure v-if="post.cover" class="mx-auto mt-10 max-w-5xl overflow-hidden rounded-xl border border-border bg-muted">
        <img
          :src="post.cover.url"
          :alt="post.cover.alt"
          class="aspect-[16/9] h-full w-full object-cover"
        >
      </figure>

      <ContentRenderer v-if="post.body" :value="post" tag="div" class="prose-article mx-auto mt-12 max-w-[42rem]" />

      <footer class="mx-auto mt-12 flex max-w-[42rem] flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
        <TagList :tags="post.tags" />
        <NuxtLink
          :to="backTo"
          class="group inline-flex items-center gap-1.5 font-sans text-sm font-medium text-primary"
        >
          {{ backLabel }}
          <ArrowRightIcon class="size-4 transition-transform group-hover:translate-x-0.5" />
        </NuxtLink>
      </footer>
    </article>

    <section v-if="related.length" class="border-t border-border pt-10 pb-8">
      <SectionHeading :eyebrow="relatedEyebrow || 'Keep reading'" :title="relatedTitle" :link-text="relatedLinkLabel" :link-to="backTo" />
      <div class="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        <PostCard v-for="item in related" :key="item.id" :post="item" />
      </div>
    </section>
  </div>
</template>
