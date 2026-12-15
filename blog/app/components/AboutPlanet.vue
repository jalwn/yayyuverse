<script setup lang="ts">
const props = withDefaults(defineProps<{
  animated?: boolean
}>(), {
  animated: true,
})

const CX = 280
const CY = 280
const RX = 125
const RY = 44
const TILT = (-24 * Math.PI) / 180
const START_ANGLE = -0.55
const ORBIT_MS = 46000
const LABEL_WIDTH = 108
const LABEL_HEIGHT = 36
const HALF_W = LABEL_WIDTH / 2
const HALF_H = LABEL_HEIGHT / 2
const LABEL_GAP = 78

const angle = ref(START_ANGLE)
const paused = ref(false)

let frame = 0
let lastTime: number | null = null
let elapsed = 0

function round(value: number) {
  return Math.round(value * 100) / 100
}

function orbitPoint(theta: number) {
  const x = RX * Math.cos(theta)
  const y = RY * Math.sin(theta)
  const cosT = Math.cos(TILT)
  const sinT = Math.sin(TILT)
  return {
    x: CX + x * cosT - y * sinT,
    y: CY + x * sinT + y * cosT,
  }
}

function makeLayer(theta: number, radius: number, label: string) {
  const moon = orbitPoint(theta)
  const dx = moon.x - CX
  const dy = moon.y - CY
  const length = Math.hypot(dx, dy) || 1
  const ux = dx / length
  const uy = dy / length

  const labelDistance = radius + LABEL_GAP
  const labelX = moon.x + ux * labelDistance
  const labelY = moon.y + uy * labelDistance

  const support = HALF_W * Math.abs(ux) + HALF_H * Math.abs(uy)
  const startX = moon.x + ux * (radius + 5)
  const startY = moon.y + uy * (radius + 5)
  const endX = moon.x + ux * (labelDistance - support - 5)
  const endY = moon.y + uy * (labelDistance - support - 5)

  return {
    label,
    radius,
    moonX: round(moon.x),
    moonY: round(moon.y),
    highlightX: round(moon.x - radius * 0.28),
    highlightY: round(moon.y - radius * 0.28),
    highlightR: round(radius * 0.32),
    linePath: `M${round(startX)} ${round(startY)} L${round(endX)} ${round(endY)}`,
    endX: round(endX),
    endY: round(endY),
    rectX: round(labelX - HALF_W),
    rectY: round(labelY - HALF_H),
    textX: round(labelX),
    textY: round(labelY + 7.5),
  }
}

const rayaa = computed(() => makeLayer(angle.value, 13, 'RAYAA'))
const rayyan = computed(() => makeLayer(angle.value + Math.PI, 10, 'RAYYAN'))
const layers = computed(() => [rayaa.value, rayyan.value])

function tick(now: number) {
  if (lastTime !== null && !paused.value) {
    elapsed += now - lastTime
  }
  lastTime = now
  angle.value = START_ANGLE + (elapsed / ORBIT_MS) * Math.PI * 2
  frame = requestAnimationFrame(tick)
}

onMounted(() => {
  if (!props.animated)
    return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    return
  frame = requestAnimationFrame(tick)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
})
</script>

<template>
  <svg
    viewBox="0 0 560 560"
    fill="none"
    role="img"
    aria-label="Illustration of the Yayyuverse fruit planet with two orbiting moons named Rayaa and Rayyan"
    class="about-planet h-auto w-full"
    :class="{ 'is-animated': animated, 'is-paused': paused }"
    @mouseenter="paused = true"
    @mouseleave="paused = false"
  >
    <defs>
      <radialGradient id="about-planet-fruit" cx="35%" cy="28%" r="80%">
        <stop offset="0" stop-color="#F0B091" />
        <stop offset="0.6" stop-color="#D98B6A" />
        <stop offset="1" stop-color="#C56B68" />
      </radialGradient>
    </defs>

    <g class="about-scene">
      <!-- stars -->
      <g fill="var(--primary)">
        <path d="M64 92 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4z" opacity="0.65" />
        <path d="M474 410 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" opacity="0.55" />
        <circle cx="108" cy="252" r="3.5" opacity="0.45" />
        <circle cx="452" cy="214" r="3" opacity="0.4" />
        <circle cx="384" cy="66" r="2.5" opacity="0.5" />
      </g>

      <!-- orbit -->
      <ellipse
        cx="280" cy="280" rx="125" ry="44"
        transform="rotate(-24 280 280)"
        stroke="var(--primary)"
        stroke-width="5"
        opacity="0.8"
      />

      <!-- fruit planet -->
      <g>
        <circle cx="280" cy="280" r="70" fill="url(#about-planet-fruit)" />
        <path
          d="M281 212 C283 194 296 182 318 178 C317 198 305 212 288 217"
          fill="var(--primary)"
        />
        <path
          d="M242 260 C256 279 295 284 314 264"
          stroke="var(--card)"
          stroke-width="6"
          stroke-linecap="round"
          opacity="0.42"
        />
        <circle cx="255" cy="254" r="18" fill="var(--card)" opacity="0.28" />
      </g>

      <!-- moons, pointers, and upright labels -->
      <g v-for="layer in layers" :key="layer.label">
        <path
          :d="layer.linePath"
          stroke="var(--primary)"
          stroke-width="2.5"
          stroke-linecap="round"
          class="pointer-line"
          opacity="0.8"
        />
        <circle :cx="layer.endX" :cy="layer.endY" r="4" fill="var(--primary)" class="pointer-dot" />
        <circle :cx="layer.moonX" :cy="layer.moonY" :r="layer.radius" fill="var(--primary)" />
        <circle :cx="layer.highlightX" :cy="layer.highlightY" :r="layer.highlightR" fill="var(--card)" opacity="0.35" />

        <g>
          <rect
            :x="layer.rectX"
            :y="layer.rectY"
            :width="LABEL_WIDTH"
            :height="LABEL_HEIGHT"
            rx="18"
            fill="var(--card)"
            stroke="var(--primary)"
            stroke-width="2"
          />
          <text
            :x="layer.textX"
            :y="layer.textY"
            text-anchor="middle"
            fill="currentColor"
            font-family="Geist Variable, ui-sans-serif, sans-serif"
            font-size="21"
            font-weight="500"
            letter-spacing="1.4"
          >{{ layer.label }}</text>
        </g>
      </g>
    </g>
  </svg>
</template>

<style scoped>
.about-scene {
  transform-origin: 280px 280px;
  transform-box: view-box;
}

.is-animated .about-scene {
  animation: about-planet-float 7s ease-in-out infinite;
}

.pointer-line {
  stroke-dasharray: 4 5;
}

.is-animated .pointer-line {
  animation: about-pointer-dash 7s linear infinite;
}

.is-animated .pointer-dot {
  animation: about-dot-pulse 3.4s ease-in-out infinite;
}

.is-animated.is-paused .about-scene,
.is-animated.is-paused .pointer-line,
.is-animated.is-paused .pointer-dot {
  animation-play-state: paused;
}

@keyframes about-planet-float {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-4px) rotate(-1.2deg); }
}

@keyframes about-pointer-dash {
  to { stroke-dashoffset: -36; }
}

@keyframes about-dot-pulse {
  0%, 100% { opacity: 0.55; }
  50% { opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .is-animated .about-scene,
  .is-animated .pointer-line,
  .is-animated .pointer-dot {
    animation: none;
  }
}
</style>
