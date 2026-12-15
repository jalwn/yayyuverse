<script setup lang="ts">
import type { Tag } from '~~/shared/types/blog'

defineProps<{
  tags: Tag[]
}>()
</script>

<template>
  <div v-if="tags.length" class="flex flex-wrap items-center gap-1.5">
    <Badge
      v-for="tag in tags"
      :key="tag.id"
      as-child
      variant="outline"
      class="h-auto rounded-full border-control/80 bg-transparent px-2.5 py-1 font-sans text-[0.68rem] font-medium uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:border-primary/50 hover:bg-primary/5 hover:text-primary"
    >
      <NuxtLink :to="`/tags/${tag.slug}`">
        {{ tag.name }}
      </NuxtLink>
    </Badge>
  </div>
</template>
