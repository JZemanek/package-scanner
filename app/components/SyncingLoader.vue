<template>
  <div class="conveyor-loader" role="status" aria-atomic="true">
    <svg viewBox="0 0 300 116" aria-hidden="true" focusable="false">
      <!-- Konstrukce a pohyblivý pás -->
      <rect x="0" y="86" width="300" height="19" rx="9" fill="#33465c" />
      <path d="M0 87H300" stroke="#516981" stroke-width="2" />
      <g class="belt">
        <circle v-for="i in 16" :key="i" :cx="i * 20 - 30" cy="96" r="4" fill="#b9c9d7" />
      </g>

      <!-- Dvě stejné trojice zajišťují plynulé opakování. -->
      <g class="parcels">
        <g
          v-for="({ width, height }, i) in parcels"
          :key="i"
          :transform="`translate(${i * 100 - 250 - width / 2} ${86 - height})`"
        >
          <rect :width="width" :height="height" rx="4" fill="#ebaf6b" />
          <rect :x="width - 10" width="10" :height="height" rx="3" fill="#cd874b" />
          <path :d="`M0 5H${width}`" stroke="#9e612e" stroke-opacity=".5" />
          <path :transform="`translate(${width / 2 - 12} 0)`"
                d="M0 0H14V18L10 15L7 18L4 15L0 18Z" fill="#ffe2af" />
          <rect :width="width" :height="height" rx="4" fill="none" stroke="#a76535" />
          <g :transform="`translate(6 ${height - 17})`">
            <rect width="22" height="12" rx="1.5" fill="#fffdf8" />
            <path d="M3 2V10M6 2V10M11 2V10M13 2V10M19 2V10" stroke="#374151" />
            <path d="M8 2V10M16 2V10" stroke="#374151" stroke-width="2" />
          </g>
        </g>
      </g>

      <!-- Snímač a světelný paprsek -->
      <rect x="124" y="6" width="52" height="14" rx="5" fill="#33465c" />
      <g class="beam" fill="currentColor">
        <rect x="135" y="17" width="30" height="4" rx="2" />
        <path d="M137 21H163L176 86H124Z" opacity=".14" />
        <path d="M145 21H155L161 86H139Z" opacity=".21" />
        <rect x="149" y="21" width="2" height="65" />
      </g>
    </svg>

    <span class="title">{{ label }}</span>
    <span v-if="detail" class="detail">{{ detail }}</span>
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  label?: string;
  detail?: string;
}>(), {
  label: "Synchronizuji objednávky…",
});

const boxes = [
  { width: 68, height: 39 },
  { width: 58, height: 50 },
  { width: 48, height: 55 },
];
const parcels = [...boxes, ...boxes];
</script>

<style scoped>
.conveyor-loader {
  display: grid;
  justify-items: center;
  gap: 0.4rem;
  text-align: center;
}

.conveyor-loader svg {
  display: block;
  width: min(100%, 300px);
  overflow: hidden;
  mask-image: linear-gradient(to right, transparent, black 14% 86%, transparent);
}

.beam {
  color: var(--color-primary, #00af9c);
}

.title {
  font-size: 1.1rem;
  font-weight: 600;
}

.detail {
  font-size: 0.9rem;
  font-variant-numeric: tabular-nums;
}

/* Pás i zásilky se posouvají stejnou rychlostí. */
.parcels {
  animation: move-parcels 9s linear infinite;
}

.belt {
  animation: move-belt 0.6s linear infinite;
}

@keyframes move-parcels {
  to { transform: translateX(300px); }
}

@keyframes move-belt {
  to { transform: translateX(20px); }
}

@media (prefers-reduced-motion: reduce) {
  .parcels, .belt {
    animation: none;
  }
}
</style>
