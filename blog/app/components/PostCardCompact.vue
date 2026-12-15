<script setup lang="ts">
import type { PostSummary } from '~~/shared/types/blog'
import { ArrowUpRightIcon } from '@lucide/vue'

defineProps<{
  post: PostSummary
}>()
</script>

<template>
  <article class="group grid grid-cols-[5.5rem_1fr] items-start gap-4 sm:grid-cols-[7rem_1fr] sm:gap-5">
    <NuxtLink
      :to="postPath(post)"
      class="block aspect-[4/3] overflow-hidden rounded-md border border-border bg-muted"
      tabindex="-1"
      :aria-label="`Read ${post.title}`"
    >
      <img
        v-if="post.cover"
        :src="post.cover.url"
        :alt="post.cover.alt"
        loading="lazy"
        class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
      >
      <DefaultCover v-else :seed="post.id" />
    </NuxtLink>

    <div class="min-w-0">
      <p class="eyebrow">
        <template v-if="post.kind === 'journal'">Journal</template>
        <template v-else-if="post.tags[0]">{{ post.tags[0].name }}</template>
      </p>
      <h3 class="mt-1.5 font-heading text-xl leading-[1.15] font-medium tracking-tight">
        <NuxtLink :to="postPath(post)" class="decoration-primary/40 underline-offset-4 hover:text-primary hover:underline">
          {{ post.title }}
        </NuxtLink>
      </h3>
      <p v-if="post.excerpt" class="mt-1.5 line-clamp-2 font-serif text-[0.98rem] leading-relaxed text-muted-foreground">
        {{ post.excerpt }}
      </p>
      <div class="mt-2.5 flex items-center gap-2.5">
        <PostMeta :date="post.publishedDate" />
        <ArrowUpRightIcon class="size-3.5 text-primary opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
      </div>
    </div>
  </article>
</template>
