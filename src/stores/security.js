import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useSecurityStore = defineStore('security', () => {
  const cameras = ref([
    { id: 1, name: 'A栋-东入口', location: '出入口', status: 'online' },
    { id: 2, name: 'A栋-大堂', location: '大厅', status: 'online' },
    { id: 3, name: 'A栋-电梯厅', location: '电梯区', status: 'online' },
    { id: 4, name: 'A栋-停车场入口', location: '地下车库', status: 'offline' },
    { id: 5, name: 'B栋-南门', location: '出入口', status: 'online' },
    { id: 6, name: 'B栋-走廊', location: '公共区域', status: 'online' },
    { id: 7, name: 'B栋-机房', location: '设备间', status: 'online' },
    { id: 8, name: 'B栋-后门', location: '出入口', status: 'offline' },
    { id: 9, name: 'C栋-围墙周界', location: '周界', status: 'online' },
    { id: 10, name: 'C栋-仓库', location: '库房', status: 'online' },
    { id: 11, name: 'C栋-大厅', location: '大厅', status: 'online' },
    { id: 12, name: 'D栋-北门', location: '出入口', status: 'online' },
    { id: 13, name: 'D栋-停车场内部', location: '地下车库', status: 'online' },
    { id: 14, name: 'D栋-配电房', location: '设备间', status: 'online' },
    { id: 15, name: '园区主入口', location: '大门', status: 'online' },
    { id: 16, name: '园区次入口', location: '大门', status: 'offline' },
  ])

  const alarms = ref([
    { id: 1, time: '2026-05-13 14:32:15', location: 'A栋-东入口', type: '区域入侵', level: 'high', status: 'pending', desc: '检测到非授权人员进入警戒区域' },
    { id: 2, time: '2026-05-13 14:28:03', location: 'B栋-停车场', type: '车辆违停', level: 'mid', status: 'processing', desc: '车辆占用消防通道超过10分钟' },
    { id: 3, time: '2026-05-13 13:58:22', location: 'A栋-仓库', type: '烟火检测', level: 'high', status: 'pending', desc: '烟雾传感器触发报警' },
    { id: 4, time: '2026-05-13 12:55:31', location: 'C栋-机房', type: '温度过高', level: 'mid', status: 'processing', desc: '机房温度超过35°C阈值' },
    { id: 5, time: '2026-05-13 12:20:18', location: 'A栋-南门', type: '尾随通行', level: 'high', status: 'pending', desc: '检测到两人同时通过闸机' },
    { id: 6, time: '2026-05-13 10:45:10', location: 'D栋-配电房', type: '设备故障', level: 'mid', status: 'resolved', desc: 'UPS电源异常切换' },
    { id: 7, time: '2026-05-13 09:30:00', location: '园区主入口', type: '黑名单告警', level: 'high', status: 'resolved', desc: '识别到黑名单车辆进入' },
    { id: 8, time: '2026-05-12 18:22:33', location: 'C栋-围墙', type: '区域入侵', level: 'low', status: 'resolved', desc: '围墙周界传感器触发' },
  ])

  return { cameras, alarms }
})
