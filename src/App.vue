<script setup lang="ts">
import AppNav from '@/components/layout/AppNav.vue'
import HeroSection from '@/components/sections/HeroSection.vue'
import ExperienceSection from '@/components/sections/ExperienceSection.vue'
import SkillsSection from '@/components/sections/SkillsSection.vue'
import EducationSection from '@/components/sections/EducationSection.vue'
import ContactSection from '@/components/sections/ContactSection.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
</script>

<template>
  <a class="skip" href="#work">Skip to content</a>
  <AppNav />
  <main>
    <HeroSection />
    <ExperienceSection />
    <SkillsSection />
    <EducationSection />
    <ContactSection />
  </main>
  <SiteFooter />
</template>

<style scoped>
.skip { position: absolute; left: -9999px; }
.skip:focus { left: 16px; top: 12px; z-index: 10; background: var(--ink); color: var(--bg); padding: 8px 12px; border-radius: 8px; }
</style>
