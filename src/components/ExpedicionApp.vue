<script setup lang="ts">
import { onMounted } from 'vue';
import markup from '../expedicion/markup.html?raw';

/**
 * Expedición fiel: el markup, CSS y JS son los de la propuesta
 * validada (propuesta-visual), externalizados sin rediseñar:
 * data-URIs -> /scene/*, modelos -> /models/*, FX -> /scene/fx/*.
 * Vue monta la isla y carga los scripts exactos en orden.
 */
const props = defineProps<{ initialId?: number }>();

function load(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) return resolve();
    const s = document.createElement('script');
    s.src = src;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error(`No se pudo cargar ${src}`));
    document.body.appendChild(s);
  });
}

onMounted(async () => {
  await load('/expedicion/three.js');
  await load('/expedicion/gltf-loader.js');
  await load('/expedicion/app-1.js');
  await load('/expedicion/app-2.js');
  await load('/expedicion/app-3.js');
  if (props.initialId) {
    const w = window as unknown as {
      selectPokemon?: (id: number) => void;
      openHabitat?: () => void;
    };
    setTimeout(() => {
      w.selectPokemon?.(props.initialId!);
      setTimeout(() => w.openHabitat?.(), 650);
    }, 350);
  }
});
</script>

<template>
  <div v-html="markup" />
</template>
