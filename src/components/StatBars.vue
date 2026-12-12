<script setup lang="ts">
import type { Stat } from '@/lib/types';
defineProps<{ stats: Stat[] }>();
const pct = (v: number) => Math.min(100, Math.round((v / 160) * 100));
</script>
<template>
  <div class="stats">
    <div v-for="s in stats" :key="s.label" class="row">
      <span class="label">{{ s.label }}</span>
      <span class="bar" role="img" :aria-label="`${s.label}: ${s.value}`">
        <i :style="{ width: pct(s.value) + '%' }"></i>
      </span>
      <strong>{{ s.value }}</strong>
    </div>
  </div>
</template>
<style scoped>
.stats { display: grid; gap: .55rem; }
.row { display: grid; grid-template-columns: 5.2rem 1fr 2.2rem; align-items: center; gap: .7rem; font-size: .85rem; }
.label { color: var(--muted); font-weight: 700; }
.bar { height: .55rem; border-radius: 99px; background: rgba(255,255,255,.12); overflow: hidden; }
.bar i { display: block; height: 100%; border-radius: inherit;
  background: linear-gradient(90deg, var(--accent), var(--accent-2)); animation: grow .9s cubic-bezier(.2,.8,.2,1) both; }
@keyframes grow { from { width: 0; } }
</style>
