<script setup lang="ts">
import { profile } from '@/data/profile'
import CountUp from '@/components/ui/CountUp.vue'

const p = profile.projects.workflow
</script>

<template>
  <article class="t">
    <div class="row">
      <div><div class="k">{{ p.kind }}</div><h3>{{ p.title }}</h3></div>
      <div class="metric">
        <CountUp class="big" :value="p.metric.value" :suffix="p.metric.suffix" />
        <div class="k">{{ p.metric.label }}</div>
      </div>
    </div>
    <svg class="flow" viewBox="0 0 520 90" role="img" aria-label="Azure DevOps feeds n8n, which runs sprint planning and releases">
      <path class="wire" d="M120 45 H200 M300 45 C340 45 340 22 380 22 M300 45 C340 45 340 68 380 68" />
      <path class="pulse" d="M120 45 H200" />
      <path class="pulse" style="animation-delay: .8s" d="M300 45 C340 45 340 22 380 22" />
      <path class="pulse" style="animation-delay: 1.2s" d="M300 45 C340 45 340 68 380 68" />
      <rect class="node" x="10" y="27" width="110" height="36" rx="10" /><text x="65" y="49" text-anchor="middle">Azure DevOps</text>
      <rect class="node hub" x="200" y="27" width="100" height="36" rx="10" /><text x="250" y="49" text-anchor="middle">n8n</text>
      <rect class="node" x="380" y="6" width="130" height="32" rx="10" /><text x="445" y="26" text-anchor="middle">Sprint planning</text>
      <rect class="node" x="380" y="52" width="130" height="32" rx="10" /><text x="445" y="72" text-anchor="middle">Releases</text>
    </svg>
  </article>
</template>

<style scoped>
.big { display: block; }
.flow { width: 100%; height: auto; display: block; margin-top: auto; }
.node { fill: var(--tile2); stroke: var(--rule); }
.hub { stroke: var(--acc); }
text { fill: var(--ink); font: 500 12px var(--font); }
.wire { fill: none; stroke: var(--faint); stroke-width: 2; }
.pulse { fill: none; stroke: var(--acc); stroke-width: 2.4; stroke-dasharray: 8 120; animation: dash 2.8s linear 3; }
@keyframes dash { from { stroke-dashoffset: 128; } to { stroke-dashoffset: 0; } }
@media (max-width: 560px) { .flow { display: none; } }
@media (prefers-reduced-motion: reduce) { .pulse { display: none; } }
</style>
