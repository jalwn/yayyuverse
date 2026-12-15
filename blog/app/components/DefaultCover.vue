<script setup lang="ts">
const props = defineProps<{
  seed: string
}>()

const variant = computed(() => {
  let hash = 2166136261
  for (const char of `${props.seed}24`) {
    hash ^= char.charCodeAt(0)
    hash = Math.imul(hash, 16777619)
  }
  return (hash >>> 0) % 5
})
</script>

<template>
  <svg
    v-if="variant === 0"
    viewBox="0 0 1600 1000"
    class="h-full w-full"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    <rect width="1600" height="1000" fill="#FBF6F2" />
    <circle cx="800" cy="500" r="300" fill="#F5E7E1" />
    <ellipse cx="800" cy="520" rx="430" ry="140" fill="none" stroke="#7F2D49" stroke-width="4" transform="rotate(-22 800 520)" />
    <circle cx="800" cy="500" r="270" fill="#7F2D49" />
    <path d="M590 380c90-70 230-85 350-25" fill="none" stroke="#C98A9C" stroke-width="18" stroke-linecap="round" opacity="0.8" />
    <ellipse cx="800" cy="520" rx="510" ry="165" fill="none" stroke="#7F2D49" stroke-width="4" transform="rotate(-22 800 520)" opacity="0.55" />
    <g fill="#7F2D49">
      <circle cx="280" cy="240" r="8" /><circle cx="1290" cy="230" r="12" /><circle cx="1390" cy="760" r="7" /><circle cx="230" cy="760" r="10" />
    </g>
    <g fill="#E4A3B5">
      <circle cx="470" cy="190" r="5" /><circle cx="1180" cy="160" r="6" /><circle cx="1250" cy="840" r="5" /><circle cx="350" cy="880" r="6" />
    </g>
  </svg>

  <svg
    v-else-if="variant === 1"
    viewBox="0 0 1600 1000"
    class="h-full w-full"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    <rect width="1600" height="1000" fill="#2A1E24" />
    <circle cx="930" cy="480" r="300" fill="#E4A3B5" />
    <path d="M930 180a300 300 0 0 0 0 600c-120-80-190-180-190-300s70-220 190-300z" fill="#FBF6F2" opacity="0.9" />
    <circle cx="1040" cy="370" r="46" fill="#7F2D49" opacity="0.55" />
    <circle cx="1100" cy="560" r="26" fill="#7F2D49" opacity="0.4" />
    <ellipse cx="930" cy="480" rx="430" ry="120" fill="none" stroke="#E4A3B5" stroke-width="3" transform="rotate(-18 930 480)" opacity="0.7" />
    <g fill="#FBF6F2" opacity="0.75">
      <circle cx="230" cy="220" r="7" /><circle cx="420" cy="330" r="4" /><circle cx="300" cy="760" r="6" /><circle cx="1380" cy="750" r="5" />
    </g>
    <path d="M150 600c100-60 190-40 300 20" fill="none" stroke="#E4A3B5" stroke-width="3" opacity="0.5" />
  </svg>

  <svg
    v-else-if="variant === 2"
    viewBox="0 0 1600 1000"
    class="h-full w-full"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    <rect width="1600" height="1000" fill="#FBF6F2" />
    <g fill="none" stroke="#7F2D49" opacity="0.5">
      <circle cx="820" cy="500" r="170" stroke-width="3" />
      <circle cx="820" cy="500" r="270" stroke-width="3" />
      <circle cx="820" cy="500" r="370" stroke-width="3" />
    </g>
    <circle cx="820" cy="500" r="105" fill="#D98B6A" />
    <circle cx="790" cy="460" r="30" fill="#FBF6F2" opacity="0.35" />
    <circle cx="1180" cy="280" r="46" fill="#7F2D49" />
    <circle cx="530" cy="710" r="34" fill="#E4A3B5" />
    <circle cx="1140" cy="790" r="24" fill="#C98A9C" />
    <circle cx="480" cy="300" r="20" fill="#7F2D49" />
    <g fill="#7F2D49" opacity="0.7">
      <circle cx="240" cy="180" r="6" /><circle cx="1380" cy="540" r="5" /><circle cx="260" cy="820" r="8" />
    </g>
  </svg>

  <svg
    v-else-if="variant === 3"
    viewBox="0 0 1600 1000"
    class="h-full w-full"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    <rect width="1600" height="1000" fill="#E9D9D2" />
    <path d="M720 310c-40-120-150-160-250-130M900 320c40-120 160-160 260-120" fill="none" stroke="#7F2D49" stroke-width="12" stroke-linecap="round" />
    <path d="M700 300c-90-70-190-70-280-10M900 300c100-70 200-60 290 0" fill="none" stroke="#7F2D49" stroke-width="5" stroke-linecap="round" />
    <circle cx="640" cy="560" r="190" fill="#7F2D49" />
    <circle cx="960" cy="590" r="170" fill="#C98A9C" />
    <path d="M560 450c70-50 150-50 210 0" fill="none" stroke="#E4A3B5" stroke-width="16" stroke-linecap="round" opacity="0.8" />
    <path d="M890 510c60-40 120-40 180 0" fill="none" stroke="#FBF6F2" stroke-width="14" stroke-linecap="round" opacity="0.75" />
    <g fill="#7F2D49">
      <circle cx="210" cy="760" r="9" /><circle cx="1340" cy="260" r="11" /><circle cx="1430" cy="760" r="6" /><circle cx="180" cy="240" r="5" />
    </g>
  </svg>

  <svg
    v-else
    viewBox="0 0 1600 1000"
    class="h-full w-full"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    <rect width="1600" height="1000" fill="#FBF6F2" />
    <path d="M180 260c300 90 520 180 780 250" fill="none" stroke="#E4A3B5" stroke-width="70" stroke-linecap="round" opacity="0.7" />
    <path d="M240 690c280-40 520-40 760-30" fill="none" stroke="#7F2D49" stroke-width="4" opacity="0.45" />
    <circle cx="1020" cy="520" r="210" fill="#7F2D49" />
    <circle cx="950" cy="450" r="80" fill="#C98A9C" opacity="0.75" />
    <circle cx="1090" cy="600" r="36" fill="#E4A3B5" opacity="0.6" />
    <ellipse cx="1020" cy="520" rx="330" ry="96" fill="none" stroke="#7F2D49" stroke-width="4" transform="rotate(-16 1020 520)" />
    <g fill="#7F2D49">
      <circle cx="300" cy="180" r="7" /><circle cx="530" cy="860" r="9" /><circle cx="1380" cy="240" r="5" /><circle cx="1420" cy="800" r="8" />
    </g>
  </svg>
</template>
