<template>
  <div class="header-bar">
    <div class="header-left">
      <span class="park-name">创智科技园 · Smart Park</span>
    </div>
    <div class="header-right">
      <span class="time-display">{{ currentTime }}</span>
      <el-tag type="success" size="small">系统运行中</el-tag>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const currentTime = ref('')
let timer = null

function updateTime() {
  const now = new Date()
  currentTime.value = now.toLocaleString('zh-CN', {
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit'
  })
}

onMounted(() => { updateTime(); timer = setInterval(updateTime, 1000) })
onUnmounted(() => clearInterval(timer))
</script>

<style scoped>
.header-bar {
  height: var(--header-height);
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.08);
  z-index: 10;
}
.header-left { display: flex; align-items: center; }
.park-name { font-size: 17px; font-weight: 600; color: #303133; }
.header-right { display: flex; align-items: center; gap: 16px; }
.time-display { color: #606266; font-size: 14px; font-variant-numeric: tabular-nums; }
</style>
