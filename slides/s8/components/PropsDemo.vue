<script setup>
import { computed, ref } from 'vue'

const events = ref([
  { id: 1, name: 'Python 入門工作坊', likes: 0 },
  { id: 2, name: 'AI 應用講座', likes: 3 },
])
const total = computed(() => events.value.reduce((n, e) => n + e.likes, 0))
</script>

<template>
  <div class="pd">
    <div class="pd-parent">父元件：讚的總數 <b>{{ total }}</b></div>
    <DemoCard
      v-for="e in events"
      :key="e.id"
      :name="e.name"
      :likes="e.likes"
      @like="e.likes++"
    />
  </div>
</template>

<style scoped>
.pd { display: flex; flex-direction: column; gap: 8px; }
.pd-parent { font-size: 16px; color: var(--c-text1); }
.pd-parent b { color: #e11d48; font-family: 'JetBrains Mono', monospace; font-size: 20px; }
</style>
