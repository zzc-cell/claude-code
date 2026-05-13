<template>
  <div class="slot" :class="slot.status" :title="tooltip">
    <el-icon v-if="slot.status === 'free'" :size="18"><CircleCheck /></el-icon>
    <el-icon v-else-if="slot.status === 'occupied'" :size="18"><CircleClose /></el-icon>
    <span v-else class="disabled-icon">-</span>
    <span class="slot-name">{{ slot.name }}</span>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({ slot: Object })

const tooltip = computed(() => {
  const s = props.slot
  if (s.status === 'free') return '空闲'
  if (s.status === 'disabled') return '禁用'
  return `${s.plate}\n${s.time}`
})
</script>

<style scoped>
.slot {
  width: 100%; aspect-ratio: 1;
  border-radius: 4px;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  font-size: 11px; cursor: pointer; transition: transform 0.15s;
}
.slot:hover { transform: scale(1.1); z-index: 2; }
.slot.free { background: #e8f8e8; color: #67c23a; border: 1px solid #c6e9c6; }
.slot.occupied { background: #ffeaea; color: #f56c6c; border: 1px solid #f5c2c2; }
.slot.disabled { background: #f5f5f5; color: #c0c4cc; border: 1px solid #e4e7ed; }
.slot-name { font-size: 10px; margin-top: 2px; }
.disabled-icon { font-size: 18px; font-weight: 700; }
</style>
