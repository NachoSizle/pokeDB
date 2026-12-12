<script setup lang="ts">
import { TYPE_COLORS } from '@/lib/light';
defineProps<{ type: string }>();
</script>
<template>
  <span class="chip" :style="{ background: TYPE_COLORS[type] ?? '#ccc' }">{{ type }}</span>
</template>
