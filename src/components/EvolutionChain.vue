<script setup lang="ts">
import { spriteUrl } from '@/lib/light';
import MAP from '@/data/map-pokemon.json';
const byId = (id: number) => MAP[id - 1];
defineProps<{ chain: number[]; current: number }>();
</script>
<template>
  <ol class="chain">
    <li v-for="(id, i) in chain" :key="id">
      <span v-if="i" class="arrow" aria-hidden="true">→</span>
      <a :href="`/pokemon/${id}/`" :class="{ current: id === current }" :aria-current="id === current ? 'page' : undefined">
        <img :src="spriteUrl(id)" :alt="byId(id).name" width="72" height="72" loading="lazy" decoding="async" />
        <span>#{{ String(id).padStart(3, '0') }} {{ byId(id).name }}</span>
      </a>
    </li>
  </ol>
</template>
<style scoped>
.chain { display: flex; flex-wrap: wrap; align-items: center; gap: .6rem; list-style: none; margin: 0; padding: 0; }
li { display: flex; align-items: center; gap: .6rem; }
a { display: grid; justify-items: center; gap: .2rem; text-decoration: none; font-size: .8rem; font-weight: 700;
  padding: .6rem; border-radius: 14px; background: rgba(255,255,255,.06); transition: transform .18s ease; }
a:hover { transform: translateY(-3px); }
a.current { outline: 2px solid var(--accent); }
.arrow { color: var(--muted); font-size: 1.2rem; }
</style>
