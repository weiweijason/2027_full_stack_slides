<script setup>
defineProps({
  name: { type: String, required: true },
  likes: { type: Number, default: 0 },
})
const emit = defineEmits(['like'])
</script>

<template>
  <div class="dc">
    <b>{{ name }}</b>
    <span>❤️ {{ likes }}</span>
    <button @click="emit('like')">讚</button>
  </div>
</template>

<style scoped>
.dc { display: flex; align-items: center; gap: 12px; background: #fff; border: 1px solid #e2e8f0; border-radius: 10px; padding: 6px 12px; font-size: 16px; color: var(--c-text1); }
.dc b { flex: 1; }
.dc button { background: #f43f5e; color: #fff; border: 0; border-radius: 8px; padding: 3px 12px; cursor: pointer; font-size: 14px; }
</style>
