<script setup lang="ts">
import { ArrowRightIcon } from '@lucide/vue'

defineProps<{
  eyebrow?: string
  title: string
  linkText?: string
  linkTo?: string
}>()
</script>

<template>
  <div class="flex items-end justify-between gap-6 border-t border-border pt-5">
    <div>
      <p v-if="eyebrow" class="eyebrow">{{ eyebrow }}</p>
      <h2 class="mt-1.5 font-heading text-3xl leading-tight font-medium tracking-tight sm:text-4xl">
        {{ title }}
      </h2>
    </div>
    <NuxtLink
      v-if="linkTo && linkText"
      :to="linkTo"
      class="group inline-flex shrink-0 items-center gap-1.5 pb-1 font-sans text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
    >
      {{ linkText }}
      <ArrowRightIcon class="size-4 transition-transform group-hover:translate-x-0.5" />
    </NuxtLink>
  </div>
</template>
