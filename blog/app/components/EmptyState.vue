<script setup lang="ts">
withDefaults(defineProps<{
  title?: string
  description?: string
}>(), {
  title: 'Nothing here yet',
  description: 'There are no posts to show right now. Check back soon.',
})
</script>

<template>
  <div class="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/40 px-6 py-16 text-center">
    <div class="w-20 text-foreground">
      <PlanetArt :animated="true" fruit-style="juicy" />
    </div>
    <h3 class="mt-4 font-heading text-2xl font-medium">{{ title }}</h3>
    <p class="mt-2 max-w-sm font-serif text-base text-muted-foreground">
      {{ description }}
    </p>
    <slot />
  </div>
</template>
