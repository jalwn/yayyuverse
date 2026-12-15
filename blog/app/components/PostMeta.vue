<script setup lang="ts">
withDefaults(defineProps<{
  date: string
  readingMinutes?: number
}>(), {
  readingMinutes: undefined,
})
</script>

<template>
  <div class="flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-xs text-muted-foreground">
    <time :datetime="date">{{ formatPostDate(date) }}</time>
    <template v-if="readingMinutes">
      <span aria-hidden="true" class="text-border">/</span>
      <span>{{ readingMinutes }} min read</span>
    </template>
  </div>
</template>
