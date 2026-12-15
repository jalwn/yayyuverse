<script setup lang="ts">
import type { SiteSettings } from '~~/shared/types/blog'
import { ArrowUpRightIcon } from '@lucide/vue'

const props = withDefaults(defineProps<{
  site?: Partial<SiteSettings> | null
}>(), {
  site: null,
})

const siteTitle = computed(() => props.site?.siteTitle || 'Yayyuverse')
const tagline = computed(() => props.site?.tagline || 'A small universe of notes and days.')
const footerNote = computed(() => props.site?.footerNote || `© ${new Date().getFullYear()} ${siteTitle.value}. All rights reserved.`)

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Posts', to: '/posts' },
  { label: 'Journal', to: '/journal' },
  { label: 'About', to: '/about' },
]
</script>

<template>
  <footer class="mt-24 border-t border-border">
    <div class="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:px-8">
      <div class="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <NuxtLink to="/" class="inline-flex items-center text-foreground">
            <div class="w-[196px]">
              <LogosLogoPlayful :animated="true" fruit-style="juicy" />
            </div>
          </NuxtLink>
          <p v-if="tagline" class="mt-3 max-w-sm font-serif text-lg leading-relaxed text-muted-foreground">
            {{ tagline }}
          </p>
        </div>

        <div>
          <p class="eyebrow">Explore</p>
          <nav class="mt-4 flex flex-col gap-2.5" aria-label="Footer navigation">
            <NuxtLink
              v-for="item in navItems"
              :key="item.to"
              :to="item.to"
              class="w-fit font-sans text-sm text-muted-foreground hover:text-foreground"
            >
              {{ item.label }}
            </NuxtLink>
          </nav>
        </div>

        <div>
          <p class="eyebrow">Elsewhere</p>
          <div class="mt-4 flex flex-col gap-2.5 font-sans text-sm text-muted-foreground">
            <a href="/rss.xml" class="inline-flex w-fit items-center gap-1.5 hover:text-foreground">
              RSS feed <ArrowUpRightIcon class="size-3.5" />
            </a>
            <NuxtLink to="/about" class="inline-flex w-fit items-center gap-1.5 hover:text-foreground">
              About Yayyu <ArrowUpRightIcon class="size-3.5" />
            </NuxtLink>
          </div>
        </div>
      </div>

      <div class="mt-12 flex flex-col gap-2 border-t border-border pt-6 font-sans text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>{{ footerNote }}</p>
        <p>{{ tagline }}</p>
      </div>
    </div>
  </footer>
</template>
