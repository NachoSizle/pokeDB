<script setup lang="ts">
/** Resumen / Combate / Defensa / Evolución. Evolución solo si existe. */
import { computed, onMounted, ref } from 'vue';
import type { Pokemon } from '@/lib/types';
import { spriteUrl, TYPE_COLORS } from '@/lib/light';
import MAP from '@/data/map-pokemon.json';
import TYPE_CHART from '@/data/type-chart.json';
const byId = (id: number) => MAP[id - 1];
const defenses = (p: Pokemon) => Object.keys(TYPE_CHART).map((atk) => ({ type: atk, mult: p.types.reduce((a, d) => a * ((TYPE_CHART as any)[atk]?.[d] ?? 1), 1) })).filter((d) => d.mult !== 1).sort((a, b) => b.mult - a.mult);
import { diary, loadDiary, toggleTeam, visit } from '@/lib/store';
import StatBars from './StatBars.vue';
import EvolutionChain from './EvolutionChain.vue';
import TypeBadge from './TypeBadge.vue';

const props = defineProps<{ pokemon: Pokemon }>();
const p = props.pokemon;
const tabs = computed(() => ['Resumen', 'Combate', 'Defensa', ...(p.evolution.length > 1 ? ['Evolución'] : [])]);
const tab = ref('Resumen');
const pp = ref(p.moves.map((m) => m.pp));
const fx = ref('');
const captureMsg = ref('');
const defs = defenses(p);
const inTeam = computed(() => diary.team.includes(p.id));
const trainerScale = computed(() => Math.max(8, Math.min(100, (p.height / 1.7) * 100)));

function attack(i: number) {
  if (pp.value[i] <= 0) return;
  pp.value[i] -= 1;
  fx.value = p.moves[i].name;
  setTimeout(() => { fx.value = ''; }, 900);
}
function capture() {
  const ok = toggleTeam(p.id);
  captureMsg.value = inTeam.value
    ? `¡${p.name} capturado y en tu equipo (${diary.team.length}/6)!`
    : ok ? `${p.name} salió del equipo.` : 'Equipo completo (6). Libera un hueco en el diario.';
}
onMounted(() => { loadDiary(); visit(p.id); });
</script>

<template>
  <section class="ficha panel">
    <div class="head">
      <div>
        <p class="num">N.º {{ String(p.id).padStart(3, '0') }} · {{ p.category }} · Gen I</p>
        <h1>{{ p.name }}</h1>
        <p class="types"><TypeBadge v-for="t in p.types" :key="t" :type="t" /></p>
      </div>
      <button class="btn" type="button" @click="capture">{{ inTeam ? 'En tu equipo ✓' : 'Capturar' }}</button>
    </div>
    <p v-if="captureMsg" role="status" class="msg">{{ captureMsg }}</p>

    <div class="tabs" role="tablist" aria-label="Secciones de la ficha">
      <button v-for="t in tabs" :key="t" role="tab" :aria-selected="tab === t"
        :class="{ on: tab === t }" type="button" @click="tab = t">{{ t }}</button>
    </div>

    <div v-if="tab === 'Resumen'" role="tabpanel">
      <blockquote>{{ p.description }}</blockquote>
      <p><strong>Dónde vive:</strong> <a href="/">{{ p.zoneName }}</a> · {{ p.height.toLocaleString('es-ES') }} m · {{ p.weight.toLocaleString('es-ES') }} kg</p>
      <div class="scale" aria-label="Tamaño junto a un entrenador de 1,7 metros, a escala real">
        <span class="trainer" title="Entrenador · 1,7 m"></span>
        <img :src="spriteUrl(p.id)" :alt="p.name" width="96" height="96" loading="lazy"
          :style="{ height: trainerScale + '%', width: 'auto' }" />
        <small>Escala real junto a un entrenador (1,7 m)</small>
      </div>
      <StatBars :stats="p.stats" />
    </div>

    <div v-else-if="tab === 'Combate'" role="tabpanel">
      <p class="fx" aria-live="polite">{{ fx ? `¡${fx}!` : 'Elige un ataque característico' }}</p>
      <div class="moves">
        <button v-for="(m, i) in p.moves" :key="m.name" type="button" :disabled="pp[i] <= 0"
          :style="{ '--c': TYPE_COLORS[m.type] }" @click="attack(i)">
          <strong>{{ m.name }}</strong>
          <span>{{ m.type }} · {{ m.category }} · Pot. {{ m.power ?? '—' }} · Prec. {{ m.accuracy ?? '—' }}</span>
          <span>PP {{ pp[i] }}/{{ m.pp }}</span>
        </button>
      </div>
    </div>

    <div v-else-if="tab === 'Defensa'" role="tabpanel">
      <ul class="defs">
        <li v-for="d in defs" :key="d.type">
          <TypeBadge :type="d.type" />
          <strong :class="{ weak: d.mult > 1, resist: d.mult < 1 }">×{{ d.mult }}</strong>
        </li>
      </ul>
      <p v-if="!defs.length">Sin debilidades ni resistencias destacadas.</p>
    </div>

    <div v-else role="tabpanel">
      <EvolutionChain :chain="p.evolution" :current="p.id" />
      <p class="evo-names">{{ p.evolution.map((id) => byId(id).name).join(' → ') }}</p>
    </div>
  </section>
</template>

<style scoped>
.ficha { padding: 1.3rem; }
.head { display: flex; justify-content: space-between; gap: 1rem; align-items: start; flex-wrap: wrap; }
h1 { font-size: clamp(2.4rem, 6vw, 4.2rem); line-height: .95; margin: .2rem 0 .6rem; }
.num { font-family: var(--mono); color: var(--muted); margin: 0; }
.types { display: flex; gap: .4rem; margin: 0; }
.msg { color: var(--accent); font-weight: 700; }
.tabs { display: flex; gap: .45rem; flex-wrap: wrap; margin: 1.1rem 0; }
.tabs button { border: 0; border-radius: 999px; padding: .6rem 1.05rem; min-height: 44px;
  background: rgba(255,255,255,.1); color: var(--paper); font-weight: 800; }
.tabs button.on { background: var(--accent); color: #16210a; }
blockquote { margin: 0 0 1rem; padding: 1rem 1.1rem; border-left: 4px solid var(--accent);
  background: rgba(255,255,255,.06); border-radius: 0 14px 14px 0; font-size: 1.05rem; }
.scale { display: flex; align-items: end; gap: 1.2rem; height: 150px; margin: 1rem 0;
  border-bottom: 2px dashed rgba(255,255,255,.3); padding-bottom: .4rem; }
.trainer { width: 26px; height: 100%; border-radius: 13px 13px 4px 4px;
  background: linear-gradient(#f2c29b 0 18%, #2e6fd8 18% 62%, #22304d 62%); }
.scale small { color: var(--muted); }
.fx { font-size: 1.3rem; font-weight: 900; min-height: 1.6em; color: var(--accent-2); }
.moves { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: .7rem; }
.moves button { text-align: left; border: 0; border-left: 8px solid var(--c); border-radius: 14px;
  padding: .9rem 1rem; background: rgba(255,255,255,.08); color: var(--paper); display: grid; gap: .25rem;
  transition: transform .16s ease; }
.moves button:hover:not(:disabled) { transform: translateY(-3px) scale(1.01); }
.moves button:disabled { opacity: .4; }
.defs { list-style: none; display: flex; flex-wrap: wrap; gap: .6rem; padding: 0; }
.defs li { display: flex; gap: .45rem; align-items: center; background: rgba(255,255,255,.07);
  padding: .45rem .6rem; border-radius: 999px; }
.weak { color: #ff8a7a; } .resist { color: var(--accent); }
.evo-names { color: var(--muted); }
</style>
