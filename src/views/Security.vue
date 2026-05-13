<template>
  <div class="security-page">
    <div class="section-title">视频监控</div>
    <CameraGrid />

    <div class="section-title" style="margin-top:24px">告警记录</div>
    <div class="table-card">
      <el-table :data="paginatedAlarms" stripe style="width:100%">
        <el-table-column prop="time" label="时间" width="180" />
        <el-table-column prop="location" label="位置" width="150" />
        <el-table-column prop="type" label="告警类型" width="120">
          <template #default="{ row }">
            <el-tag :type="row.level === 'high' ? 'danger' : row.level === 'mid' ? 'warning' : 'info'" size="small">
              {{ row.type }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="desc" label="描述" min-width="200" show-overflow-tooltip />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag v-if="row.status === 'pending'" type="danger" size="small">待处理</el-tag>
            <el-tag v-else-if="row.status === 'processing'" type="warning" size="small">处理中</el-tag>
            <el-tag v-else type="success" size="small">已解决</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="100" fixed="right">
          <template #default="{ row }">
            <el-button v-if="row.status !== 'resolved'" type="primary" link size="small" @click="handleAlarm(row)">
              处理
            </el-button>
            <span v-else class="text-muted">-</span>
          </template>
        </el-table-column>
      </el-table>
      <div style="margin-top:12px; display:flex; justify-content:flex-end;">
        <el-pagination
          v-model:current-page="page" :page-size="pageSize"
          :total="store.alarms.length" layout="prev, pager, next" small
        />
      </div>
    </div>

    <!-- Alarm Dialog -->
    <el-dialog v-model="dialogVisible" title="告警处理" width="480px">
      <el-descriptions :column="1" border size="small">
        <el-descriptions-item label="时间">{{ currentAlarm?.time }}</el-descriptions-item>
        <el-descriptions-item label="位置">{{ currentAlarm?.location }}</el-descriptions-item>
        <el-descriptions-item label="类型">{{ currentAlarm?.type }}</el-descriptions-item>
        <el-descriptions-item label="描述">{{ currentAlarm?.desc }}</el-descriptions-item>
      </el-descriptions>
      <div style="margin-top:16px;">
        <div style="margin-bottom:8px;font-weight:600;">处理备注</div>
        <el-input v-model="remark" type="textarea" :rows="3" placeholder="请输入处理备注..." />
      </div>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmHandle">确认处理</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useSecurityStore } from '../stores/security'
import { ElMessage } from 'element-plus'
import CameraGrid from '../components/CameraGrid.vue'

const store = useSecurityStore()
const page = ref(1)
const pageSize = 8
const dialogVisible = ref(false)
const currentAlarm = ref(null)
const remark = ref('')

const paginatedAlarms = computed(() => {
  const start = (page.value - 1) * pageSize
  return store.alarms.slice(start, start + pageSize)
})

function handleAlarm(row) {
  currentAlarm.value = row
  remark.value = ''
  dialogVisible.value = true
}

function confirmHandle() {
  if (currentAlarm.value) {
    currentAlarm.value.status = 'resolved'
  }
  dialogVisible.value = false
  ElMessage.success('告警已处理')
}
</script>

<style scoped>
.section-title { font-size: 15px; font-weight: 600; color: #303133; margin-bottom: 12px; }
.table-card { background: #fff; border-radius: 8px; padding: 20px; box-shadow: 0 1px 3px rgba(0,0,0,0.06); }
</style>
