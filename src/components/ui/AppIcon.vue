<script setup lang="ts">
import { computed } from 'vue'
import { fillIcons, strokeIcons, type IconName } from '@/constants/icons'

const props = defineProps<{ name: IconName; size?: number }>()

const filled = computed(() => props.name in fillIcons)
// Markup comes only from the static icon tables above, never from user input.
const markup = computed(() =>
  filled.value
    ? fillIcons[props.name as keyof typeof fillIcons]
    : strokeIcons[props.name as keyof typeof strokeIcons],
)
</script>

<template>
  <svg
    viewBox="0 0 24 24"
    :width="size"
    :height="size"
    :style="size ? { width: `${size}px`, height: `${size}px` } : undefined"
    :fill="filled ? 'currentColor' : 'none'"
    :stroke="filled ? undefined : 'currentColor'"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    v-html="markup"
  />
</template>
