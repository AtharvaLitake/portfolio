<script setup lang="ts">
import { computed } from 'vue'
import { profile } from '@/data/profile'
import { durationSince, plural } from '@/utils/dates'

const internships = profile.jobs.filter((j) => j.type === 'internship').length
const { education: edu, postgrad: pg } = profile

const facts = computed<{ label: string; lines: string[] }[]>(() => [
  { label: 'Experience', lines: [`${durationSince(profile.fullTimeStart)} full-time, plus ${plural(internships, 'internship')}`] },
  { label: 'Location', lines: [`${profile.location} · ${profile.relocation}`] },
  { label: 'Open to', lines: [profile.openTo.join(' · ')] },
  {
    label: 'Education',
    lines: [
      `${pg.school} · ${pg.degreeShort} (${pg.modeShort}, in progress)`,
      `${edu.short} · ${edu.degreeShort} · ${edu.cgpa} CGPA`,
    ],
  },
])
</script>

<template>
  <dl class="facts">
    <div v-for="fact in facts" :key="fact.label">
      <dt>{{ fact.label }}</dt>
      <dd><span v-for="line in fact.lines" :key="line">{{ line }}</span></dd>
    </div>
  </dl>
</template>

<style scoped>
.facts {
  display: grid; grid-template-columns: repeat(4, minmax(0, 1fr));
  margin: clamp(36px, 4vw, 52px) 0 0;
  border-block: 1px solid var(--rule);
  animation: fade .8s .45s both;
}
.facts div { padding: 18px 20px 18px 0; }
.facts div + div { padding-left: 20px; border-left: 1px solid var(--rule); }
dt { font-size: 13px; font-weight: 600; color: var(--soft); }
dd { margin: 4px 0 0; font-size: 15px; font-weight: 500; }
dd span { display: block; }
dd span + span { margin-top: 6px; }
@media (max-width: 900px) {
  .facts { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .facts div:nth-child(3) { padding-left: 0; border-left: 0; }
  .facts div:nth-child(n + 3) { border-top: 1px solid var(--rule); }
}
@media (max-width: 480px) {
  .facts { grid-template-columns: minmax(0, 1fr); }
  .facts div, .facts div + div { padding: 14px 0; border-left: 0; }
  .facts div + div { border-top: 1px solid var(--rule); }
}
</style>
