import { defineStore } from 'pinia'
import { ref } from 'vue'

export const usePropertyStore = defineStore('property', () => {
  const workOrders = ref([
    { id: 'WO202605001', title: 'A栋3楼走廊灯不亮', type: '照明维修', location: 'A栋-3F走廊', status: 'pending', submitter: '张三', submitTime: '2026-05-13 14:00', assignee: '', timeline: [
      { time: '2026-05-13 14:00', content: '提交报修', operator: '张三' },
    ]},
    { id: 'WO202605002', title: '空调不制冷', type: '暖通维修', location: 'B栋-201会议室', status: 'processing', submitter: '李四', submitTime: '2026-05-13 10:30', assignee: '王师傅', timeline: [
      { time: '2026-05-13 10:30', content: '提交报修', operator: '李四' },
      { time: '2026-05-13 11:00', content: '已派单给王师傅', operator: '物业调度' },
      { time: '2026-05-13 11:30', content: '王师傅到达现场，诊断中', operator: '王师傅' },
    ]},
    { id: 'WO202605003', title: '门禁刷卡无反应', type: '门禁维修', location: 'C栋-后门', status: 'resolved', submitter: '王五', submitTime: '2026-05-12 09:00', assignee: '赵工', timeline: [
      { time: '2026-05-12 09:00', content: '提交报修', operator: '王五' },
      { time: '2026-05-12 09:30', content: '已派单给赵工', operator: '物业调度' },
      { time: '2026-05-12 10:00', content: '更换读卡器模块', operator: '赵工' },
      { time: '2026-05-12 11:00', content: '修复完成，已验收', operator: '王五' },
    ]},
    { id: 'WO202605004', title: '卫生间漏水', type: '管道维修', location: 'D栋-1F卫生间', status: 'processing', submitter: '赵六', submitTime: '2026-05-12 15:00', assignee: '钱师傅', timeline: [
      { time: '2026-05-12 15:00', content: '提交报修', operator: '赵六' },
      { time: '2026-05-12 15:30', content: '已派单给钱师傅', operator: '物业调度' },
    ]},
  ])

  const announcements = ref([
    { id: 1, title: '关于园区消防系统年度检测的通知', content: '兹定于5月20日对园区消防系统进行年度检测，届时各楼层消防警报将短暂响起，请各企业做好员工告知工作。检测时间：9:00-17:00。如有疑问请联系物业服务中心。', author: '物业中心', time: '2026-05-13 08:00', scope: '全园区' },
    { id: 2, title: '园区电力设备维护停电通知', content: '因供电局线路检修，5月15日（周六）8:00-12:00园区将进行电力设备维护，届时A栋、B栋将临时停电。请相关企业提前做好数据备份和用电安排。', author: '工程部', time: '2026-05-12 16:00', scope: 'A栋/B栋' },
    { id: 3, title: '端午节放假及安全注意事项', content: '端午节假期（5月28日-30日）期间，园区将实行封闭式管理。请各企业离开前检查门窗、电源，关闭不必要设备。假期期间如有加班需求，请提前报备至物业服务中心。', author: '物业中心', time: '2026-05-11 10:00', scope: '全园区' },
  ])

  return { workOrders, announcements }
})
