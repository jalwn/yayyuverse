<script setup lang="ts">
import { WORDMARK_WIDTH, layoutWordmark } from '~/utils/logoGlyphs'

withDefaults(defineProps<{
  animated?: boolean
  fruitStyle?: 'subtle' | 'juicy'
}>(), {
  animated: true,
  fruitStyle: 'subtle',
})

const letters = layoutWordmark()
const badgeScale = 250 / WORDMARK_WIDTH
const badgeX = (360 - WORDMARK_WIDTH * badgeScale) / 2
</script>

<template>
  <svg
    viewBox="0 0 360 360"
    fill="none"
    role="img"
    aria-label="Yayyuverse emblem"
    class="logo-badge h-auto w-full"
    :class="{ 'is-animated': animated }"
  >
    <defs>
      <radialGradient id="badge-planet" cx="35%" cy="30%" r="80%">
        <stop offset="0" stop-color="#A84869" />
        <stop offset="1" stop-color="#7F2D49" />
      </radialGradient>
      <radialGradient id="badge-fruit" cx="35%" cy="28%" r="80%">
        <stop offset="0" stop-color="#F0B091" />
        <stop offset="1" stop-color="#C56B68" />
      </radialGradient>
    </defs>

    <circle cx="180" cy="180" r="168" fill="var(--card)" stroke="var(--primary)" stroke-width="4" />
    <circle cx="180" cy="180" r="148" fill="none" stroke="var(--primary)" stroke-width="2" stroke-dasharray="2 10" opacity="0.65" />
    <circle cx="180" cy="180" r="128" fill="none" stroke="var(--primary)" stroke-width="6" opacity="0.9" />

    <!-- badge planets + moons -->
    <g class="badge-scene">
      <ellipse
        cx="180" cy="140" rx="98" ry="31"
        transform="rotate(-22 180 140)"
        stroke="var(--primary)"
        stroke-width="5"
      />
      <circle
        cx="180" cy="140" r="57"
        :fill="fruitStyle === 'juicy' ? 'url(#badge-fruit)' : 'url(#badge-planet)'"
      />
      <path
        v-if="fruitStyle === 'juicy'"
        d="M181 87 C182 68 195 56 216 53 C216 74 206 88 187 92"
        fill="var(--primary)"
      />
      <path
        v-else
        d="M182 87 C184 71 194 62 209 61 C208 77 199 87 187 90"
        fill="var(--primary)"
      />
      <circle cx="160" cy="122" r="15" fill="var(--card)" opacity="0.28" />
      <path
        v-if="fruitStyle === 'juicy'"
        d="M151 130 C164 148 192 150 209 134"
        stroke="var(--card)"
        stroke-width="5"
        stroke-linecap="round"
        opacity="0.4"
      />
      <g class="badge-moons">
        <circle cx="260" cy="112" r="8" fill="currentColor" />
        <circle cx="94" cy="176" r="6" fill="currentColor" opacity="0.75" />
      </g>
    </g>

    <!-- stars -->
    <g fill="var(--primary)">
      <path d="M76 82 l3.5 8 8 3.5 -8 3.5 -3.5 8 -3.5 -8 -8 -3.5 8 -3.5z" opacity="0.75" />
      <path d="M292 214 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5z" opacity="0.55" />
      <circle cx="284" cy="158" r="3" />
      <circle cx="70" cy="230" r="2.5" />
    </g>

    <!-- custom wordmark inside badge -->
    <g
      :transform="`translate(${badgeX} 230) scale(${badgeScale})`"
      stroke="currentColor"
      stroke-width="15"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <g
        v-for="letter in letters"
        :key="`${letter.char}-${letter.index}`"
        :transform="`translate(${letter.x} 0)`"
      >
        <path v-for="(path, pathIndex) in letter.paths" :key="pathIndex" :d="path" />
      </g>
    </g>

    <path d="M126 302 H234" stroke="var(--primary)" stroke-width="3" stroke-linecap="round" opacity="0.7" />
  </svg>
</template>

<style scoped>
.badge-moons {
  transform-origin: 180px 140px;
  transform-box: view-box;
}

.is-animated .badge-moons {
  animation: badge-moons-spin 18s linear infinite;
}

@keyframes badge-moons-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@media (prefers-reduced-motion: reduce) {
  .is-animated .badge-moons {
    animation: none;
  }
}
</style>
