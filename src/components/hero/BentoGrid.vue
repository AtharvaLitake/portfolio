<script setup lang="ts">
import MetricOpsTile from '@/components/hero/tiles/MetricOpsTile.vue'
import Ee360Tile from '@/components/hero/tiles/Ee360Tile.vue'
import WorkflowTile from '@/components/hero/tiles/WorkflowTile.vue'
import RedTeamTile from '@/components/hero/tiles/RedTeamTile.vue'
import TechfiestaTile from '@/components/hero/tiles/TechfiestaTile.vue'
</script>

<template>
  <div id="work" class="bento">
    <MetricOpsTile class="mo" />
    <Ee360Tile class="span2" style="animation-delay: .08s" />
    <WorkflowTile class="span2" style="animation-delay: .16s" />
    <RedTeamTile class="span2" style="animation-delay: .24s" />
    <TechfiestaTile class="span2" style="animation-delay: .32s" />
  </div>
</template>

<style scoped>
.bento { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; margin-top: clamp(40px, 5vw, 64px); }
.mo { grid-column: span 2; grid-row: span 2; }
.span2 { grid-column: span 2; }
@media (max-width: 1000px) { .bento { grid-template-columns: repeat(2, minmax(0, 1fr)); } .mo { grid-row: auto; } }
@media (max-width: 560px) { .bento { grid-template-columns: minmax(0, 1fr); } .mo, .span2 { grid-column: auto; } }
</style>
