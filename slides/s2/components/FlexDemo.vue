<script setup>
import { computed, reactive } from 'vue'

const groups = [
  { prop: 'flex-direction', key: 'direction', options: ['row', 'column'] },
  { prop: 'justify-content', key: 'justify', options: ['flex-start', 'center', 'flex-end', 'space-between', 'space-around'] },
  { prop: 'align-items', key: 'align', options: ['stretch', 'flex-start', 'center', 'flex-end'] },
]

const state = reactive({ direction: 'row', justify: 'flex-start', align: 'stretch' })

const style = computed(() => ({
  flexDirection: state.direction,
  justifyContent: state.justify,
  alignItems: state.align,
}))
</script>

<template>
  <div class="flex-demo">
    <div>
      <div v-for="g in groups" :key="g.key" class="fd-group">
        <div class="fd-prop">{{ g.prop }}</div>
        <div class="fd-options">
          <button
            v-for="o in g.options" :key="o"
            :class="{ active: state[g.key] === o }"
            @click="state[g.key] = o"
          >{{ o }}</button>
        </div>
      </div>
      <pre class="fd-code">.container {
  display: flex;
  flex-direction: <b>{{ state.direction }}</b>;
  justify-content: <b>{{ state.justify }}</b>;
  align-items: <b>{{ state.align }}</b>;
  gap: 10px;
}</pre>
    </div>
    <div class="fd-stage" :style="style">
      <div class="fd-item" style="padding: 10px 18px;">1</div>
      <div class="fd-item" style="padding: 22px 18px;">2</div>
      <div class="fd-item" style="padding: 14px 18px;">3</div>
    </div>
  </div>
</template>

<style scoped>
.flex-demo { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; margin-top: 8px; }
.fd-group { margin-bottom: 10px; }
.fd-prop { font-family: 'JetBrains Mono', monospace; font-size: 15px; font-weight: 700; color: var(--c-primary); margin-bottom: 4px; }
.fd-options { display: flex; flex-wrap: wrap; gap: 6px; }
.fd-options button { font-family: 'JetBrains Mono', monospace; font-size: 13px; padding: 3px 9px; border-radius: 6px; border: 1px solid var(--c-border); background: #fff; color: var(--c-text1); cursor: pointer; }
.fd-options button.active { background: var(--c-primary); border-color: var(--c-primary); color: #fff; }
.fd-code { margin: 10px 0 0; padding: 10px 14px; background: #0f172a; color: #e2e8f0; border-radius: 12px; font-size: 14px; line-height: 1.5; }
.fd-code b { color: #fcd34d; font-weight: 500; }
.fd-stage { display: flex; gap: 10px; height: 330px; padding: 10px; border: 3px dashed #a5b4fc; border-radius: 12px; background: #f8fafc; transition: all .2s; }
.fd-item { background: var(--gradient); color: #fff; font-weight: 800; font-size: 20px; border-radius: 10px; display: flex; align-items: center; justify-content: center; }
</style>
