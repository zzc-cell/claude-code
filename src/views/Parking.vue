<template>
  <div class="parking-page">
    <!-- Overview -->
    <div class="overview-row">
      <div class="overview-card">
        <div class="ov-label">总车位</div>
        <div class="ov-value">{{ store.totalSlots }}</div>
      </div>
      <div class="overview-card occupied">
        <div class="ov-label">已占用</div>
        <div class="ov-value">{{ store.occupiedSlots }}</div>
      </div>
      <div class="overview-card free">
        <div class="ov-label">空闲</div>
        <div class="ov-value">{{ store.totalSlots - store.occupiedSlots }}</div>
      </div>
      <div class="overview-card chart-card">
        <v-chart :option="gaugeOption" style="height:100px" autoresize />
      </div>
    </div>

    <!-- Slot Grid -->
    <div class="section-title">车位状态</div>
    <div class="legend-row">
      <span class="legend"><i class="dot free"></i> 空闲</span>
      <span class="legend"><i class="dot occupied"></i> 已占用</span>
      <span class="legend"><i class="dot disabled"></i> 禁用</span>
    </div>
    <div class="slot-grid">
      <ParkingSlot v-for="s in store.slots" :key="s.id" :slot="s" />
    </div>

    <!-- Records Table -->
    <div class="section-title" style="margin-top:24px">进出记录</div>
    <div class="table-card">
      <el-table :data="paginatedRecords" stripe style="width:100%">
        <el-table-column prop="plate" label="车牌号" width="120" />
        <el-table-column prop="type" label="类型" width="80">
          <template #default="{ row }">
            <el-tag :type="row.type === 'monthly' ? 'primary' : 'info'" size="small">
              {{ row.type === 'monthly' ? '月租' : '临停' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="enterTime" label="入场时间" width="170" />
        <el-table-column prop="exitTime" label="出场时间" width="170" />
        <el-table-column prop="duration" label="停车时长" width="100" />
        <el-table-column prop="fee" label="费用(元)" width="100" />
      </el-table>
      <div style="margin-top:12px; display:flex; justify-content:flex-end;">
        <el-pagination
          v-model:current-page="page" :page-size="pageSize"
          :total="store.records.length" layout="prev, pager, next" small
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useParkingStore } from '../stores/parking'
import ParkingSlot from '../components/ParkingSlot.vue'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { GaugeChart } from 'echarts/charts'
import { CanvasRenderer } from 'echarts/renderers'

use([GaugeChart, CanvasRenderer])

const store = useParkingStore()
const page = ref(1)
const pageSize = 10

const paginatedRecords = computed(() => {
  const start = (page.value - 1) * pageSize
  return store.records.slice(start, start + pageSize)
})

const occupancyRate = computed(() =>
  Math.round((store.occupiedSlots / store.totalSlots) * 100)
)

const gaugeOption = computed(() => ({
  series: [{
    type: 'gauge',
    startAngle: 210, endAngle: -30,
    center: ['50%', '60%'],
    radius: '110%',
    min: 0, max: 100,
    axisLine: { lineStyle: { width: 12, color: [[0.7, '#67c23a'], [0.9, '#e6a23c'], [1, '#f56c6c']] } },
    pointer: { length: '60%', width: 6, itemStyle: { color: 'auto' } },
    axisTick: { show: false },
    splitLine: { show: false },
    axisLabel: { show: false },
    detail: {
      valueAnimation: true, fontSize: 20, fontWeight: 700,
      formatter: '{value}%', offsetCenter: [0, '65%']
    },
    data: [{ value: occupancyRate.value, name: '占用率' }],
  }],
}))
</script>

<style scoped>
.overview-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 20px; }
.overview-card {
  background: #fff; border-radius: 8px; padding: 20px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.06); text-align: center;
}
.ov-label { font-size: 14px; color: #909399; margin-bottom: 4px; }
.ov-value { font-size: 36px; font-weight: 700; color: #303133; }
.overview-card.occupied .ov-value { color: #f56c6c; }
.overview-card.free .ov-value { color: #67c23a; }
.overview-card.chart-card { padding: 0; }
.section-title { font-size: 15px; font-weight: 600; color: #303133; margin-bottom: 12px; }
.legend-row { display: flex; gap: 24px; margin-bottom: 12px; }
.legend { font-size: 13px; color: #606266; display: flex; align-items: center; gap: 6px; }
.legend .dot { width: 12px; height: 12px; border-radius: 3px; }
.legend .dot.free { background: #67c23a; }
.legend .dot.occupied { background: #f56c6c; }
.legend .dot.disabled { background: #c0c4cc; }
.slot-grid { display: grid; grid-template-columns: repeat(20, 1fr); gap: 4px; }
.table-card { background: #fff; border-radius: 8px; padding: 20px; box-shadow: 0 1px 3px rgba(0,0,0,0.06); }
</style>
