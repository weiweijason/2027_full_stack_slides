<script setup>
import { computed, ref } from 'vue'

const length = ref(8)
const sets = ref([
  { label: '數字 0-9', size: 10, on: true },
  { label: '小寫 a-z', size: 26, on: true },
  { label: '大寫 A-Z', size: 26, on: false },
  { label: '符號 !@#…', size: 33, on: false },
])
const SPEED = 1e10 // 假設每秒猜 100 億次

const pool = computed(() => sets.value.reduce((n, s) => n + (s.on ? s.size : 0), 0))
const combos = computed(() => Math.pow(pool.value, length.value))
const seconds = computed(() => combos.value / SPEED)

function sci(n) {
  if (n < 1e6) return Math.round(n).toLocaleString()
  const e = Math.floor(Math.log10(n))
  return `${(n / Math.pow(10, e)).toFixed(1)} × 10^${e}`
}
const human = computed(() => {
  const s = seconds.value
  if (!pool.value) return '請至少選一種字元'
  if (s < 1) return '不到 1 秒'
  if (s < 60) return `${s.toFixed(0)} 秒`
  if (s < 3600) return `${(s / 60).toFixed(0)} 分鐘`
  if (s < 86400) return `${(s / 3600).toFixed(1)} 小時`
  if (s < 86400 * 365) return `${(s / 86400).toFixed(0)} 天`
  const y = s / 86400 / 365
  if (y < 1e4) return `${Math.round(y).toLocaleString()} 年`
  if (y < 1e8) return `${(y / 1e4).toFixed(0)} 萬年`
  return `${sci(y)} 年`
})
const level = computed(() => {
  const s = seconds.value
  if (s < 86400) return { c: '#e11d48', t: '危險' }
  if (s < 86400 * 365 * 100) return { c: '#f59e0b', t: '普通' }
  return { c: '#059669', t: '很強' }
})
</script>

<template>
  <div class="pw-demo">
    <div class="pw-panel">
      <label class="pw-row">
        <span>長度</span>
        <input v-model.number="length" type="range" min="4" max="20">
        <code>{{ length }} 字</code>
      </label>
      <div class="pw-sets">
        <label v-for="s in sets" :key="s.label" class="pw-chip" :class="{ on: s.on }">
          <input v-model="s.on" type="checkbox">{{ s.label }}<small>{{ s.size }}</small>
        </label>
      </div>
      <div class="pw-note">可用字元 {{ pool }} 種，組合數 = {{ pool }}<sup>{{ length }}</sup></div>
    </div>
    <div class="pw-result" :style="{ borderColor: level.c }">
      <div class="pw-cap">全部試完需要</div>
      <div class="pw-time" :style="{ color: level.c }">{{ human }}</div>
      <div class="pw-badge" :style="{ background: level.c }">{{ level.t }}</div>
      <div class="pw-combo">共 {{ sci(combos) }} 種組合</div>
    </div>
  </div>
</template>

<style scoped>
.pw-demo { display: grid; grid-template-columns: 1.25fr 1fr; gap: 22px; align-items: stretch; margin-top: 6px; }
.pw-panel { display: flex; flex-direction: column; gap: 14px; background: var(--c-bg2); border-radius: 14px; padding: 16px 18px; }
.pw-row { display: grid; grid-template-columns: 50px 1fr 64px; align-items: center; gap: 10px; font-size: 17px; color: var(--c-text1); font-weight: 700; }
.pw-row input { width: 100%; accent-color: var(--c-primary); }
.pw-sets { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.pw-chip { display: flex; align-items: center; gap: 8px; font-size: 15px; color: var(--c-text2); background: #fff; border: 1px solid #e2e8f0; border-radius: 10px; padding: 6px 10px; cursor: pointer; }
.pw-chip.on { border-color: var(--c-primary); color: var(--c-text1); font-weight: 700; }
.pw-chip input { accent-color: var(--c-primary); }
.pw-chip small { margin-left: auto; color: var(--c-text2); font-weight: 400; }
.pw-note { font-size: 14px; color: var(--c-text2); }
.pw-result { border: 3px solid; border-radius: 14px; padding: 16px; text-align: center; display: flex; flex-direction: column; justify-content: center; gap: 6px; background: #fff; }
.pw-cap { font-size: 15px; color: var(--c-text2); }
.pw-time { font-size: 34px; font-weight: 800; line-height: 1.2; }
.pw-badge { align-self: center; color: #fff; font-size: 14px; font-weight: 700; border-radius: 999px; padding: 2px 14px; }
.pw-combo { font-size: 13px; color: var(--c-text2); font-family: 'JetBrains Mono', monospace; }
</style>
