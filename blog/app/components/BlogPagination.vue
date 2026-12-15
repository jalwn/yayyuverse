<script setup lang="ts">
import { ChevronLeftIcon, ChevronRightIcon } from '@lucide/vue'

const props = defineProps<{
  page: number
  totalPages: number
}>()

const emit = defineEmits<{
  'update:page': [page: number]
}>()

const pages = computed(() => Array.from({ length: props.totalPages }, (_, i) => i + 1))
</script>

<template>
  <nav v-if="totalPages > 1" class="flex items-center justify-center gap-1.5" aria-label="Pagination">
    <Button
      variant="ghost"
      size="icon-sm"
      class="rounded-full"
      :disabled="page <= 1"
      aria-label="Previous page"
      @click="emit('update:page', page - 1)"
    >
      <ChevronLeftIcon />
    </Button>

    <Button
      v-for="n in pages"
      :key="n"
      :variant="n === page ? 'default' : 'ghost'"
      size="icon-sm"
      class="rounded-full font-sans text-xs"
      :aria-current="n === page ? 'page' : undefined"
      @click="emit('update:page', n)"
    >
      {{ n }}
    </Button>

    <Button
      variant="ghost"
      size="icon-sm"
      class="rounded-full"
      :disabled="page >= totalPages"
      aria-label="Next page"
      @click="emit('update:page', page + 1)"
    >
      <ChevronRightIcon />
    </Button>
  </nav>
</template>
