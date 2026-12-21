<script setup>
import { computed, ref } from 'vue'

// 台北出發的大圓（直線）距離，約略值
const places = [
  { name: '台中', km: 140 },
  { name: '東京', km: 2100 },
  { name: '新加坡', km: 3230 },
  { name: '倫敦', km: 9780 },
  { name: '洛杉磯', km: 10900 },
  { name: '紐約', km: 12500 },
]
const pick = ref(4)
const FIBER = 200000 // 光纖中的光速，約每秒 20 萬公里

const p = computed(() => places[pick.value])
const oneWay = computed(() => p.value.km / FIBER * 1000)
const rtt = computed(() => oneWay.value * 2)
const fmt = (ms) => ms < 10 ? ms.toFixed(1) : Math.round(ms)
</script>

<template>
  <div class="lt">
    <div class="lt-places">
      <button v-for="(x, i) in places" :key="x.name" :class="{ on: i === pick }" @click="pick = i">{{ x.name }}</button>
    </div>
    <div class="lt-bar"><span>台北</span><i :style="{ width: `${Math.max(4, p.km / 12500 * 100)}%` }" /><span>{{ p.name }}</span></div>
    <div class="lt-grid">
      <div><small>直線距離</small><b>約 {{ p.km.toLocaleString() }} km</b></div>
      <div><small>單程（理論最快）</small><b>{{ fmt(oneWay) }} ms</b></div>
      <div><small>來回 RTT（理論最快）</small><b>{{ fmt(rtt) }} ms</b></div>
      <div class="warn"><small>開一條新的 HTTPS 連線（約 3 個 RTT）</small><b>{{ fmt(rtt * 3) }} ms 起跳</b></div>
    </div>
  </div>
</template>

<style scoped>
.lt { display: flex; flex-direction: column; gap: 12px; background: var(--c-bg2); border-radius: 14px; padding: 14px 18px; }
.lt-places { display: flex; gap: 8px; flex-wrap: wrap; }
.lt-places button { font-size: 15px; padding: 4px 14px; border-radius: 999px; border: 1px solid #cbd5e1; background: #fff; color: var(--c-text1); cursor: pointer; }
.lt-places button.on { background: var(--c-primary); border-color: var(--c-primary); color: #fff; font-weight: 700; }
.lt-bar { display: flex; align-items: center; gap: 10px; font-size: 14px; font-weight: 700; color: var(--c-text1); }
.lt-bar i { height: 8px; border-radius: 4px; background: linear-gradient(90deg, #6366f1, #06b6d4); transition: width .4s; }
.lt-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.lt-grid div { background: #fff; border-radius: 10px; padding: 8px 12px; }
.lt-grid small { display: block; font-size: 13px; color: var(--c-text2); }
.lt-grid b { font-size: 22px; color: var(--c-primary); font-family: 'JetBrains Mono', monospace; }
.lt-grid .warn b { color: #e11d48; }
</style>
