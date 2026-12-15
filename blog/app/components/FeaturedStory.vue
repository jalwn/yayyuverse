<script setup lang="ts">
import type { PostSummary } from '~~/shared/types/blog'
import { ArrowRightIcon } from '@lucide/vue'

defineProps<{
  post: PostSummary
}>()
</script>

<template>
  <article class="group">
    <NuxtLink
      :to="postPath(post)"
      class="block aspect-[16/9] overflow-hidden rounded-xl border border-border bg-muted"
      tabindex="-1"
      :aria-label="`Read ${post.title}`"
    >
      <img
        v-if="post.cover"
        :src="post.cover.url"
        :alt="post.cover.alt"
        class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
      >
      <DefaultCover v-else :seed="post.id" />
    </NuxtLink>

    <div class="mt-6">
      <div class="flex flex-wrap items-center gap-2">
        <span
          v-if="post.kind === 'journal'"
          class="font-sans text-[0.68rem] font-medium uppercase tracking-[0.12em] text-primary"
        >
          Journal
        </span>
        <TagList v-if="post.tags.length" :tags="post.tags.slice(0, 2)" />
      </div>

      <h2 class="mt-3 max-w-3xl text-balance font-heading text-4xl leading-[0.98] font-medium tracking-[-0.02em] sm:text-5xl lg:text-[3.35rem]">
        <NuxtLink :to="postPath(post)" class="decoration-primary/40 decoration-1 underline-offset-[6px] hover:text-primary hover:underline">
          {{ post.title }}
        </NuxtLink>
      </h2>

      <p v-if="post.excerpt" class="mt-4 max-w-2xl font-serif text-xl leading-relaxed text-muted-foreground sm:text-[1.35rem]">
        {{ post.excerpt }}
      </p>

      <div class="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
        <NuxtLink
          :to="postPath(post)"
          class="inline-flex items-center gap-2 font-sans text-sm font-medium text-primary transition-all hover:gap-3"
        >
          Read {{ post.kind === 'journal' ? 'entry' : 'article' }}
          <ArrowRightIcon class="size-4" />
        </NuxtLink>
        <span aria-hidden="true" class="text-border">/</span>
        <PostMeta :date="post.publishedDate" />
      </div>
    </div>
  </article>
</template>
