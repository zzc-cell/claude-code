import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useDashboardStore = defineStore('dashboard', () => {
  const stats = ref([
    { label: '入驻企业', value: 48, unit: '家', trend: 12.5, icon: 'OfficeBuilding' },
    { label: '园区人数', value: 3120, unit: '人', trend: 5.8, icon: 'User' },
    { label: '设备在线率', value: 98.2, unit: '%', trend: -0.3, icon: 'Monitor' },
    { label: '本月告警', value: 156, unit: '条', trend: -18.2, icon: 'Warning' },
  ])

  const alertTrend = ref([
    { date: '05/07', invade: 5, fire: 1, parking: 8 },
    { date: '05/08', invade: 7, fire: 2, parking: 12 },
    { date: '05/09', invade: 4, fire: 0, parking: 6 },
    { date: '05/10', invade: 9, fire: 3, parking: 15 },
    { date: '05/11', invade: 6, fire: 1, parking: 10 },
    { date: '05/12', invade: 8, fire: 2, parking: 11 },
    { date: '05/13', invade: 11, fire: 1, parking: 14 },
  ])

  const deviceStatus = ref([
    { name: '在线', value: 486, color: '#67c23a' },
    { name: '离线', value: 23, color: '#f56c6c' },
    { name: '故障', value: 8, color: '#e6a23c' },
  ])

  const recentAlerts = ref([
    { id: 1, time: '14:32:15', location: 'A栋-东入口', type: '区域入侵', level: 'high' },
    { id: 2, time: '14:28:03', location: 'B栋-停车场', type: '车辆违停', level: 'mid' },
    { id: 3, time: '14:15:47', location: 'C栋-后门', type: '门禁异常', level: 'mid' },
    { id: 4, time: '13:58:22', location: 'A栋-仓库', type: '烟火检测', level: 'high' },
    { id: 5, time: '13:42:10', location: 'D栋-围墙', type: '区域入侵', level: 'low' },
    { id: 6, time: '13:30:05', location: 'B栋-大厅', type: '人员聚集', level: 'low' },
    { id: 7, time: '12:55:31', location: 'C栋-机房', type: '温度过高', level: 'mid' },
    { id: 8, time: '12:20:18', location: 'A栋-南门', type: '尾随通行', level: 'high' },
    { id: 9, time: '11:45:00', location: 'D栋-停车场', type: '车辆违停', level: 'low' },
    { id: 10, time: '11:10:33', location: 'B栋-配电房', type: '设备故障', level: 'mid' },
  ])

  const buildings = [
    { id: 'A', name: 'A栋 · 研发中心', x: 120, y: 80, w: 180, h: 100, color: '#5470c6' },
    { id: 'B', name: 'B栋 · 企业总部', x: 360, y: 60, w: 200, h: 120, color: '#3ba272' },
    { id: 'C', name: 'C栋 · 创新中心', x: 120, y: 230, w: 160, h: 110, color: '#ee6666' },
    { id: 'D', name: 'D栋 · 服务中心', x: 360, y: 230, w: 180, h: 90, color: '#fac858' },
  ]

  const devices = [
    { id: 1, building: 'A', name: '摄像头-A01', type: 'camera', x: 150, y: 120, status: 'online' },
    { id: 2, building: 'A', name: '门禁-A01', type: 'access', x: 200, y: 170, status: 'online' },
    { id: 3, building: 'B', name: '摄像头-B01', type: 'camera', x: 400, y: 90, status: 'online' },
    { id: 4, building: 'B', name: '道闸-B01', type: 'barrier', x: 500, y: 130, status: 'offline' },
    { id: 5, building: 'C', name: '摄像头-C01', type: 'camera', x: 180, y: 260, status: 'online' },
    { id: 6, building: 'C', name: '烟感-C01', type: 'smoke', x: 230, y: 300, status: 'fault' },
    { id: 7, building: 'D', name: '摄像头-D01', type: 'camera', x: 400, y: 260, status: 'online' },
    { id: 8, building: 'D', name: '门禁-D01', type: 'access', x: 480, y: 300, status: 'online' },
  ]

  return { stats, alertTrend, deviceStatus, recentAlerts, buildings, devices }
})
