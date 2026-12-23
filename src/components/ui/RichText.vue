<script setup lang="ts">
import { computed } from 'vue'

// Renders text with **bold** segments as <strong>, without v-html.
const props = defineProps<{ text: string }>()

const parts = computed(() =>
  props.text.split(/\*\*(.+?)\*\*/g).map((value, i) => ({ value, bold: i % 2 === 1 })),
)
</script>

<template>
  <template v-for="(part, i) in parts" :key="i">
    <strong v-if="part.bold">{{ part.value }}</strong>
    <template v-else>{{ part.value }}</template>
  </template>
</template>
