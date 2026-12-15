<script setup lang="ts">
import { CheckIcon, PauseIcon, PlayIcon, SparklesIcon } from '@lucide/vue'

useSeoMeta({
  title: 'Logo Lab',
  robots: 'noindex, nofollow',
})

const animated = ref(true)
const fruitStyle = ref<'subtle' | 'juicy'>('subtle')
</script>

<template>
  <div class="mx-auto max-w-6xl px-5 py-10 sm:px-6 sm:py-14 lg:px-8">
    <header class="border-b border-border pb-10">
      <div class="flex items-center gap-3">
        <span class="h-px w-8 bg-primary" />
        <p class="eyebrow">Design lab</p>
      </div>
      <h1 class="mt-4 max-w-3xl text-balance font-heading text-4xl leading-[1] font-medium tracking-[-0.025em] sm:text-5xl">
        Pick a Yayyuverse logo
      </h1>
      <p class="mt-4 max-w-2xl font-serif text-lg leading-relaxed text-muted-foreground">
        Every wordmark below is hand-built from custom SVG letterforms, not Newsreader or any font file.
        Compare light and dark, big and small, then pick a direction.
      </p>

      <div class="mt-7 flex flex-wrap items-center gap-4">
        <div class="flex items-center gap-1 rounded-full border border-control/70 bg-card p-1">
          <Button
            size="sm"
            class="h-8 rounded-full px-3.5 font-sans text-xs"
            :variant="fruitStyle === 'subtle' ? 'default' : 'ghost'"
            @click="fruitStyle = 'subtle'"
          >
            Subtle planet
          </Button>
          <Button
            size="sm"
            class="h-8 rounded-full px-3.5 font-sans text-xs"
            :variant="fruitStyle === 'juicy' ? 'default' : 'ghost'"
            @click="fruitStyle = 'juicy'"
          >
            Juicy fruit
          </Button>
        </div>

        <Button
          variant="outline"
          size="sm"
          class="h-10 rounded-full px-4 font-sans text-xs"
          @click="animated = !animated"
        >
          <PauseIcon v-if="animated" />
          <PlayIcon v-else />
          {{ animated ? 'Pause motion' : 'Play motion' }}
        </Button>

        <span class="inline-flex items-center gap-1.5 font-sans text-xs text-muted-foreground">
          <SparklesIcon class="size-3.5 text-primary" />
          Two tiny moons = Rayaa &amp; Rayyan
        </span>
      </div>
    </header>

    <!-- Concept 1 -->
    <section class="border-b border-border py-12">
      <div class="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p class="eyebrow">Concept 01</p>
          <h2 class="mt-2 font-heading text-3xl font-medium tracking-tight">Orbit wordmark</h2>
          <p class="mt-2 max-w-2xl font-serif text-lg text-muted-foreground">
            Refined hand-lettered lowercase with a berry-planet mark, orbit ring, and two tiny moons. Editorial, personal, calm.
          </p>
        </div>
      </div>

      <div class="mt-7 grid gap-5 lg:grid-cols-2">
        <div class="theme-light rounded-xl border border-border bg-card p-6 text-foreground">
          <p class="eyebrow">Light</p>
          <div class="mx-auto mt-6 w-full max-w-[520px]">
            <LogosLogoOrbit :animated="animated" :fruit-style="fruitStyle" />
          </div>
          <div class="mt-8 flex items-center justify-between gap-4 border-t border-border pt-5">
            <span class="font-sans text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">Header scale</span>
            <div class="w-[180px]">
              <LogosLogoOrbit :animated="animated" :fruit-style="fruitStyle" />
            </div>
          </div>
          <div class="mt-4 flex items-center justify-between gap-4">
            <span class="font-sans text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">Compact scale</span>
            <div class="w-[120px]">
              <LogosLogoOrbit :animated="animated" :fruit-style="fruitStyle" />
            </div>
          </div>
        </div>

        <div class="dark rounded-xl border border-border bg-background p-6 text-foreground">
          <p class="eyebrow">Dark</p>
          <div class="mx-auto mt-6 w-full max-w-[520px]">
            <LogosLogoOrbit :animated="animated" :fruit-style="fruitStyle" />
          </div>
          <div class="mt-8 flex items-center justify-between gap-4 border-t border-border pt-5">
            <span class="font-sans text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">Header scale</span>
            <div class="w-[180px]">
              <LogosLogoOrbit :animated="animated" :fruit-style="fruitStyle" />
            </div>
          </div>
          <div class="mt-4 flex items-center justify-between gap-4">
            <span class="font-sans text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">Compact scale</span>
            <div class="w-[120px]">
              <LogosLogoOrbit :animated="animated" :fruit-style="fruitStyle" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Concept 2 -->
    <section class="border-b border-border py-12">
      <div>
        <p class="eyebrow">Concept 02</p>
        <h2 class="mt-2 font-heading text-3xl font-medium tracking-tight">Playful lowercase</h2>
        <p class="mt-2 max-w-2xl font-serif text-lg text-muted-foreground">
          Bouncy, chunky custom letters with a juicier fruit-planet and dotted orbit swoosh. Warmer, more whimsical, a little louder.
        </p>
      </div>

      <div class="mt-7 grid gap-5 lg:grid-cols-2">
        <div class="theme-light rounded-xl border border-border bg-card p-6 text-foreground">
          <p class="eyebrow">Light</p>
          <div class="mx-auto mt-6 w-full max-w-[540px]">
            <LogosLogoPlayful :animated="animated" :fruit-style="fruitStyle" />
          </div>
          <div class="mt-8 flex items-center justify-between gap-4 border-t border-border pt-5">
            <span class="font-sans text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">Header scale</span>
            <div class="w-[155px]">
              <LogosLogoPlayful :animated="animated" :fruit-style="fruitStyle" />
            </div>
          </div>
          <div class="mt-4 flex items-center justify-between gap-4">
            <span class="font-sans text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">Compact scale</span>
            <div class="w-[105px]">
              <LogosLogoPlayful :animated="animated" :fruit-style="fruitStyle" />
            </div>
          </div>
        </div>

        <div class="dark rounded-xl border border-border bg-background p-6 text-foreground">
          <p class="eyebrow">Dark</p>
          <div class="mx-auto mt-6 w-full max-w-[540px]">
            <LogosLogoPlayful :animated="animated" :fruit-style="fruitStyle" />
          </div>
          <div class="mt-8 flex items-center justify-between gap-4 border-t border-border pt-5">
            <span class="font-sans text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">Header scale</span>
            <div class="w-[155px]">
              <LogosLogoPlayful :animated="animated" :fruit-style="fruitStyle" />
            </div>
          </div>
          <div class="mt-4 flex items-center justify-between gap-4">
            <span class="font-sans text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">Compact scale</span>
            <div class="w-[105px]">
              <LogosLogoPlayful :animated="animated" :fruit-style="fruitStyle" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Concept 3 -->
    <section class="border-b border-border py-12">
      <div>
        <p class="eyebrow">Concept 03</p>
        <h2 class="mt-2 font-heading text-3xl font-medium tracking-tight">Badge emblem</h2>
        <p class="mt-2 max-w-2xl font-serif text-lg text-muted-foreground">
          Circular stamp with planet and moons at the center, custom wordmark on a ribbon base. Good for social avatars, stickers, and a compact mark.
        </p>
      </div>

      <div class="mt-7 grid gap-5 lg:grid-cols-2">
        <div class="theme-light rounded-xl border border-border bg-card p-6 text-foreground">
          <p class="eyebrow">Light</p>
          <div class="mt-6 flex flex-wrap items-end justify-center gap-8">
            <div class="w-[260px]">
              <LogosLogoBadge :animated="animated" :fruit-style="fruitStyle" />
            </div>
            <div class="flex items-end gap-5">
              <div class="w-[96px]">
                <LogosLogoBadge :animated="animated" :fruit-style="fruitStyle" />
              </div>
              <div class="w-[48px]">
                <LogosLogoBadge :animated="animated" :fruit-style="fruitStyle" />
              </div>
            </div>
          </div>
        </div>

        <div class="dark rounded-xl border border-border bg-background p-6 text-foreground">
          <p class="eyebrow">Dark</p>
          <div class="mt-6 flex flex-wrap items-end justify-center gap-8">
            <div class="w-[260px]">
              <LogosLogoBadge :animated="animated" :fruit-style="fruitStyle" />
            </div>
            <div class="flex items-end gap-5">
              <div class="w-[96px]">
                <LogosLogoBadge :animated="animated" :fruit-style="fruitStyle" />
              </div>
              <div class="w-[48px]">
                <LogosLogoBadge :animated="animated" :fruit-style="fruitStyle" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Concept 4 -->
    <section class="border-b border-border py-12">
      <div>
        <p class="eyebrow">Shared mark</p>
        <h2 class="mt-2 font-heading text-3xl font-medium tracking-tight">Planet + Y monogram</h2>
        <p class="mt-2 max-w-2xl font-serif text-lg text-muted-foreground">
          A standalone mark for favicon, mobile icon, and small placements — fruit planet, custom Y, orbit ring, and the two moons.
        </p>
      </div>

      <div class="mt-7 grid gap-5 lg:grid-cols-2">
        <div class="theme-light rounded-xl border border-border bg-card p-6 text-foreground">
          <p class="eyebrow">Light</p>
          <div class="mt-6 flex items-end gap-7">
            <div class="w-[96px]">
              <LogosLogoMonogram :animated="animated" :fruit-style="fruitStyle" />
            </div>
            <div class="w-[48px]">
              <LogosLogoMonogram :animated="animated" :fruit-style="fruitStyle" />
            </div>
            <div class="w-[32px]">
              <LogosLogoMonogram :animated="animated" :fruit-style="fruitStyle" />
            </div>
            <div class="w-[20px]">
              <LogosLogoMonogram :animated="animated" :fruit-style="fruitStyle" />
            </div>
          </div>
        </div>

        <div class="dark rounded-xl border border-border bg-background p-6 text-foreground">
          <p class="eyebrow">Dark</p>
          <div class="mt-6 flex items-end gap-7">
            <div class="w-[96px]">
              <LogosLogoMonogram :animated="animated" :fruit-style="fruitStyle" />
            </div>
            <div class="w-[48px]">
              <LogosLogoMonogram :animated="animated" :fruit-style="fruitStyle" />
            </div>
            <div class="w-[32px]">
              <LogosLogoMonogram :animated="animated" :fruit-style="fruitStyle" />
            </div>
            <div class="w-[20px]">
              <LogosLogoMonogram :animated="animated" :fruit-style="fruitStyle" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Header mock -->
    <section class="border-b border-border py-12">
      <p class="eyebrow">In place</p>
      <h2 class="mt-2 font-heading text-3xl font-medium tracking-tight">Header mockups</h2>
      <p class="mt-2 max-w-2xl font-serif text-lg text-muted-foreground">
        How each direction feels at real navigation-bar scale.
      </p>

      <div class="mt-7 space-y-5">
        <div class="theme-light overflow-hidden rounded-xl border border-border bg-background">
          <div class="flex h-16 items-center justify-between gap-4 border-b border-border/70 px-5">
            <div class="w-[178px] text-foreground">
              <LogosLogoOrbit :animated="animated" :fruit-style="fruitStyle" />
            </div>
            <div class="hidden items-center gap-6 font-sans text-sm text-muted-foreground sm:flex">
              <span class="text-foreground">Home</span><span>Posts</span><span>Journal</span><span>About</span>
            </div>
          </div>
          <div class="px-5 py-6">
            <p class="font-sans text-[0.65rem] uppercase tracking-[0.14em] text-primary">Concept 01 · Orbit wordmark</p>
          </div>
        </div>

        <div class="theme-light overflow-hidden rounded-xl border border-border bg-background">
          <div class="flex h-16 items-center justify-between gap-4 border-b border-border/70 px-5">
            <div class="w-[155px] text-foreground">
              <LogosLogoPlayful :animated="animated" :fruit-style="fruitStyle" />
            </div>
            <div class="hidden items-center gap-6 font-sans text-sm text-muted-foreground sm:flex">
              <span class="text-foreground">Home</span><span>Posts</span><span>Journal</span><span>About</span>
            </div>
          </div>
          <div class="px-5 py-6">
            <p class="font-sans text-[0.65rem] uppercase tracking-[0.14em] text-primary">Concept 02 · Playful lowercase</p>
          </div>
        </div>

        <div class="dark overflow-hidden rounded-xl border border-border bg-background">
          <div class="flex h-16 items-center justify-between gap-4 border-b border-border/70 px-5">
            <div class="w-[178px] text-foreground">
              <LogosLogoOrbit :animated="animated" :fruit-style="fruitStyle" />
            </div>
            <div class="hidden items-center gap-6 font-sans text-sm text-muted-foreground sm:flex">
              <span class="text-foreground">Home</span><span>Posts</span><span>Journal</span><span>About</span>
            </div>
          </div>
          <div class="px-5 py-6">
            <p class="font-sans text-[0.65rem] uppercase tracking-[0.14em] text-primary">Concept 01 on dark</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Hero artwork preview -->
    <section class="py-12">
      <p class="eyebrow">Next up</p>
      <h2 class="mt-2 font-heading text-3xl font-medium tracking-tight">Fruit-planet artwork in the design</h2>
      <p class="mt-2 max-w-2xl font-serif text-lg text-muted-foreground">
        A quick taste of how the fruit-planet illustrations could live in the hero — subtle accents on the left, a fuller hero composition on the right.
      </p>

      <div class="mt-7 grid gap-5 lg:grid-cols-2">
        <div class="relative overflow-hidden rounded-xl border border-border bg-card p-6 sm:p-8">
          <div class="relative z-10 max-w-[70%]">
            <p class="eyebrow">Notes by Yayyu</p>
            <p class="mt-3 font-heading text-3xl leading-[1.05] font-medium tracking-tight">
              A small universe of notes, <em class="text-primary italic">and days.</em>
            </p>
            <p class="mt-3 font-serif text-base text-muted-foreground">
              Notes, journals, and whatever I'm currently curious about.
            </p>
          </div>
          <div class="pointer-events-none absolute -top-5 -right-5 w-36 text-foreground opacity-90 sm:w-44">
            <LogosLogoMonogram :animated="animated" :fruit-style="fruitStyle" />
          </div>
          <p class="relative z-10 mt-6 font-sans text-[0.65rem] uppercase tracking-[0.14em] text-primary">Option A · subtle accents</p>
        </div>

        <div class="relative overflow-hidden rounded-xl border border-border bg-card p-6 sm:p-8">
          <div class="relative z-10 max-w-[62%]">
            <p class="eyebrow">Notes by Yayyu</p>
            <p class="mt-3 font-heading text-3xl leading-[1.05] font-medium tracking-tight">
              A small universe of notes, <em class="text-primary italic">and days.</em>
            </p>
            <p class="mt-3 font-serif text-base text-muted-foreground">
              Notes, journals, and whatever I'm currently curious about.
            </p>
          </div>
          <div class="pointer-events-none absolute -right-10 -bottom-12 w-56 text-foreground sm:w-64">
            <LogosLogoBadge :animated="animated" :fruit-style="fruitStyle" />
          </div>
          <p class="relative z-10 mt-6 font-sans text-[0.65rem] uppercase tracking-[0.14em] text-primary">Option B · fuller hero illustration</p>
        </div>
      </div>

      <div class="mt-7 flex items-center gap-2 rounded-lg border border-border bg-muted/60 px-4 py-3 font-sans text-xs text-muted-foreground">
        <CheckIcon class="size-4 text-primary" />
        Tell me which concept you like, plus subtle vs juicy fruit, and whether Option A or B feels right for the hero.
      </div>
    </section>
  </div>
</template>
