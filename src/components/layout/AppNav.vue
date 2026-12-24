<script setup lang="ts">
import { profile } from '@/data/profile'

const links = [
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
]
</script>

<template>
  <nav>
    <div class="wrap">
      <a class="logo" href="#top"><span class="mono">{{ profile.initials }}</span>{{ profile.name }}</a>
      <div class="links">
        <a v-for="link in links" :key="link.href" :href="link.href">{{ link.label }}</a>
        <a class="res" :href="profile.contact.resume" download>Resume</a>
        <a class="cta" href="#contact">Contact</a>
      </div>
    </div>
  </nav>
</template>

<style scoped>
nav {
  position: sticky; top: 0; z-index: 9;
  background: color-mix(in srgb, var(--bg) 82%, transparent);
  backdrop-filter: saturate(1.4) blur(12px);
  border-bottom: 1px solid var(--rule);
  padding-inline: max(5vw, 16px);
}
nav .wrap { display: flex; align-items: center; gap: 16px; min-height: 64px; }
.logo { display: flex; align-items: center; gap: 10px; font-weight: 700; text-decoration: none; }
.mono { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 9px; background: var(--ink); color: var(--bg); font-weight: 800; font-size: 13px; }
.links { margin-left: auto; display: flex; gap: 2px; }
.links a { text-decoration: none; font-weight: 500; font-size: 15px; padding: 9px 14px; border-radius: 10px; color: var(--soft); transition: color .2s, background .2s; }
.links a:hover { color: var(--ink); background: var(--tile); }
.links .cta { background: var(--ink); color: var(--bg); }
.links .cta:hover { background: var(--acc); color: var(--bg); }
@media (max-width: 760px) { .links a:not(.cta):not(.res) { display: none; } }
</style>
