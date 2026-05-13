import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useParkingStore = defineStore('parking', () => {
  const totalSlots = 200
  const occupiedSlots = 152

  const slots = ref(generateSlots())
  const records = ref(generateRecords())

  function generateSlots() {
    const result = []
    for (let i = 1; i <= 200; i++) {
      const r = Math.random()
      result.push({
        id: i,
        name: `A${String(i).padStart(3, '0')}`,
        status: r < 0.7 ? 'occupied' : r < 0.9 ? 'free' : 'disabled',
        plate: r < 0.7 ? randomPlate() : '',
        time: r < 0.7 ? randomTime() : '',
      })
    }
    return result
  }

  function generateRecords() {
    const plates = ['京A88888', '沪B66666', '粤C12345', '苏D99999', '浙E77777',
      '京F11111', '沪G22222', '粤H33333', '苏J44444', '浙K55555',
      '京L66666', '沪M88888', '粤N99999', '苏P11111', '浙Q22222']
    const result = []
    for (let i = 0; i < 30; i++) {
      const enterHour = 6 + Math.floor(Math.random() * 12)
      const enterMin = Math.floor(Math.random() * 60)
      const duration = Math.floor(Math.random() * 480) + 15
      const exitTime = new Date(2026, 4, 13, enterHour, enterMin)
      exitTime.setMinutes(exitTime.getMinutes() + duration)
      result.push({
        id: i + 1,
        plate: plates[Math.floor(Math.random() * plates.length)],
        enterTime: `2026-05-13 ${String(enterHour).padStart(2,'0')}:${String(enterMin).padStart(2,'0')}:00`,
        exitTime: `${String(exitTime.getHours()).padStart(2,'0')}:${String(exitTime.getMinutes()).padStart(2,'0')}:00`,
        duration: Math.floor(duration / 60) + 'h' + (duration % 60) + 'min',
        fee: (Math.ceil(duration / 60) * 5).toFixed(2),
        type: Math.random() < 0.6 ? 'monthly' : 'temporary',
      })
    }
    result.sort((a, b) => b.enterTime.localeCompare(a.enterTime))
    return result
  }

  function randomPlate() {
    const provinces = ['京','沪','粤','苏','浙','鲁','豫','川','鄂','湘']
    const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ'
    return provinces[Math.floor(Math.random()*provinces.length)]
      + letters[Math.floor(Math.random()*letters.length)]
      + String(Math.floor(Math.random()*90000+10000))
  }

  function randomTime() {
    const h = 8 + Math.floor(Math.random() * 10)
    return `${String(h).padStart(2,'0')}:${String(Math.floor(Math.random()*60)).padStart(2,'0')}`
  }

  return { totalSlots, occupiedSlots, slots, records }
})
