<template>
  <div class="stat-card">
    <div class="stat-icon" :style="{ background: bgColor }">
      <el-icon :size="28"><component :is="icon" /></el-icon>
    </div>
    <div class="stat-info">
      <div class="stat-label">{{ label }}</div>
      <div class="stat-value">
        <span class="num">{{ value }}</span>
        <span class="unit">{{ unit }}</span>
      </div>
      <div class="stat-trend" :class="trend >= 0 ? 'up' : 'down'">
        <el-icon><component :is="trend >= 0 ? 'CaretTop' : 'CaretBottom'" /></el-icon>
        {{ Math.abs(trend) }}% 较上月
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  label: String,
  value: [Number, String],
  unit: String,
  trend: Number,
  icon: String,
})

const icons = ['OfficeBuilding','User','Monitor','Warning','CaretTop','CaretBottom']
const bgColor = computed(() => {
  const map = { OfficeBuilding: '#e1f0ff', User: '#e8f8f0', Monitor: '#fef0e6', Warning: '#ffeaea' }
  return map[props.icon] || '#f5f5f5'
})
</script>

<style scoped>
.stat-card {
  background: #fff;
  border-radius: 8px;
  padding: 20px 24px;
  display: flex;
  align-items: center;
  gap: 18px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.06);
  transition: box-shadow 0.3s;
}
.stat-card:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
.stat-icon {
  width: 60px; height: 60px; border-radius: 12px;
  display: flex; align-items: center; justify-content: center;
  color: #333;
}
.stat-label { color: #909399; font-size: 14px; margin-bottom: 6px; }
.stat-value { margin-bottom: 4px; }
.stat-value .num { font-size: 28px; font-weight: 700; color: #303133; }
.stat-value .unit { font-size: 14px; color: #909399; margin-left: 4px; }
.stat-trend { font-size: 12px; display: flex; align-items: center; gap: 2px; }
.stat-trend.up { color: #f56c6c; }
.stat-trend.down { color: #67c23a; }
</style>
