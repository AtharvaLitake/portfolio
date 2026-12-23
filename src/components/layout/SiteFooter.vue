<script setup lang="ts">
import { profile } from '@/data/profile'

const year = new Date().getFullYear()
</script>

<template>
  <footer>
    <div class="wrap">
      <span>© {{ year }} {{ profile.name }}</span>
      <a href="#top">Back to top</a>
    </div>
  </footer>
</template>

<style scoped>
footer { padding: 24px max(5vw, 16px) 40px; color: var(--soft); font-size: 14px; }
.wrap { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px; }
</style>
