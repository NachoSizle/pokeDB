<script setup lang="ts">
/**
 * Héroe 3D de la ficha: modelo Pokémon GO (GLB regular/shiny validados
 * especie a especie, pipeline-20) renderizado con Three.js.
 * Three.js y el GLB se cargan SOLO aquí, de forma diferida
 * (dynamic import + fetch tras idle): nunca entran en el bundle inicial
 * ni en la home. Si el modelo no está disponible, la ficha sigue viva
 * con el artwork oficial y reintento visible — nunca una pantalla rota.
 */
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { artworkUrl } from '@/lib/light';
import MODEL_PIPELINE from '@/data/model-pipeline.json';
import { settings } from '@/lib/store';

const props = defineProps<{ pokemonId: number; name: string }>();
const host = ref<HTMLElement | null>(null);
const state = ref<'poster' | 'loading' | 'ready' | 'fallback'>('poster');
const shiny = ref(settings.shiny);
const progress = ref(0);
let cleanup: (() => void) | null = null;
let loadToken = 0;

const base = (import.meta.env.PUBLIC_MODEL_BASE_URL as string | undefined)?.replace(/\/$/, '') ?? '';
const version = (import.meta.env.PUBLIC_MODEL_VERSION as string | undefined) ?? 'pipeline-20';
const modelUrl = () => `${base}/models/${shiny.value ? 'shiny' : 'regular'}/${props.pokemonId}.glb?v=${version}`;

async function load() {
  const token = ++loadToken;
  state.value = 'loading'; progress.value = 0;
  try {
    const [THREE, { GLTFLoader }] = await Promise.all([
      import('three'),
      import('three/addons/loaders/GLTFLoader.js'),
    ]);
    if (token !== loadToken || !host.value) return;
    cleanup?.();
    const el = host.value;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(el.clientWidth, el.clientHeight);
    el.replaceChildren(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, el.clientWidth / el.clientHeight, 0.1, 100);
    camera.position.set(0, 1.15, 5.4); camera.lookAt(0, 0.85, 0);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x33415e, 2.4));
    const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(3, 5, 4); scene.add(key);
    const plate = new THREE.Mesh(
      new THREE.CylinderGeometry(1.25, 1.4, 0.12, 48),
      new THREE.MeshStandardMaterial({ color: 0x22304d, roughness: 0.55 }),
    );
    plate.position.y = -0.06; scene.add(plate);

    const gltf = await new GLTFLoader().loadAsync(modelUrl(), (e) => {
      if (e.total) progress.value = Math.round((e.loaded / e.total) * 100);
    });
    if (token !== loadToken) { renderer.dispose(); return; }
    const model = gltf.scene;
    // Opacidad real en píxel: ningún material del cuerpo translúcido.
    model.traverse((o: any) => {
      if (o.isMesh && o.material) {
        for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
          if (!/flame|fire|gas/i.test(m.name ?? '')) { m.transparent = false; m.opacity = 1; m.depthWrite = true; }
        }
      }
    });
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const cfg = (MODEL_PIPELINE as Record<string, { yaw?: number; presentScale?: number; restLift?: number }>)[String(props.pokemonId)] ?? {};
    const fit = (2.15 / Math.max(size.x, size.y, size.z)) * (cfg.presentScale ?? 0.95);
    model.scale.setScalar(fit);
    const center = box.getCenter(new THREE.Vector3());
    model.position.set(-center.x * fit, -box.min.y * fit + (cfg.restLift ?? 0), -center.z * fit);
    const pivot = new THREE.Group();
    pivot.add(model);
    pivot.rotation.y = cfg.yaw ?? -0.34; // retrato frontal 3/4 validado
    scene.add(pivot);

    const mixer = gltf.animations.length ? new THREE.AnimationMixer(model) : null;
    const clip = gltf.animations.find((a: any) => /battlewait|defaultwait|idle|wait|stand/i.test(a.name)) ?? gltf.animations[0];
    if (mixer && clip) mixer.clipAction(clip).play();

    let dragging = false, px = 0, raf = 0, visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(el);
    const onDown = (e: PointerEvent) => { dragging = true; px = e.clientX; };
    const onMove = (e: PointerEvent) => { if (dragging) { pivot.rotation.y += (e.clientX - px) * 0.012; px = e.clientX; } };
    const onUp = () => { dragging = false; };
    el.addEventListener('pointerdown', onDown);
    addEventListener('pointermove', onMove); addEventListener('pointerup', onUp);
    const clock = new THREE.Clock();
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible || document.hidden) return; // cero GPU fuera de pantalla
      mixer?.update(clock.getDelta());
      if (!dragging) pivot.position.y = Math.sin(performance.now() / 900) * 0.02;
      renderer.render(scene, camera);
    };
    tick();
    cleanup = () => {
      cancelAnimationFrame(raf); io.disconnect();
      el.removeEventListener('pointerdown', onDown);
      removeEventListener('pointermove', onMove); removeEventListener('pointerup', onUp);
      renderer.dispose(); el.replaceChildren();
    };
    state.value = 'ready';
  } catch {
    if (token === loadToken) state.value = 'fallback';
  }
}

onMounted(() => {
  const start = () => load();
  if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 1600 });
  else setTimeout(start, 350);
});
watch(shiny, load);
onBeforeUnmount(() => { loadToken++; cleanup?.(); });
</script>

<template>
  <figure class="hero">
    <div ref="host" class="stage" role="img" :aria-label="`Modelo 3D de ${name}. Arrastra para girarlo.`">
      <img v-if="state !== 'ready'" class="poster" :src="artworkUrl(pokemonId, shiny)" :alt="name"
        width="475" height="475" fetchpriority="high" decoding="async" />
    </div>
    <figcaption>
      <span v-if="state === 'loading'">Cargando modelo GO… {{ progress }}%</span>
      <span v-else-if="state === 'fallback'">Modelo 3D no disponible aquí; artwork oficial en su lugar.</span>
      <span v-else>Modelo Pokémon GO · arrastra para orbitar</span>
      <button type="button" class="shiny" :aria-pressed="shiny" @click="shiny = !shiny">
        {{ shiny ? 'Shiny activo' : 'Ver shiny' }}
      </button>
      <button v-if="state === 'fallback'" type="button" class="shiny" @click="load">Reintentar 3D</button>
    </figcaption>
  </figure>
</template>

<style scoped>
.hero { margin: 0; }
.stage { position: relative; aspect-ratio: 1; max-height: min(72vh, 640px); margin-inline: auto;
  display: grid; place-items: center; touch-action: pan-y; cursor: grab; }
.stage :deep(canvas) { width: 100% !important; height: 100% !important; display: block; }
.poster { width: min(82%, 475px); height: auto; filter: drop-shadow(0 30px 40px rgba(0,0,0,.45));
  animation: float 4.5s ease-in-out infinite alternate; }
@keyframes float { to { transform: translateY(-12px); } }
figcaption { display: flex; gap: .6rem; align-items: center; justify-content: center; flex-wrap: wrap;
  color: var(--muted); font-size: .85rem; }
.shiny { border: 1px solid rgba(255,255,255,.3); background: rgba(255,255,255,.08); color: var(--paper);
  border-radius: 999px; padding: .5rem 1rem; min-height: 44px; font-weight: 800; }
.shiny[aria-pressed="true"] { background: var(--accent-2); color: #2a1a02; }
</style>
