<template>
  <div class="ticker-wrap">
    <div class="ticker-title">
      <el-icon><Warning /></el-icon>
      <span>实时告警</span>
    </div>
    <div class="ticker-track">
      <div class="ticker-list" :style="{ transform: `translateX(-${offset}px)` }">
        <span v-for="a in doubled" :key="a.uid" class="ticker-item">
          <span class="ticker-time">{{ a.time }}</span>
          <span class="ticker-loc">{{ a.location }}</span>
          <el-tag :type="levelTag(a.level)" size="small">{{ a.type }}</el-tag>
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useDashboardStore } from '../stores/dashboard'

const store = useDashboardStore()
const offset = ref(0)
let timer = null

const doubled = computed(() => {
  const list = store.recentAlerts
  return [...list, ...list].map((a, i) => ({ ...a, uid: `${a.id}-${i}` }))
})

function levelTag(level) {
  return level === 'high' ? 'danger' : level === 'mid' ? 'warning' : 'info'
}

onMounted(() => {
  timer = setInterval(() => {
    offset.value += 1
    if (offset.value >= 2400) offset.value = 0
  }, 30)
})
onUnmounted(() => clearInterval(timer))
</script>

<style scoped>
.ticker-wrap {
  background: #fff;
  border-radius: 8px;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.06);
  overflow: hidden;
}
.ticker-title {
  display: flex; align-items: center; gap: 6px;
  color: #e6a23c; font-weight: 600; white-space: nowrap; min-width: 90px;
}
.ticker-track { flex: 1; overflow: hidden; }
.ticker-list { display: flex; gap: 32px; white-space: nowrap; }
.ticker-item { display: flex; align-items: center; gap: 10px; font-size: 13px; }
.ticker-time { color: #909399; font-variant-numeric: tabular-nums; }
.ticker-loc { color: #606266; }
</style>
