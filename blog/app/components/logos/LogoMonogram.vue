<script setup lang="ts">
withDefaults(defineProps<{
  animated?: boolean
  fruitStyle?: 'subtle' | 'juicy'
}>(), {
  animated: true,
  fruitStyle: 'subtle',
})
</script>

<template>
  <svg
    viewBox="0 0 96 96"
    fill="none"
    role="img"
    aria-label="Yayyuverse mark"
    class="logo-monogram h-auto w-full"
    :class="{ 'is-animated': animated }"
  >
    <defs>
      <radialGradient id="mono-planet" cx="35%" cy="30%" r="80%">
        <stop offset="0" stop-color="#A84869" />
        <stop offset="1" stop-color="#7F2D49" />
      </radialGradient>
      <radialGradient id="mono-fruit" cx="35%" cy="28%" r="80%">
        <stop offset="0" stop-color="#F0B091" />
        <stop offset="1" stop-color="#C56B68" />
      </radialGradient>
    </defs>

    <ellipse
      cx="48" cy="50" rx="42" ry="13"
      transform="rotate(-24 48 50)"
      stroke="currentColor"
      stroke-width="3.5"
      opacity="0.85"
    />
    <circle
      cx="48" cy="50" r="27"
      :fill="fruitStyle === 'juicy' ? 'url(#mono-fruit)' : 'url(#mono-planet)'"
    />
    <path
      v-if="fruitStyle === 'juicy'"
      d="M49 25 C50 16 57 11 66 10 C66 20 61 27 52 29"
      fill="currentColor"
    />
    <path
      v-else
      d="M49 25 C50 17 56 13 63 13 C62 21 58 26 52 28"
      fill="currentColor"
    />
    <path
      d="M37 40 L48 54 L59 40 M48 54 V67"
      stroke="var(--card)"
      stroke-width="5.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <g class="mono-moons">
      <circle cx="84" cy="38" r="4.5" fill="currentColor" />
      <circle cx="12" cy="63" r="3.5" fill="currentColor" opacity="0.75" />
    </g>
  </svg>
</template>

<style scoped>
.mono-moons {
  transform-origin: 48px 50px;
  transform-box: view-box;
}

.is-animated .mono-moons {
  animation: mono-moons-spin 13s linear infinite;
}

@keyframes mono-moons-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@media (prefers-reduced-motion: reduce) {
  .is-animated .mono-moons {
    animation: none;
  }
}
</style>
