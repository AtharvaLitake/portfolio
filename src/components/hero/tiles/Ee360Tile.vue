<script setup lang="ts">
import { profile } from '@/data/profile'
import CountUp from '@/components/ui/CountUp.vue'

const p = profile.projects.ee360
</script>

<template>
  <article class="t">
    <div class="cols">
      <div class="copy">
        <div class="k">{{ p.kind }}</div>
        <h3>{{ p.title }}</h3>
        <p class="d">{{ p.description }}</p>
      </div>
      <div>
        <div class="row head">
          <CountUp class="big" :value="p.metric.value" />
          <span class="k">{{ p.metric.label }}</span>
        </div>
        <div class="regions" aria-hidden="true">
          <div v-for="(w, i) in p.regions" :key="i">
            <i :style="{ width: `${w}%`, animationDelay: `${i * 0.06}s` }" />
          </div>
        </div>
      </div>
    </div>
  </article>
</template>

<style scoped>
.cols { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 20px; align-items: center; height: 100%; }
.copy { display: grid; gap: 10px; }
.head { align-items: baseline; }
.regions { display: grid; gap: 6px; margin-top: 10px; }
.regions div { height: 7px; border-radius: 4px; background: var(--faint); overflow: hidden; }
.regions i { display: block; height: 100%; background: var(--acc); border-radius: 4px; transform-origin: left; animation: grow 1.2s var(--ease) both; }
@media (max-width: 560px) { .cols { grid-template-columns: minmax(0, 1fr); } }
</style>
