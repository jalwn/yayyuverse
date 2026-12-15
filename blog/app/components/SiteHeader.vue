<script setup lang="ts">
import type { SiteSettings } from '~~/shared/types/blog'
import { MenuIcon, MoonIcon, SunIcon, SunMoonIcon } from '@lucide/vue'

const props = withDefaults(defineProps<{
  site?: Partial<SiteSettings> | null
}>(), {
  site: null,
})

const route = useRoute()
const siteTitle = computed(() => props.site?.siteTitle || 'Yayyuverse')
const siteTagline = computed(() => props.site?.tagline || '')

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Posts', to: '/posts' },
  { label: 'Journal', to: '/journal' },
  { label: 'About', to: '/about' },
]

function isActive(to: string) {
  if (to === '/')
    return route.path === '/'
  return route.path === to || route.path.startsWith(`${to}/`)
}

const colorMode = useColorMode()
const isDark = computed(() => colorMode.value === 'dark')
function toggleTheme() {
  colorMode.preference = isDark.value ? 'light' : 'dark'
}

const mobileOpen = ref(false)
watch(() => route.fullPath, () => {
  mobileOpen.value = false
})
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
      <NuxtLink to="/" class="group flex items-center text-foreground" aria-label="Home">
        <div class="w-[148px] transition-transform duration-300 group-hover:-rotate-1 sm:w-[166px]">
          <LogosLogoPlayful :animated="true" fruit-style="juicy" />
        </div>
      </NuxtLink>

      <nav class="hidden items-center gap-1 md:flex" aria-label="Main navigation">
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="relative px-3 py-2 font-sans text-sm transition-colors"
          :class="isActive(item.to) ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'"
        >
          {{ item.label }}
          <span
            v-if="isActive(item.to)"
            class="absolute inset-x-3 -bottom-[1.05rem] h-0.5 rounded-full bg-primary"
          />
        </NuxtLink>
      </nav>

      <div class="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon-sm"
          class="rounded-full text-muted-foreground hover:text-foreground"
          aria-label="Toggle color theme"
          title="Toggle color theme"
          @click="toggleTheme"
        >
          <ClientOnly>
            <SunIcon v-if="isDark" />
            <MoonIcon v-else />
            <template #fallback>
              <SunMoonIcon />
            </template>
          </ClientOnly>
        </Button>

        <Sheet v-model:open="mobileOpen">
          <SheetTrigger as-child>
            <Button
              variant="ghost"
              size="icon-sm"
              class="rounded-full md:hidden"
              aria-label="Open menu"
            >
              <MenuIcon />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" class="w-[82vw] bg-background p-6 sm:max-w-xs">
            <SheetHeader class="p-0 text-left">
              <SheetTitle class="font-display text-2xl font-medium">{{ siteTitle }}</SheetTitle>
              <SheetDescription v-if="siteTagline" class="font-serif text-sm text-muted-foreground">
                {{ siteTagline }}
              </SheetDescription>
            </SheetHeader>
            <nav class="mt-8 flex flex-col" aria-label="Mobile navigation">
              <NuxtLink
                v-for="item in navItems"
                :key="item.to"
                :to="item.to"
                class="border-b border-border py-4 font-heading text-2xl transition-colors"
                :class="isActive(item.to) ? 'text-primary' : 'text-foreground hover:text-primary'"
              >
                {{ item.label }}
              </NuxtLink>
            </nav>
            <div class="mt-8 border-t border-border pt-5">
              <p class="font-sans text-xs uppercase tracking-[0.14em] text-muted-foreground">
                Written by {{ siteTitle }}
              </p>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  </header>
</template>
