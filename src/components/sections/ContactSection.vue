<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { profile } from '@/data/profile'
import AppIcon from '@/components/ui/AppIcon.vue'

const { email, github, linkedin } = profile.contact
const roles = profile.openTo.map((r) => r.replace(/ Engineer$/, ''))
const rolesText = `${roles.slice(0, -1).join(', ')} or ${roles.at(-1)} Engineer`

const status = ref('')
const visible = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

async function copyEmail() {
  status.value = '' // reset so screen readers announce repeat clicks
  try {
    await navigator.clipboard.writeText(email)
    status.value = 'Copied'
  } catch {
    status.value = 'Select and copy the address above'
  }
  visible.value = true
  clearTimeout(timer)
  timer = setTimeout(() => (visible.value = false), 2000)
}

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <section id="contact" class="band">
    <div class="wrap">
      <div class="box">
        <h2>Let's build something that ships.</h2>
        <p>
          Looking for my next role as a {{ rolesText }}. Based in Pune and {{ profile.relocation }}. Email is the
          fastest way to reach me.
        </p>
        <div class="btns">
          <button class="btn solid" type="button" aria-label="Copy email address" @click="copyEmail">
            <AppIcon name="copy" :size="16" />{{ email }}
          </button>
          <a class="btn" :href="`mailto:${email}`">Open email</a>
          <a class="btn" :href="linkedin">LinkedIn</a>
          <a class="btn" :href="github">GitHub</a>
          <span class="status" :class="{ on: visible }" role="status">{{ status }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.box { position: relative; overflow: hidden; border-radius: 28px; background: #151927; border: 1px solid #262c40; color: var(--ink); padding: clamp(32px, 6vw, 72px); display: grid; gap: 22px; }
.box::before { content: ""; position: absolute; width: 520px; height: 520px; right: -140px; top: -200px; border-radius: 50%; background: radial-gradient(circle, color-mix(in srgb, var(--acc) 50%, transparent), transparent 65%); pointer-events: none; }
.box > * { position: relative; }
h2 { font-size: clamp(36px, 5.4vw, 64px); max-width: 20ch; letter-spacing: -.04em; }
p { font-size: 18px; max-width: 50ch; opacity: .75; }
.btn { background: transparent; color: var(--ink); border-color: rgba(237, 239, 243, .3); }
.btn:hover { border-color: var(--ink); }
.btn.solid { background: #fff; color: #0f1115; border-color: #fff; }
.btn.solid:hover { background: var(--acc); border-color: var(--acc); color: var(--bg); }
.status { font-size: 14px; opacity: 0; transition: opacity .3s; align-self: center; }
.status.on { opacity: 1; }
</style>
