<script setup lang="ts">
import { profile } from '@/data/profile'
import AppIcon from '@/components/ui/AppIcon.vue'
import SectionHeader from '@/components/ui/SectionHeader.vue'
</script>

<template>
  <section id="skills" class="band skills">
    <div class="wrap">
      <SectionHeader
        title="Skills"
        lede="Comfortable across the stack, with a focus on Python and .NET services, Vue.js front ends and AI systems."
      />
      <div class="grid">
        <div v-for="group in profile.skills" :key="group.name" class="card">
          <h3><span class="ico"><AppIcon :name="group.icon" /></span>{{ group.name }}</h3>
          <div class="pills"><span v-for="s in group.items" :key="s">{{ s }}</span></div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skills { background: var(--tile); }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr)); gap: 14px; }
.card { background: var(--tile2); border: 1px solid var(--rule); border-radius: 18px; padding: 20px; display: grid; gap: 14px; align-content: start; }
h3 { font-size: 17px; display: flex; align-items: center; gap: 10px; }
.ico { width: 34px; height: 34px; border-radius: 10px; }
.ico :deep(svg) { width: 18px; height: 18px; }
.pills { display: flex; flex-wrap: wrap; gap: 7px; }
.pills span { font-size: 14px; font-weight: 500; padding: 5px 11px; border-radius: 8px; background: var(--tile); }
</style>
