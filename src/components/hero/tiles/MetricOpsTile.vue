<script setup lang="ts">
import { profile } from '@/data/profile'
import CountUp from '@/components/ui/CountUp.vue'

const p = profile.projects.metricOps
</script>

<template>
  <article class="t">
    <div class="row">
      <div><div class="k">{{ p.kind }}</div><h3>{{ p.title }}</h3></div>
      <div class="metric">
        <CountUp class="big acc" :value="p.metric.value" :suffix="p.metric.suffix" />
        <div class="k">{{ p.metric.label }}</div>
      </div>
    </div>

    <div class="app" aria-hidden="true">
      <div class="bar"><i /><i /><i />&nbsp;Team overview<em>Illustrative</em></div>
      <div class="chart">
        <div v-for="(h, i) in p.chart" :key="i" :style="{ height: `${h}%`, animationDelay: `${i * 0.05}s` }" />
      </div>
      <div class="legend"><span v-for="l in p.legend" :key="l">{{ l }}</span></div>
    </div>

    <p class="d">{{ p.description }}</p>
    <div class="stack"><span v-for="s in p.stack" :key="s">{{ s }}</span></div>
  </article>
</template>

<style scoped>
.big { display: block; }
.app { margin-block: 6px; background: var(--tile2); border: 1px solid var(--rule); border-radius: 14px; padding: 16px; display: grid; gap: 14px; box-shadow: 0 20px 40px -30px rgba(0, 0, 0, .35); }
.bar { display: flex; align-items: center; gap: 6px; font-size: 12.5px; color: var(--soft); font-weight: 500; }
.bar i { width: 9px; height: 9px; border-radius: 50%; background: var(--faint); }
.bar em { margin-left: auto; font-style: normal; }
.chart { height: 150px; display: flex; align-items: flex-end; gap: 6px; border-bottom: 1px solid var(--rule); }
.chart div { flex: 1; border-radius: 4px 4px 0 0; background: var(--faint); transform-origin: bottom; animation: growy 1s var(--ease) both; }
.chart div:nth-last-child(-n + 3) { background: var(--acc); }
.legend { display: flex; gap: 16px; font-size: 13px; color: var(--soft); }
</style>
