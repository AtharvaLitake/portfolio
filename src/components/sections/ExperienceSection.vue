<script setup lang="ts">
import { profile } from '@/data/profile'
import { formatMonth, parseLocal } from '@/utils/dates'
import RichText from '@/components/ui/RichText.vue'
import SectionHeader from '@/components/ui/SectionHeader.vue'

const firstYear = Math.min(...profile.jobs.map((j) => parseLocal(j.start).getFullYear()))
const when = (start: string, end?: string) => `${formatMonth(start)} – ${end ? formatMonth(end) : 'present'}`
</script>

<template>
  <section id="experience" class="band">
    <div class="wrap">
      <SectionHeader title="Experience" :lede="`Shipping production software since ${firstYear}, across platforms, data and AI.`" />
      <div class="exp">
        <div v-for="job in profile.jobs" :key="job.title + job.start" class="job">
          <aside>
            <h3>{{ job.title }}</h3>
            <div class="co">{{ job.company }}</div>
            <div class="when">{{ when(job.start, job.end) }}</div>
            <span v-if="job.badge || !job.end" class="badge">{{ job.badge ?? 'Current role' }}</span>
          </aside>
          <ul>
            <li v-for="(b, i) in job.bullets" :key="i"><RichText :text="b" /></li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.exp { display: grid; border-top: 1px solid var(--rule); }
.job { display: grid; grid-template-columns: minmax(0, 300px) minmax(0, 1fr); gap: 16px 48px; padding: 28px 0; border-bottom: 1px solid var(--rule); }
aside { display: grid; gap: 4px; align-content: start; }
h3 { font-size: 22px; }
.co { font-weight: 500; }
.when { color: var(--soft); font-size: 15px; }
.badge { display: inline-flex; width: max-content; margin-top: 8px; font-size: 13px; font-weight: 600; color: var(--acc); background: var(--accs); padding: 3px 10px; border-radius: 999px; }
ul { margin: 0; padding-left: 20px; display: grid; gap: 10px; color: var(--soft); }
li::marker { color: var(--faint); }
li :deep(strong) { color: var(--ink); font-weight: 600; }
@media (max-width: 800px) { .job { grid-template-columns: minmax(0, 1fr); } }
</style>
