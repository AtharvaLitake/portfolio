<script setup lang="ts">
import { profile } from '@/data/profile'
import AppIcon from '@/components/ui/AppIcon.vue'
import RichText from '@/components/ui/RichText.vue'
import FactsRow from '@/components/hero/FactsRow.vue'
import BentoGrid from '@/components/hero/BentoGrid.vue'
</script>

<template>
  <header id="top" class="band hero">
    <div class="wrap">
      <div class="intro">
        <div>
          <span class="avail">{{ profile.role }} · {{ profile.company }}</span>
          <h1>
            <span v-for="line in profile.headline" :key="line" class="ln"><span>{{ line }}</span></span>
          </h1>
        </div>
        <div class="side">
          <p><RichText :text="profile.summary" /></p>
          <div class="btns">
            <a class="btn solid" href="#contact">Get in touch</a>
            <a class="btn" :href="profile.contact.resume" download><AppIcon name="download" />Resume</a>
            <a class="btn" :href="profile.contact.github"><AppIcon name="github" />GitHub</a>
            <a class="btn" :href="profile.contact.linkedin"><AppIcon name="linkedin" />LinkedIn</a>
          </div>
        </div>
      </div>

      <FactsRow />
      <BentoGrid />
    </div>
  </header>
</template>

<style scoped>
.hero { padding-bottom: clamp(28px, 4vw, 48px); }
.intro { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: 24px 56px; align-items: end; }
.avail { display: inline-flex; font-size: 14px; font-weight: 500; color: var(--soft); margin-bottom: 22px; }
h1 { font-size: clamp(44px, 6.4vw, 80px); font-weight: 800; letter-spacing: -.045em; line-height: 1; }
.ln { display: block; overflow: hidden; padding-bottom: .06em; }
.ln span { display: block; animation: rise .9s var(--ease) both; }
.ln:nth-child(2) span { animation-delay: .1s; color: var(--soft); }
.side { display: grid; gap: 22px; animation: fade .8s .3s both; }
.side p { font-size: 18px; color: var(--soft); max-width: 44ch; }
.side p :deep(strong) { color: var(--ink); font-weight: 600; }
@media (max-width: 900px) { .intro { grid-template-columns: minmax(0, 1fr); } }
@media (max-width: 560px) {
  .side .btns { display: grid; grid-template-columns: 1fr 1fr; }
  .side .btn { justify-content: center; }
}
</style>
