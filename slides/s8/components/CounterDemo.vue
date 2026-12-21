<script setup>
import { computed, ref } from 'vue'

const count = ref(0)
const name = ref('小明')
const double = computed(() => count.value * 2)
</script>

<template>
  <div class="cd">
    <div class="cd-row">
      <button class="cd-btn" @click="count++">按我 +1</button>
      <span>count = <b>{{ count }}</b></span>
      <span>double = <b>{{ double }}</b></span>
    </div>
    <div class="cd-row">
      <input v-model="name" class="cd-in" placeholder="輸入名字">
      <span>哈囉，<b>{{ name }}</b>！</span>
    </div>
  </div>
</template>

<style scoped>
.cd { display: flex; flex-direction: column; gap: 14px; font-size: 18px; color: var(--c-text1); }
.cd-row { display: flex; align-items: center; gap: 16px; }
.cd-row b { color: var(--c-primary); font-family: 'JetBrains Mono', monospace; }
.cd-btn { background: #4f46e5; color: #fff; border: 0; border-radius: 8px; padding: 6px 16px; font-size: 16px; cursor: pointer; }
.cd-in { border: 1px solid #cbd5e1; border-radius: 8px; padding: 6px 10px; font-size: 16px; width: 160px; background: #fff; }
</style>
