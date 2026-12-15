<script setup lang="ts">
import { layoutWordmark } from '~/utils/logoGlyphs'

withDefaults(defineProps<{
  animated?: boolean
  fruitStyle?: 'subtle' | 'juicy'
}>(), {
  animated: true,
  fruitStyle: 'juicy',
})

const letters = layoutWordmark()
const bounce = [-5, 5, -2, 6, -4, 2, 4, -3, 5, 0]
const wobble = [-3, 2.5, -2, 3, -2.5, 2, -1.5, 2, -2.5, 1.5]
</script>

<template>
  <svg
    viewBox="0 0 850 225"
    fill="none"
    role="img"
    aria-label="Yayyuverse"
    class="logo-playful h-auto w-full"
    :class="{ 'is-animated': animated }"
  >
    <defs>
      <radialGradient id="playful-fruit" cx="35%" cy="28%" r="80%">
        <stop offset="0" stop-color="#F0B091" />
        <stop offset="0.6" stop-color="#D98B6A" />
        <stop offset="1" stop-color="#C56B68" />
      </radialGradient>
      <linearGradient id="playful-planet-subtle" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="var(--primary)" />
        <stop offset="1" stop-color="#C98A9C" />
      </linearGradient>
    </defs>

    <!-- playful orbit swoosh -->
    <path
      d="M26 170 C160 224 610 224 822 128"
      stroke="var(--primary)"
      stroke-width="4"
      stroke-linecap="round"
      opacity="0.32"
      stroke-dasharray="2 14"
    />
    <path
      d="M520 22 C650 6 760 26 824 64"
      stroke="var(--primary)"
      stroke-width="3"
      stroke-linecap="round"
      opacity="0.25"
    />

    <!-- fruit planet -->
    <g class="playful-planet">
      <ellipse
        cx="78" cy="110" rx="70" ry="22"
        transform="rotate(-26 78 110)"
        stroke="var(--primary)"
        stroke-width="5"
        opacity="0.9"
      />
      <circle
        cx="78" cy="110" r="43"
        :fill="fruitStyle === 'juicy' ? 'url(#playful-fruit)' : 'url(#playful-planet-subtle)'"
      />
      <path
        v-if="fruitStyle === 'juicy'"
        d="M79 69 C80 54 90 45 106 42 C106 58 98 69 84 73"
        fill="var(--primary)"
      />
      <path
        v-else
        d="M79 69 C81 56 89 49 101 48 C100 60 93 68 84 71"
        fill="var(--primary)"
      />
      <path
        v-if="fruitStyle === 'juicy'"
        d="M58 96 C68 108 88 110 100 98"
        stroke="var(--card)"
        stroke-width="4"
        stroke-linecap="round"
        opacity="0.45"
      />
      <circle cx="64" cy="93" r="11" fill="var(--card)" opacity="0.28" />
      <g class="playful-moons">
        <circle cx="141" cy="84" r="6.5" fill="currentColor" />
        <circle cx="19" cy="132" r="4.5" fill="currentColor" opacity="0.7" />
      </g>
    </g>

    <!-- chunky custom lettering -->
    <g
      transform="translate(176 32)"
      stroke="currentColor"
      stroke-width="17"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <g
        v-for="letter in letters"
        :key="`${letter.char}-${letter.index}`"
        :transform="`translate(${letter.x} ${bounce[letter.index]}) rotate(${wobble[letter.index]} ${letter.width / 2} 68)`"
      >
        <path v-for="(path, pathIndex) in letter.paths" :key="pathIndex" :d="path" />
      </g>
    </g>

    <!-- sparkles -->
    <g fill="var(--primary)">
      <path d="M700 16 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" opacity="0.8" />
      <path d="M812 196 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5z" opacity="0.55" />
    </g>
  </svg>
</template>

<style scoped>
.playful-moons {
  transform-origin: 78px 110px;
  transform-box: view-box;
}

.is-animated .playful-moons {
  animation: playful-moons-spin 11s linear infinite;
}

.is-animated .playful-planet {
  transform-origin: 78px 110px;
  transform-box: view-box;
  animation: playful-float 5s ease-in-out infinite;
}

@keyframes playful-moons-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes playful-float {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-4px) rotate(-2deg); }
}

@media (prefers-reduced-motion: reduce) {
  .is-animated .playful-moons,
  .is-animated .playful-planet {
    animation: none;
  }
}
</style>
