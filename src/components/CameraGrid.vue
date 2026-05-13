<template>
  <div class="camera-grid">
    <div v-for="cam in cameras" :key="cam.id" class="camera-cell" :class="{ offline: cam.status === 'offline' }">
      <div class="cam-preview">
        <div class="cam-placeholder" :style="{ background: bgColor(cam.id) }">
          <el-icon :size="32"><VideoCamera /></el-icon>
          <span class="cam-label">{{ cam.name }}</span>
        </div>
        <div class="cam-overlay">
          <span class="cam-location">{{ cam.location }}</span>
          <el-tag :type="cam.status === 'online' ? 'success' : 'danger'" size="small">
            {{ cam.status === 'online' ? '在线' : '离线' }}
          </el-tag>
          <span class="cam-time">{{ randomTime() }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useSecurityStore } from '../stores/security'

const store = useSecurityStore()
const { cameras } = store

function bgColor(id) {
  const colors = ['#e1e8f0', '#e8f0e8', '#f0e8e8', '#e8e8f0',
                  '#f0f0e8', '#e8f0f0', '#f0e8f0', '#e0f0e0',
                  '#f0e0e0', '#e0e0f0', '#f0f0e0', '#e0f0f0',
                  '#f0e0f0', '#e8e0f0', '#f0e8e0', '#e0f0e8']
  return colors[id % colors.length]
}

function randomTime() {
  const h = String(Math.floor(Math.random() * 24)).padStart(2, '0')
  const m = String(Math.floor(Math.random() * 60)).padStart(2, '0')
  const s = String(Math.floor(Math.random() * 60)).padStart(2, '0')
  return `${h}:${m}:${s}`
}
</script>

<style scoped>
.camera-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
.camera-cell { border-radius: 6px; overflow: hidden; border: 2px solid #e4e7ed; }
.camera-cell.offline { border-color: #f56c6c; opacity: 0.7; }
.cam-preview { position: relative; aspect-ratio: 16/10; }
.cam-placeholder {
  width: 100%; height: 100%;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  color: #8994a6; gap: 6px;
}
.cam-label { font-size: 13px; font-weight: 500; }
.cam-overlay {
  position: absolute; bottom: 0; left: 0; right: 0;
  background: linear-gradient(transparent, rgba(0,0,0,0.7));
  padding: 24px 8px 6px; display: flex; align-items: center; gap: 8px;
}
.cam-location { color: #fff; font-size: 12px; }
.cam-time { color: #ccc; font-size: 11px; margin-left: auto; font-variant-numeric: tabular-nums; }
</style>
