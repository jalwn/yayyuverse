<script setup lang="ts">
withDefaults(defineProps<{
  animated?: boolean
  fruitStyle?: 'subtle' | 'juicy'
}>(), {
  animated: true,
  fruitStyle: 'juicy',
})
</script>

<template>
  <svg
    viewBox="0 0 240 240"
    fill="none"
    aria-hidden="true"
    class="planet-art h-auto w-full"
    :class="{ 'is-animated': animated }"
  >
    <defs>
      <radialGradient id="planet-art-fruit" cx="35%" cy="28%" r="80%">
        <stop offset="0" stop-color="#F0B091" />
        <stop offset="0.6" stop-color="#D98B6A" />
        <stop offset="1" stop-color="#C56B68" />
      </radialGradient>
      <linearGradient id="planet-art-subtle" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="var(--primary)" />
        <stop offset="1" stop-color="#C98A9C" />
      </linearGradient>
    </defs>

    <g class="planet-float">
      <ellipse
        cx="120" cy="124" rx="100" ry="32"
        transform="rotate(-26 120 124)"
        stroke="var(--primary)"
        stroke-width="6"
        opacity="0.9"
      />
      <circle
        cx="120" cy="124" r="62"
        :fill="fruitStyle === 'juicy' ? 'url(#planet-art-fruit)' : 'url(#planet-art-subtle)'"
      />
      <path
        v-if="fruitStyle === 'juicy'"
        d="M121 64 C123 44 137 32 159 28 C159 48 148 63 130 68"
        fill="var(--primary)"
      />
      <path
        v-else
        d="M121 64 C123 47 135 37 153 35 C152 52 143 64 130 67"
        fill="var(--primary)"
      />
      <path
        v-if="fruitStyle === 'juicy'"
        d="M88 108 C102 126 136 130 153 110"
        stroke="var(--card)"
        stroke-width="5"
        stroke-linecap="round"
        opacity="0.45"
      />
      <circle cx="99" cy="102" r="16" fill="var(--card)" opacity="0.28" />
      <g class="planet-moons">
        <circle cx="204" cy="94" r="8" fill="currentColor" />
        <circle cx="36" cy="156" r="6" fill="currentColor" opacity="0.7" />
      </g>
    </g>

    <g fill="var(--primary)">
      <path d="M34 46 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4z" opacity="0.75" />
      <path d="M214 196 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" opacity="0.55" />
    </g>
  </svg>
</template>

<style scoped>
.planet-moons {
  transform-origin: 120px 124px;
  transform-box: view-box;
}

.is-animated .planet-moons {
  animation: planet-moons-spin 11s linear infinite;
}

.is-animated .planet-float {
  transform-origin: 120px 124px;
  transform-box: view-box;
  animation: planet-float 5s ease-in-out infinite;
}

@keyframes planet-moons-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes planet-float {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-4px) rotate(-2deg); }
}

@media (prefers-reduced-motion: reduce) {
  .is-animated .planet-moons,
  .is-animated .planet-float {
    animation: none;
  }
}
</style>
