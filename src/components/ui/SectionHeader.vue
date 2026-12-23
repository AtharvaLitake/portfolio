<script setup lang="ts">
defineProps<{ title: string; lede?: string }>()
</script>

<template>
  <div class="head">
    <h2>{{ title }}</h2>
    <p v-if="lede">{{ lede }}</p>
  </div>
</template>

<style scoped>
.head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: 12px 32px; margin-bottom: 36px; }
p { color: var(--soft); font-size: 17px; max-width: 46ch; }
</style>
