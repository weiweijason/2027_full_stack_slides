<script setup>
import { computed, ref } from 'vue'

const width = 120
const padding = ref(20)
const border = ref(6)
const margin = ref(24)

const sliders = [
  { label: 'margin 外距', model: margin, max: 40, color: '#f59e0b' },
  { label: 'border 邊框', model: border, max: 16, color: '#334155' },
  { label: 'padding 內距', model: padding, max: 40, color: '#10b981' },
]

const total = computed(() => width + 2 * padding.value + 2 * border.value)
</script>

<template>
  <div class="box-demo">
    <div class="bd-stage">
      <div class="bd-margin" :style="{ padding: `${margin}px` }">
        <span class="bd-tag" style="color:#b45309;">margin</span>
        <div class="bd-border" :style="{ borderWidth: `${border}px` }">
          <div class="bd-padding" :style="{ padding: `${padding}px` }">
            <span class="bd-tag" style="color:#047857;">padding</span>
            <div class="bd-content" :style="{ width: `${width}px` }">內容<br>content</div>
          </div>
        </div>
      </div>
    </div>
    <div class="bd-panel">
      <label v-for="s in sliders" :key="s.label" class="bd-row">
        <span><i :style="{ background: s.color }" />{{ s.label }}</span>
        <input v-model.number="s.model.value" type="range" min="0" :max="s.max">
        <code>{{ s.model.value }}px</code>
      </label>
      <div class="bd-sum">
        <div><b>看到的總寬度</b></div>
        <code>{{ width }} + {{ padding }}×2 + {{ border }}×2 = {{ total }}px</code>
        <div class="bd-note">內容寬度 + 兩側內距 + 兩側邊框，外距不算在內</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.box-demo { display: grid; grid-template-columns: 1.15fr 1fr; gap: 24px; margin-top: 8px; align-items: center; }
.bd-stage { display: flex; justify-content: center; align-items: center; height: 330px; background: #f8fafc; border: 1px dashed #cbd5e1; border-radius: 12px; }
.bd-margin { position: relative; background: repeating-linear-gradient(45deg, #fef3c7, #fef3c7 6px, #fde68a 6px, #fde68a 12px); }
.bd-border { border-style: solid; border-color: #334155; background: #d1fae5; }
.bd-padding { position: relative; }
.bd-content { background: #bfdbfe; color: #1e3a8a; text-align: center; padding: 14px 0; font-size: 15px; font-weight: 700; line-height: 1.3; }
.bd-tag { position: absolute; top: 2px; left: 4px; font-size: 12px; font-weight: 700; }
.bd-panel { display: flex; flex-direction: column; gap: 14px; }
.bd-row { display: grid; grid-template-columns: 130px 1fr 52px; align-items: center; gap: 10px; font-size: 16px; color: var(--c-text1); }
.bd-row i { display: inline-block; width: 12px; height: 12px; border-radius: 3px; margin-right: 6px; }
.bd-row input { width: 100%; accent-color: var(--c-primary); }
.bd-sum { background: var(--c-bg2); border-radius: 12px; padding: 12px 16px; font-size: 16px; color: var(--c-text1); line-height: 1.6; }
.bd-note { font-size: 14px; color: var(--c-text2); }
</style>
