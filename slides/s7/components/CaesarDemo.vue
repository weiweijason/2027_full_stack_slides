<script setup>
import { computed, ref } from 'vue'

const text = ref('HELLO CAMP')
const shift = ref(3)
const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

function enc(s, k) {
  return s.toUpperCase().split('').map((ch) => {
    const i = A.indexOf(ch)
    return i < 0 ? ch : A[(i + k + 26) % 26]
  }).join('')
}
const cipher = computed(() => enc(text.value, shift.value))
const back = computed(() => enc(cipher.value, -shift.value))
</script>

<template>
  <div class="cz">
    <label class="cz-row"><span>明文</span><input v-model="text" class="cz-in" maxlength="24"></label>
    <label class="cz-row"><span>金鑰：往後移</span><input v-model.number="shift" type="range" min="0" max="25"><code>{{ shift }} 格</code></label>
    <div class="cz-alpha">
      <div><span v-for="c in A" :key="c">{{ c }}</span></div>
      <div class="shifted"><span v-for="c in A" :key="c">{{ enc(c, shift) }}</span></div>
    </div>
    <div class="cz-out">
      <div><small>密文</small><b>{{ cipher }}</b></div>
      <div><small>用同一把金鑰解回來</small><b class="ok">{{ back }}</b></div>
    </div>
  </div>
</template>

<style scoped>
.cz { display: flex; flex-direction: column; gap: 10px; background: var(--c-bg2); border-radius: 14px; padding: 14px 18px; }
.cz-row { display: grid; grid-template-columns: 120px 1fr 64px; align-items: center; gap: 10px; font-size: 16px; font-weight: 700; color: var(--c-text1); }
.cz-row input[type=range] { width: 100%; accent-color: var(--c-primary); }
.cz-in { grid-column: span 2; font-family: 'JetBrains Mono', monospace; font-size: 18px; padding: 4px 10px; border: 1px solid #cbd5e1; border-radius: 8px; background: #fff; }
.cz-alpha { font-family: 'JetBrains Mono', monospace; font-size: 13px; color: var(--c-text2); }
.cz-alpha div { display: grid; grid-template-columns: repeat(26, 1fr); text-align: center; }
.cz-alpha .shifted { color: var(--c-primary); font-weight: 700; }
.cz-out { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.cz-out div { background: #fff; border-radius: 10px; padding: 8px 12px; }
.cz-out small { display: block; font-size: 13px; color: var(--c-text2); }
.cz-out b { font-family: 'JetBrains Mono', monospace; font-size: 22px; color: #e11d48; letter-spacing: 1px; }
.cz-out b.ok { color: #059669; }
</style>
