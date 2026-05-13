<template>
  <div class="floor-plan">
    <svg viewBox="0 0 600 400" class="plan-svg">
      <!-- Roads -->
      <rect x="100" y="190" width="400" height="30" rx="2" fill="#d9dde0" />
      <rect x="290" y="60" width="30" height="280" rx="2" fill="#d9dde0" />
      <!-- Buildings -->
      <g v-for="b in buildings" :key="b.id" class="building-group">
        <rect
          :x="b.x" :y="b.y" :width="b.w" :height="b.h" rx="6"
          :fill="b.color" opacity="0.15" stroke-width="2"
          :stroke="b.color"
        />
        <text :x="b.x + b.w/2" :y="b.y + b.h/2" text-anchor="middle" dominant-baseline="middle"
              font-size="13" :fill="b.color" font-weight="600">{{ b.name }}</text>
      </g>
      <!-- Devices -->
      <g v-for="d in devices" :key="d.id" class="device-dot"
         :transform="`translate(${d.x}, ${d.y})`"
         @mouseenter="hovered = d" @mouseleave="hovered = null">
        <circle r="6" :fill="statusColor(d.status)" stroke="#fff" stroke-width="2" />
        <text :y="16" text-anchor="middle" font-size="10" fill="#606266">{{ d.name }}</text>
      </g>
      <!-- Tooltip -->
      <g v-if="hovered" :transform="`translate(${hovered.x + 12}, ${hovered.y - 30})`">
        <rect x="0" y="0" width="140" height="44" rx="4" fill="rgba(0,0,0,0.8)" />
        <text x="8" y="18" fill="#fff" font-size="12">{{ hovered.name }}</text>
        <text x="8" y="34" fill="#ccc" font-size="11">
          {{ typeLabel(hovered.type) }} · {{ hovered.status === 'online' ? '在线' : hovered.status === 'offline' ? '离线' : '故障' }}
        </text>
      </g>
    </svg>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useDashboardStore } from '../stores/dashboard'

const store = useDashboardStore()
const { buildings, devices } = store
const hovered = ref(null)

function statusColor(s) {
  return s === 'online' ? '#67c23a' : s === 'offline' ? '#f56c6c' : '#e6a23c'
}

function typeLabel(t) {
  const map = { camera: '摄像头', access: '门禁', barrier: '道闸', smoke: '烟感' }
  return map[t] || t
}
</script>

<style scoped>
.floor-plan {
  background: #fff;
  border-radius: 8px;
  padding: 16px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.06);
}
.plan-svg { width: 100%; height: auto; }
.building-group { cursor: default; }
.device-dot { cursor: pointer; }
</style>
