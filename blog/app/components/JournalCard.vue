<script setup lang="ts">
import type { PostSummary } from '~~/shared/types/blog'
import { ArrowRightIcon } from '@lucide/vue'

defineProps<{
  post: PostSummary
  compact?: boolean
}>()
</script>

<template>
  <article class="group flex flex-col border-t border-border pt-5">
    <div class="flex items-start justify-between gap-4">
      <div class="min-w-0">
        <p class="font-sans text-[0.68rem] font-medium uppercase tracking-[0.16em] text-primary">
          Journal
        </p>
        <p class="mt-2 font-sans text-xs text-muted-foreground">
          {{ formatPostDate(post.publishedDate) }}
        </p>
        <h3 class="mt-2 font-heading text-2xl leading-[1.12] font-medium tracking-tight">
          <NuxtLink :to="postPath(post)" class="decoration-primary/40 underline-offset-4 hover:text-primary hover:underline">
            {{ post.title }}
          </NuxtLink>
        </h3>
      </div>
      <NuxtLink
        v-if="!compact"
        :to="postPath(post)"
        class="hidden size-20 shrink-0 overflow-hidden rounded-lg border border-border bg-muted sm:block"
        tabindex="-1"
        :aria-label="`Read ${post.title}`"
      >
        <img v-if="post.cover" :src="post.cover.url" :alt="post.cover.alt" loading="lazy" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105">
        <DefaultCover v-else :seed="post.id" />
      </NuxtLink>
    </div>

    <p v-if="post.excerpt" class="mt-2.5 line-clamp-2 font-serif text-[1.02rem] leading-relaxed text-muted-foreground">
      {{ post.excerpt }}
    </p>

    <div class="mt-3 flex flex-wrap items-center justify-between gap-2">
      <TagList v-if="post.tags.length" :tags="post.tags.slice(0, 2)" />
      <span class="inline-flex items-center gap-1 font-sans text-xs font-medium text-primary">
        Read entry
        <ArrowRightIcon class="size-3.5 transition-transform group-hover:translate-x-0.5" />
      </span>
    </div>
  </article>
</template>
