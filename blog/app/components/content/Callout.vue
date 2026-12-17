<script setup lang="ts">
defineProps<{
  title?: string
}>()
</script>

<template>
  <aside class="my-8 rounded-r-lg border-l-2 border-primary bg-accent/50 px-5 py-4 font-sans text-foreground">
    <p v-if="title" class="eyebrow">
      {{ title }}
    </p>
    <div class="mt-1.5 font-serif text-[1.05rem] leading-relaxed">
      <slot />
    </div>
  </aside>
</template>
