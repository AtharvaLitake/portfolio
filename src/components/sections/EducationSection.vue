<script setup lang="ts">
import { profile } from '@/data/profile'
import AppIcon from '@/components/ui/AppIcon.vue'
import CountUp from '@/components/ui/CountUp.vue'

const edu = profile.education
const pg = profile.postgrad
const fill = `${(edu.cgpa / edu.scale) * 100}%`
</script>

<template>
  <section id="education" class="band">
    <div class="wrap two">
      <div>
        <h2>Education</h2>
        <div class="school pg">
          <span class="now">In progress</span>
          <div>
            <h3>{{ pg.school }}</h3>
            <p>{{ pg.degree }} · {{ pg.years }}</p>
            <p class="mode">{{ pg.mode }}, alongside full-time work</p>
          </div>
        </div>
        <div class="school">
          <div>
            <h3>{{ edu.school }}</h3>
            <p>{{ edu.degree }} · {{ edu.years }}</p>
          </div>
          <div class="gpa">
            <div class="row score">
              <CountUp class="big acc" :value="edu.cgpa" :decimals="2" />
              <span class="label">CGPA out of {{ edu.scale }}</span>
            </div>
            <div class="track"><div :style="{ width: fill }" /></div>
          </div>
        </div>
      </div>
      <div>
        <h2>Achievements</h2>
        <div class="ach">
          <div v-for="a in profile.achievements" :key="a.title" class="a">
            <span class="ico"><AppIcon :name="a.icon" /></span>
            <div><h3>{{ a.title }}</h3><p>{{ a.detail }}</p></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.two { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr); gap: clamp(28px, 5vw, 64px); }
.school { margin-top: 24px; border: 1px solid var(--rule); border-radius: 20px; padding: 26px; display: grid; gap: 18px; }
.school h3 { font-size: 21px; }
.school p { color: var(--soft); }
.pg { margin-top: 24px; gap: 10px; }
.pg + .school { margin-top: 12px; }
.now { justify-self: start; font-size: 13px; font-weight: 600; color: var(--acc); background: var(--accs); padding: 4px 10px; border-radius: 999px; }
.mode { font-size: 15px; }
.gpa { display: grid; gap: 8px; }
.score { align-items: baseline; }
.label { color: var(--soft); font-weight: 600; font-size: 14px; }
.track { height: 10px; border-radius: 5px; background: var(--tile); overflow: hidden; }
.track div { height: 100%; border-radius: 5px; background: var(--acc); transform-origin: left; animation: grow 1.6s .3s var(--ease) both; }
.ach { margin-top: 24px; display: grid; gap: 12px; }
.a { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 16px; align-items: center; padding: 18px; border-radius: 18px; background: var(--tile); }
.a h3 { font-size: 18px; margin-bottom: 2px; }
.a p { color: var(--soft); font-size: 15px; }
@media (max-width: 860px) { .two { grid-template-columns: minmax(0, 1fr); } }
</style>
