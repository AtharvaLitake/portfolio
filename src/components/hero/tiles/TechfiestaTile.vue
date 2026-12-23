<script setup lang="ts">
import { profile } from '@/data/profile'
import CountUp from '@/components/ui/CountUp.vue'

const p = profile.projects.techfiesta
</script>

<template>
  <article class="t">
    <div class="row">
      <div><div class="k">{{ p.kind }}</div><h3>{{ p.title }}</h3></div>
      <div class="metric"><CountUp class="big acc" :value="p.metric.value" :suffix="p.metric.suffix" /></div>
    </div>
    <small>{{ p.note }}</small>
    <div class="stack"><span v-for="s in p.stack" :key="s">{{ s }}</span></div>
  </article>
</template>

<style scoped>
.big { display: block; }
small { font-size: 14px; color: var(--soft); }
</style>
