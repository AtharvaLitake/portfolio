<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { prefersReducedMotion } from '@/utils/motion'

const props = withDefaults(
  defineProps<{ value: number; decimals?: number; suffix?: string; delay?: number; duration?: number }>(),
  { decimals: 0, suffix: '', delay: 400, duration: 1600 },
)

const format = (n: number) =>
  n.toLocaleString('en-US', { minimumFractionDigits: props.decimals, maximumFractionDigits: props.decimals }) +
  props.suffix

// Starts at the final value so the number is correct without JS or with reduced motion.
const text = ref(format(props.value))
let frame = 0

onMounted(() => {
  if (prefersReducedMotion()) return
  const ease = (t: number) => 1 - (1 - t) ** 3
  const t0 = performance.now() + props.delay
  const tick = (now: number) => {
    const p = Math.min(1, Math.max(0, (now - t0) / props.duration))
    text.value = format(props.value * ease(p))
    if (p < 1) frame = requestAnimationFrame(tick)
  }
  frame = requestAnimationFrame(tick)
})

onBeforeUnmount(() => cancelAnimationFrame(frame))
</script>

<template>
  <span>{{ text }}</span>
</template>
