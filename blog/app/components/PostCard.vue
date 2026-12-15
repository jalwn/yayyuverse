<script setup lang="ts">
import type { PostSummary } from '~~/shared/types/blog'
import { ArrowRightIcon } from '@lucide/vue'

withDefaults(defineProps<{
  post: PostSummary
  showKind?: boolean
}>(), {
  showKind: true,
})
</script>

<template>
  <article class="group flex h-full flex-col">
    <NuxtLink
      :to="postPath(post)"
      class="block aspect-[16/10] overflow-hidden rounded-lg border border-border bg-muted"
      tabindex="-1"
      :aria-label="`Read ${post.title}`"
    >
      <img
        v-if="post.cover"
        :src="post.cover.url"
        :alt="post.cover.alt"
        loading="lazy"
        class="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      >
      <DefaultCover v-else :seed="post.id" />
    </NuxtLink>

    <div class="mt-4 flex flex-1 flex-col">
      <div class="flex flex-wrap items-center gap-2">
        <span
          v-if="showKind && post.kind === 'journal'"
          class="font-sans text-[0.68rem] font-medium uppercase tracking-[0.12em] text-primary"
        >
          Journal
        </span>
        <TagList v-if="post.tags.length" :tags="post.tags.slice(0, 2)" />
      </div>

      <h3 class="mt-2.5 font-heading text-[1.55rem] leading-[1.12] font-medium tracking-tight">
        <NuxtLink :to="postPath(post)" class="decoration-primary/40 decoration-1 underline-offset-4 hover:text-primary hover:underline">
          {{ post.title }}
        </NuxtLink>
      </h3>

      <p v-if="post.excerpt" class="mt-2 line-clamp-2 font-serif text-[1.03rem] leading-relaxed text-muted-foreground">
        {{ post.excerpt }}
      </p>

      <div class="mt-auto flex items-center justify-between border-t border-border/70 pt-3.5">
        <PostMeta :date="post.publishedDate" />
        <span class="inline-flex items-center gap-1 font-sans text-xs font-medium text-primary">
          Read
          <ArrowRightIcon class="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </div>
  </article>
</template>
