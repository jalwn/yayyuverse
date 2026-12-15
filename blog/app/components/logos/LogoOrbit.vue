<script setup lang="ts">
import { layoutWordmark } from '~/utils/logoGlyphs'

withDefaults(defineProps<{
  animated?: boolean
  fruitStyle?: 'subtle' | 'juicy'
}>(), {
  animated: true,
  fruitStyle: 'subtle',
})

const letters = layoutWordmark()
const tilts = [-1.5, 1, -1, 1.5, -0.5, 1.5, -0.5, 1, -1, 0.5]
const lifts = [0, 2, -1, 1, 0, 2, -1, 1, 0, 1]
</script>

<template>
  <svg
    viewBox="0 0 840 190"
    fill="none"
    role="img"
    aria-label="Yayyuverse"
    class="logo-orbit h-auto w-full"
    :class="{ 'is-animated': animated }"
  >
    <defs>
      <linearGradient id="orbit-planet-subtle" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="var(--primary)" />
        <stop offset="1" stop-color="var(--primary)" stop-opacity="0.78" />
      </linearGradient>
      <linearGradient id="orbit-planet-juicy" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#E9A07D" />
        <stop offset="1" stop-color="#D0746A" />
      </linearGradient>
    </defs>

    <!-- planet mark -->
    <g class="logo-mark">
      <ellipse
        cx="78" cy="94" rx="64" ry="21"
        transform="rotate(-24 78 94)"
        stroke="var(--primary)"
        stroke-width="5"
        opacity="0.85"
      />
      <circle
        cx="78" cy="94" r="39"
        :fill="fruitStyle === 'juicy' ? 'url(#orbit-planet-juicy)' : 'url(#orbit-planet-subtle)'"
      />
      <circle cx="65" cy="80" r="11" fill="var(--card)" opacity="0.3" />
      <path
        v-if="fruitStyle === 'juicy'"
        d="M78 57 C78 44 86 34 100 30 C101 44 95 55 82 60"
        fill="var(--primary)"
        opacity="0.9"
      />
      <path
        v-else
        d="M79 57 C80 46 87 40 97 39 C96 50 90 57 82 59"
        fill="var(--primary)"
      />
      <g class="orbit-moons">
        <circle cx="137" cy="73" r="6" fill="currentColor" />
        <circle cx="21" cy="113" r="4.5" fill="currentColor" opacity="0.75" />
      </g>
      <circle cx="64" cy="84" r="3" fill="var(--card)" opacity="0.75" />
    </g>

    <!-- custom lettering -->
    <g
      transform="translate(170 20)"
      stroke="currentColor"
      stroke-width="10"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <g
        v-for="letter in letters"
        :key="`${letter.char}-${letter.index}`"
        :transform="`translate(${letter.x} ${lifts[letter.index]}) rotate(${tilts[letter.index]} ${letter.width / 2} 70)`"
      >
        <path v-for="(path, pathIndex) in letter.paths" :key="pathIndex" :d="path" />
      </g>
    </g>
  </svg>
</template>

<style scoped>
.orbit-moons {
  transform-origin: 78px 94px;
  transform-box: view-box;
}

.is-animated .orbit-moons {
  animation: orbit-moons-spin 16s linear infinite;
}

@keyframes orbit-moons-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@media (prefers-reduced-motion: reduce) {
  .is-animated .orbit-moons {
    animation: none;
  }
}
</style>
