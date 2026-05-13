<template>
  <div class="dashboard">
    <!-- Stats Row -->
    <div class="stats-row">
      <StatCard v-for="s in store.stats" :key="s.label"
        :label="s.label" :value="s.value" :unit="s.unit"
        :trend="s.trend" :icon="s.icon"
      />
    </div>

    <!-- Charts Row -->
    <div class="charts-row">
      <div class="chart-card">
        <div class="chart-title">近7天告警趋势</div>
        <v-chart :option="alertTrendOption" style="height:280px" autoresize />
      </div>
      <div class="chart-card">
        <div class="chart-title">设备状态分布</div>
        <v-chart :option="deviceStatusOption" style="height:280px" autoresize />
      </div>
    </div>

    <!-- Floor Plan -->
    <div class="section-title">园区平面图</div>
    <FloorPlan />

    <!-- Alert Ticker -->
    <div style="margin-top: 16px;">
      <AlertTicker />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useDashboardStore } from '../stores/dashboard'
import StatCard from '../components/StatCard.vue'
import FloorPlan from '../components/FloorPlan.vue'
import AlertTicker from '../components/AlertTicker.vue'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { LineChart, PieChart } from 'echarts/charts'
import { TitleComponent, TooltipComponent, LegendComponent, GridComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'

use([LineChart, PieChart, TitleComponent, TooltipComponent, LegendComponent, GridComponent, CanvasRenderer])

const store = useDashboardStore()

const alertTrendOption = computed(() => ({
  tooltip: { trigger: 'axis' },
  legend: { data: ['区域入侵', '烟火检测', '车辆违停'], bottom: 0 },
  grid: { left: 40, right: 20, top: 10, bottom: 40 },
  xAxis: { type: 'category', data: store.alertTrend.map(d => d.date) },
  yAxis: { type: 'value', minInterval: 1 },
  series: [
    { name: '区域入侵', type: 'line', data: store.alertTrend.map(d => d.invade), smooth: true, color: '#f56c6c' },
    { name: '烟火检测', type: 'line', data: store.alertTrend.map(d => d.fire), smooth: true, color: '#e6a23c' },
    { name: '车辆违停', type: 'line', data: store.alertTrend.map(d => d.parking), smooth: true, color: '#409eff' },
  ],
}))

const deviceStatusOption = computed(() => ({
  tooltip: { trigger: 'item' },
  legend: { bottom: 0 },
  series: [{
    type: 'pie', radius: ['50%', '75%'], center: ['50%', '45%'],
    label: { show: true, formatter: '{b}\n{d}%' },
    data: store.deviceStatus.map(d => ({ name: d.name, value: d.value, itemStyle: { color: d.color } })),
    emphasis: { scaleSize: 8 },
  }],
}))
</script>

<style scoped>
.stats-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 20px; }
.charts-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 20px; }
.chart-card { background: #fff; border-radius: 8px; padding: 20px; box-shadow: 0 1px 3px rgba(0,0,0,0.06); }
.chart-title { font-size: 15px; font-weight: 600; color: #303133; margin-bottom: 8px; }
.section-title { font-size: 15px; font-weight: 600; color: #303133; margin-bottom: 12px; }
</style>
