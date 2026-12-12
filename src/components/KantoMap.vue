<script setup lang="ts">
/**
 * Expedición: mapa vivo de Kanto (mundo 2560×1707, mismas zonas y
 * posiciones deterministas validadas en la propuesta). Pan + zoom con
 * puntero/rueda/pinch, búsqueda y filtro por tipo sin bloquear el mapa,
 * Poké Radar, diario/equipo persistentes y configuración con ciclo solar.
 */
import { computed, onMounted, ref } from 'vue';
import POKEMON from '@/data/map-pokemon.json';
import CITIES_RAW from '@/data/cities.json';
const CITIES = CITIES_RAW as unknown as [string, number, number, number, string, number, string][];
import { TYPES, spriteUrl, TYPE_COLORS } from '@/lib/light';
import { diary, loadDiary, settings, solarPhase, resetDiary, type SolarMode } from '@/lib/store';
import TypeBadge from './TypeBadge.vue';

const W = 2560, H = 1707;
const query = ref(''); const typeFilter = ref('');
const scale = ref(1); const tx = ref(0); const ty = ref(0);
const selected = ref<number | null>(null);
const panel = ref<'none' | 'radar' | 'diary' | 'settings'>('none');
const radarSignals = ref<number[]>([]); const radarMsg = ref('');
const phase = ref(solarPhase());

const visible = computed(() => POKEMON.filter((p) =>
  (!typeFilter.value || p.types.includes(typeFilter.value)) &&
  (!query.value || p.name.toLowerCase().includes(query.value.toLowerCase()) || String(p.id) === query.value.trim())));
const visibleIds = computed(() => new Set(visible.value.map((p) => p.id)));
const sel = computed(() => (selected.value ? POKEMON[selected.value - 1] : null));

function clamp() {
  scale.value = Math.min(4, Math.max(1, scale.value));
  tx.value = Math.min(0, Math.max(W - W * scale.value, tx.value));
  ty.value = Math.min(0, Math.max(H - H * scale.value, ty.value));
}
function zoom(f: number, cx = W / 2, cy = H / 2) {
  const next = Math.min(4, Math.max(1, scale.value * f));
  tx.value = cx - (cx - tx.value) * (next / scale.value);
  ty.value = cy - (cy - ty.value) * (next / scale.value);
  scale.value = next; clamp();
}
function flyTo(id: number) {
  const p = POKEMON[id - 1]; selected.value = id;
  scale.value = 2.4; tx.value = W / 2 - p.pos[0] * scale.value; ty.value = H / 2 - p.pos[1] * scale.value; clamp();
}
function resetView() { scale.value = 1; tx.value = 0; ty.value = 0; selected.value = null; }

let drag: { x: number; y: number; tx: number; ty: number } | null = null;
const pointers = new Map<number, { x: number; y: number }>();
function onDown(e: PointerEvent) {
  (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  drag = { x: e.clientX, y: e.clientY, tx: tx.value, ty: ty.value };
}
function onMove(e: PointerEvent) {
  if (!drag) return;
  const el = (e.currentTarget as HTMLElement).getBoundingClientRect();
  const k = W / el.width;
  if (pointers.size === 2) {
    const [a, b] = [...pointers.values()];
    const before = Math.hypot(a.x - b.x, a.y - b.y);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const [c, d] = [...pointers.values()];
    zoom(Math.hypot(c.x - d.x, c.y - d.y) / before);
    return;
  }
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  tx.value = drag.tx + (e.clientX - drag.x) * k;
  ty.value = drag.ty + (e.clientY - drag.y) * k;
  clamp();
}
function onUp(e: PointerEvent) { pointers.delete(e.pointerId); if (!pointers.size) drag = null; }
function onWheel(e: WheelEvent) {
  const el = (e.currentTarget as HTMLElement).getBoundingClientRect();
  zoom(e.deltaY < 0 ? 1.15 : 0.87, ((e.clientX - el.left) / el.width) * W, ((e.clientY - el.top) / el.height) * H);
}

function runRadar() {
  panel.value = 'radar';
  const pool = visible.value.length ? visible.value : POKEMON;
  radarSignals.value = Array.from({ length: 7 }, () => pool[Math.floor(Math.random() * pool.length)].id);
  radarMsg.value = 'Señales en la hierba alta…';
  setTimeout(() => {
    const hit = radarSignals.value[Math.floor(Math.random() * radarSignals.value.length)];
    diary.radarChain += 1; diary.lastRadarId = hit;
    radarMsg.value = `¡${POKEMON[hit - 1].name} salvaje! Cadena ×${diary.radarChain}`;
    flyTo(hit);
  }, 1400);
}
function setSolar(m: SolarMode) { settings.solar = m; phase.value = solarPhase(); }
onMounted(() => { loadDiary(); phase.value = solarPhase(); });
</script>

<template>
  <div class="expedition" :data-solar="phase">
    <header class="bar panel">
      <a class="brand" href="/">PokéDB <strong>Expedición</strong></a>
      <label class="search">
        <span class="sr">Buscar Pokémon</span>
        <input v-model="query" type="search" placeholder="Buscar por nombre o número…" autocomplete="off" />
      </label>
      <label class="sr" for="type">Tipo</label>
      <select id="type" v-model="typeFilter">
        <option value="">Todos los tipos</option>
        <option v-for="t in TYPES" :key="t" :value="t">{{ t }}</option>
      </select>
      <nav aria-label="Herramientas de expedición">
        <button type="button" @click="runRadar">Poké Radar</button>
        <button type="button" @click="panel = panel === 'diary' ? 'none' : 'diary'">
          Diario {{ diary.visited.length }}/151
        </button>
        <button type="button" @click="panel = panel === 'settings' ? 'none' : 'settings'">Configuración</button>
      </nav>
    </header>

    <div class="map" role="application" aria-label="Mapa de Kanto con los 151 Pokémon"
      @pointerdown="onDown" @pointermove="onMove" @pointerup="onUp" @pointercancel="onUp" @wheel.prevent="onWheel">
      <div class="world" :style="{ transform: `translate(${tx / W * 100}%, ${ty / H * 100}%) scale(${scale})` }">
        <svg class="terrain" :viewBox="`0 0 ${W} ${H}`" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" :stop-color="phase === 'noche' ? '#122a4a' : '#2e7fb8'" />
              <stop offset="1" :stop-color="phase === 'noche' ? '#0a1a30' : '#1b5e8f'" />
            </linearGradient>
            <linearGradient id="land" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" :stop-color="phase === 'noche' ? '#2c4a34' : '#7fb069'" />
              <stop offset=".55" :stop-color="phase === 'noche' ? '#3a5a3c' : '#a7c957'" />
              <stop offset="1" :stop-color="phase === 'noche' ? '#54452a' : '#e9c46a'" />
            </linearGradient>
          </defs>
          <rect :width="W" :height="H" fill="url(#sea)" opacity=".82" />
          <path fill="url(#land)" stroke="#386641" stroke-width="10"
            d="M180 220 L620 90 L1180 60 L1900 90 L2380 260 L2440 700 L2260 1080 L1900 1240 L1760 1500 L1180 1620 L520 1580 L240 1280 L140 760 Z" />
          <path fill="#5b8e7d" opacity=".65" d="M420 420 Q900 260 1500 420 T2280 620 L2200 980 Q1500 820 900 980 T360 820 Z" />
          <path fill="none" stroke="#f4ecd8" stroke-width="16" stroke-dasharray="4 26" stroke-linecap="round" opacity=".8"
            d="M627 1255 L610 760 L610 540 L1062 300 L1850 220 L2266 640 L1702 940 L1216 1357" />
          <g v-for="c in CITIES" :key="c[0]">
            <circle :cx="c[1]" :cy="c[2]" r="17" fill="#f4ecd8" stroke="#0d1526" stroke-width="6" />
            <text :x="c[1]" :y="c[2] - 30" text-anchor="middle" class="city">{{ c[4] }}</text>
          </g>
        </svg>
        <button v-for="p in POKEMON" :key="p.id" type="button" class="pin"
          :class="{ dim: !visibleIds.has(p.id), active: selected === p.id, seen: diary.visited.includes(p.id) }"
          :style="{ left: (p.pos[0] / W * 100) + '%', top: (p.pos[1] / H * 100) + '%', '--c': TYPE_COLORS[p.types[0]] }"
          :aria-label="`#${p.id} ${p.name}, ${p.zoneName}`" @click.stop="flyTo(p.id)" @pointerdown.stop>
          <img :src="spriteUrl(p.id)" alt="" width="44" height="44" loading="lazy" decoding="async" draggable="false" />
        </button>
        <div v-if="sel" class="reticle" :style="{ left: (sel.pos[0] / W * 100) + '%', top: (sel.pos[1] / H * 100) + '%' }" aria-hidden="true"></div>
      </div>
      <div class="zoom" aria-label="Zoom del mapa">
        <button type="button" aria-label="Acercar" @click="zoom(1.3)">+</button>
        <button type="button" aria-label="Alejar" @click="zoom(0.77)">−</button>
        <button type="button" @click="resetView">Kanto entero</button>
      </div>
    </div>

    <aside v-if="sel" class="card panel" aria-live="polite">
      <p class="num">N.º {{ String(sel.id).padStart(3, '0') }} · {{ sel.zoneName }}</p>
      <h2>{{ sel.name }}</h2>
      <p class="types"><TypeBadge v-for="t in sel.types" :key="t" :type="t" /></p>
      <p>Hábitat canónico en Kanto. Abre la ficha para ver su modelo 3D de Pokémon GO.</p>
      <a class="btn" :href="`/pokemon/${sel.id}/`">Abrir ficha</a>
      <button class="btn ghost" type="button" @click="selected = null">Cerrar</button>
    </aside>

    <aside v-if="panel === 'radar'" class="sheet panel" aria-live="polite">
      <h2>Poké Radar</h2><p>{{ radarMsg }}</p>
      <p class="signals"><span v-for="(id, i) in radarSignals" :key="i" :style="{ animationDelay: i * 0.12 + 's' }">?</span></p>
      <button class="btn" type="button" @click="runRadar">Otra señal</button>
    </aside>

    <aside v-if="panel === 'diary'" class="sheet panel">
      <h2>Diario de a bordo</h2>
      <p>{{ diary.visited.length }} especies vistas · Equipo {{ diary.team.length }}/6 · Cadena radar ×{{ diary.radarChain }}</p>
      <p class="team">
        <a v-for="id in diary.team" :key="id" :href="`/pokemon/${id}/`">
          <img :src="spriteUrl(id)" :alt="POKEMON[id - 1].name" width="52" height="52" loading="lazy" />
        </a>
        <span v-if="!diary.team.length">Captura desde una ficha para formar tu equipo.</span>
      </p>
      <button class="btn ghost" type="button" @click="resetDiary()">Reiniciar diario</button>
    </aside>

    <aside v-if="panel === 'settings'" class="sheet panel">
      <h2>Configuración</h2>
      <p>Ciclo solar del mapa</p>
      <p class="row">
        <button v-for="m in (['auto','amanecer','dia','atardecer','noche'] as SolarMode[])" :key="m"
          type="button" :class="{ on: settings.solar === m }" @click="setSolar(m)">{{ m }}</button>
      </p>
      <label><input v-model="settings.shiny" type="checkbox" /> Variantes shiny por defecto en fichas</label>
    </aside>
  </div>
</template>

<style scoped>
.expedition { position: fixed; inset: 0; overflow: hidden; background: #123 url('/scene/kanto-world.webp?v=pipeline-20') center / cover no-repeat; }
.expedition[data-solar="amanecer"] { filter: saturate(1.1) hue-rotate(-8deg); }
.expedition[data-solar="atardecer"] { filter: saturate(1.15) hue-rotate(-16deg) brightness(.94); }
.expedition[data-solar="noche"] { filter: brightness(.82) saturate(.9); }
.bar { position: absolute; z-index: 5; top: max(.8rem, env(safe-area-inset-top)); left: .8rem; right: .8rem;
  display: flex; flex-wrap: wrap; gap: .6rem; align-items: center; padding: .65rem .8rem; }
.brand { font-size: 1.15rem; text-decoration: none; margin-right: auto; }
.brand strong { color: var(--accent); }
input[type="search"], select { border: 1px solid rgba(255,255,255,.25); border-radius: 999px;
  background: rgba(255,255,255,.1); color: var(--paper); padding: .55rem .9rem; min-height: 44px; }
select option { color: #111; }
nav { display: flex; gap: .45rem; flex-wrap: wrap; }
nav button, .row button { border: 0; border-radius: 999px; padding: .55rem .9rem; min-height: 44px;
  background: rgba(255,255,255,.12); color: var(--paper); font-weight: 700; }
.row button.on { background: var(--accent); color: #16210a; }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
.map { position: absolute; inset: 0; touch-action: none; cursor: grab; }
.map:active { cursor: grabbing; }
.world { position: absolute; inset: 0; transform-origin: 0 0; will-change: transform; }
.terrain { position: absolute; inset: 0; width: 100%; height: 100%; }
.city { font: 800 30px var(--font); fill: #0d1526; paint-order: stroke; stroke: #f4ecd8; stroke-width: 7; letter-spacing: .08em; }
.pin { position: absolute; width: 46px; height: 46px; margin: -23px; border-radius: 50%;
  border: 3px solid var(--c, #fff); background: rgba(244,236,216,.92); padding: 2px;
  transition: opacity .25s ease, transform .18s ease; }
.pin img { width: 100%; height: 100%; object-fit: contain; pointer-events: none; }
.pin:hover, .pin.active { transform: scale(1.25); z-index: 3; }
.pin.dim { opacity: .12; pointer-events: none; }
.pin.seen { box-shadow: 0 0 0 3px var(--accent); }
.reticle { position: absolute; width: 92px; height: 92px; margin: -46px; border: 3px dashed var(--accent);
  border-radius: 50%; animation: spin 9s linear infinite; pointer-events: none; }
@keyframes spin { to { transform: rotate(360deg); } }
.zoom { position: absolute; right: .8rem; bottom: max(.8rem, env(safe-area-inset-bottom)); display: flex; gap: .45rem; z-index: 4; }
.zoom button { border: 0; border-radius: 999px; min-width: 48px; min-height: 48px; padding: 0 1rem;
  background: var(--panel); color: var(--paper); font-weight: 900; box-shadow: var(--shadow); }
.card, .sheet { position: absolute; z-index: 6; left: .8rem; bottom: max(.8rem, env(safe-area-inset-bottom));
  width: min(380px, calc(100vw - 1.6rem)); padding: 1.1rem 1.2rem; animation: rise .45s cubic-bezier(.2,.9,.25,1.2) both; }
@keyframes rise { from { transform: translateY(26px); opacity: 0; } }
.card h2, .sheet h2 { margin: .15rem 0 .5rem; font-size: 2rem; line-height: 1; }
.num { color: var(--muted); font-family: var(--mono); margin: 0; }
.types { display: flex; gap: .4rem; }
.card .btn { display: inline-block; text-decoration: none; margin-right: .5rem; }
.signals { display: flex; gap: .5rem; }
.signals span { width: 40px; height: 40px; display: grid; place-items: center; border-radius: 50%;
  background: rgba(198,242,78,.2); color: var(--accent); font-weight: 900; animation: pulse 1s ease-in-out infinite alternate; }
@keyframes pulse { to { transform: scale(1.22); } }
.team { display: flex; gap: .4rem; flex-wrap: wrap; }
.row { display: flex; gap: .4rem; flex-wrap: wrap; }
@media (max-width: 720px) {
  .bar { gap: .45rem; } .brand { width: 100%; margin: 0; }
  .search { flex: 1; } .search input { width: 100%; }
  .card, .sheet { left: .5rem; right: .5rem; width: auto; }
}
</style>
