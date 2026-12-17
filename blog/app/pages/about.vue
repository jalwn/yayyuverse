<script setup lang="ts">
const { data: site } = await useSite()
const { data: about, error } = await useAbout()

if (error.value || !about.value) {
  throw createError({
    statusCode: error.value?.statusCode || 404,
    statusMessage: 'About page not found',
    fatal: true,
  })
}

const siteTitle = computed(() => site.value?.siteTitle || 'Yayyuverse')
const tagline = computed(() => site.value?.tagline || 'A small universe of notes and days.')

const description = computed(() => about.value?.tagline || `About ${siteTitle.value}`)
const socialTitle = computed(() => `About · ${siteTitle.value}`)

useSeoMeta({
  title: 'About',
  description,
})
useSocialMeta({
  title: () => socialTitle.value,
  description: () => description.value,
  type: 'profile',
})
</script>

<template>
  <div class="mx-auto max-w-6xl px-5 pt-10 sm:px-6 sm:pt-14 lg:px-8">
    <div class="grid items-start gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
      <aside class="lg:sticky lg:top-24">
        <div class="aspect-[4/5] overflow-hidden rounded-xl border border-border bg-muted">
          <img
            v-if="about?.portrait"
            :src="about.portrait.url"
            :alt="about.portrait.alt"
            class="h-full w-full object-cover"
          >
          <div
            v-else
            class="flex h-full w-full items-center justify-center bg-gradient-to-br from-accent via-secondary to-card p-5 text-foreground sm:p-8"
          >
            <div class="w-full max-w-[380px]">
              <AboutPlanet :animated="true" />
            </div>
          </div>
        </div>

        <dl class="mt-5 space-y-3 border-t border-border pt-5 font-sans text-xs uppercase tracking-[0.14em] text-muted-foreground">
          <div v-if="about?.location">
            <dt class="text-[0.65rem] text-primary">Based in</dt>
            <dd class="mt-1 text-foreground/80">{{ about.location }}</dd>
          </div>
          <div v-if="about?.focus">
            <dt class="text-[0.65rem] text-primary">Focus</dt>
            <dd class="mt-1 text-foreground/80">{{ about.focus }}</dd>
          </div>
        </dl>
      </aside>

      <div class="pt-1">
        <p class="eyebrow">About</p>
        <h1 class="mt-3 text-balance font-heading text-5xl leading-[0.98] font-medium tracking-[-0.025em] sm:text-6xl">
          {{ about?.title }}
        </h1>

        <p v-if="about?.tagline" class="mt-5 max-w-xl font-serif text-xl leading-relaxed text-muted-foreground sm:text-2xl">
          {{ about.tagline }}
        </p>

        <ContentRenderer v-if="about?.body" :value="about" tag="div" class="prose-article mt-10 max-w-[40rem]" />

        <div class="mt-12 border-t border-border pt-6">
          <p class="font-sans text-xs uppercase tracking-[0.14em] text-muted-foreground">
            {{ siteTitle }} · {{ tagline }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
