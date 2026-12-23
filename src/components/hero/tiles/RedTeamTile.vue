<script setup lang="ts">
import { profile } from '@/data/profile'
import CountUp from '@/components/ui/CountUp.vue'

const p = profile.projects.redTeam
</script>

<template>
  <article class="t">
    <div class="cols">
      <div class="copy">
        <div class="k">{{ p.kind }}</div>
        <CountUp class="big acc" :value="p.metric.value" :suffix="p.metric.suffix" />
        <p class="d">{{ p.description }}</p>
      </div>
      <div class="atks" aria-hidden="true">
        <div v-for="(a, i) in p.attacks" :key="a" class="atk">
          {{ a }}<span :style="{ animationDelay: `${1 + i * 0.3}s` }">tested</span>
        </div>
      </div>
    </div>
  </article>
</template>

<style scoped>
.cols { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 20px; align-items: center; }
.copy { display: grid; gap: 10px; }
.atks { display: grid; gap: 6px; }
.atk { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 8px 12px; border-radius: 10px; background: var(--tile2); border: 1px solid var(--rule); font-size: 14px; font-weight: 500; }
.atk span { font-size: 13px; font-weight: 600; padding: 2px 8px; border-radius: 999px; color: var(--ok); background: color-mix(in srgb, var(--ok) 12%, transparent); animation: flag .5s both; }
@keyframes flag { from { opacity: 0; transform: scale(.7); } to { opacity: 1; transform: none; } }
@media (max-width: 560px) { .cols { grid-template-columns: minmax(0, 1fr); } }
</style>
