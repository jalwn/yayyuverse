<script setup lang="ts">
const props = defineProps<{
  error: {
    statusCode?: number
    statusMessage?: string
    message?: string
  }
}>()

const isNotFound = computed(() => props.error.statusCode === 404)
const title = computed(() => isNotFound.value ? 'Page not found' : 'Something went wrong')
const message = computed(() => {
  if (isNotFound.value)
    return 'That page has moved, or never existed. The writing is still here.'
  return 'We could not load this page right now. Please try again in a moment.'
})

useHead({
  title: title.value,
})

function goHome() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <header class="border-b border-border/70">
      <div class="mx-auto flex h-16 max-w-6xl items-center px-5 sm:px-6 lg:px-8">
        <a href="/" class="flex items-center text-foreground">
          <div class="w-[158px]">
            <LogosLogoPlayful :animated="true" fruit-style="juicy" />
          </div>
        </a>
      </div>
    </header>

    <main class="mx-auto flex w-full max-w-6xl flex-1 flex-col items-start justify-center px-5 py-20 sm:px-6 lg:px-8">
      <p class="eyebrow">{{ error.statusCode || 'Error' }}</p>
      <h1 class="mt-4 max-w-3xl text-balance font-heading text-5xl leading-[0.95] font-medium tracking-[-0.03em] sm:text-6xl lg:text-7xl">
        {{ title }}
      </h1>
      <p class="mt-6 max-w-lg font-serif text-xl leading-relaxed text-muted-foreground">
        {{ message }}
      </p>
      <Button class="mt-8 rounded-full px-5" @click="goHome">
        Back to home
      </Button>
    </main>
  </div>
</template>
