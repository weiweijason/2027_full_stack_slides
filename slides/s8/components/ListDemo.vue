<script setup>
import { ref } from 'vue'

const items = ref([{ id: 1, text: '安裝 Node.js' }])
const newText = ref('')
let nextId = 2

function add() {
  if (newText.value.trim() === '') return
  items.value.push({ id: nextId++, text: newText.value })
  newText.value = ''
}
function remove(id) {
  items.value = items.value.filter((i) => i.id !== id)
}
</script>

<template>
  <div class="ld">
    <div class="ld-row">
      <input v-model="newText" class="ld-in" placeholder="輸入待辦事項" @keyup.enter="add">
      <button class="ld-btn" @click="add">新增</button>
    </div>
    <p v-if="items.length === 0" class="ld-empty">目前沒有待辦事項 🎉</p>
    <ul v-else class="ld-list">
      <li v-for="item in items" :key="item.id">
        <span>{{ item.text }}</span>
        <button class="ld-del" @click="remove(item.id)">✕</button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.ld { display: flex; flex-direction: column; gap: 10px; font-size: 17px; color: var(--c-text1); }
.ld-row { display: flex; gap: 10px; }
.ld-in { flex: 1; border: 1px solid #cbd5e1; border-radius: 8px; padding: 6px 10px; font-size: 16px; background: #fff; }
.ld-btn { background: #4f46e5; color: #fff; border: 0; border-radius: 8px; padding: 6px 16px; font-size: 16px; cursor: pointer; }
.ld-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 6px; }
.ld-list li { display: flex; justify-content: space-between; align-items: center; background: #fff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 4px 12px; }
.ld-del { border: 0; background: transparent; color: #e11d48; cursor: pointer; font-size: 16px; }
.ld-empty { color: #059669; margin: 0; }
</style>
