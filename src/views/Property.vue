<template>
  <div class="property-page">
    <!-- Work Orders -->
    <div class="section-title">报事报修</div>
    <div class="table-card">
      <el-table :data="store.workOrders" stripe style="width:100%">
        <el-table-column prop="id" label="工单编号" width="140" />
        <el-table-column prop="title" label="标题" min-width="200" show-overflow-tooltip />
        <el-table-column prop="type" label="类型" width="100" />
        <el-table-column prop="location" label="位置" width="140" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag v-if="row.status === 'pending'" type="danger" size="small">待处理</el-tag>
            <el-tag v-else-if="row.status === 'processing'" type="warning" size="small">处理中</el-tag>
            <el-tag v-else type="success" size="small">已完成</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="submitTime" label="提交时间" width="170" />
        <el-table-column label="详情" width="80" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="showDetail(row)">查看</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- Announcements -->
    <div class="section-title" style="margin-top:24px">通知公告</div>
    <div class="table-card">
      <div class="announce-header">
        <span></span>
        <el-button type="primary" size="small" @click="openAnnounceDialog">发布公告</el-button>
      </div>
      <el-table :data="store.announcements" stripe style="width:100%; margin-top:12px;">
        <el-table-column prop="title" label="标题" min-width="250" show-overflow-tooltip />
        <el-table-column prop="author" label="发布人" width="100" />
        <el-table-column prop="scope" label="范围" width="100">
          <template #default="{ row }">
            <el-tag size="small">{{ row.scope }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="time" label="发布时间" width="170" />
        <el-table-column label="操作" width="80">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="viewAnnounce(row)">查看</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- Work Order Detail Dialog -->
    <el-dialog v-model="woVisible" title="工单详情" width="560px">
      <el-descriptions :column="1" border size="small" v-if="currentWO">
        <el-descriptions-item label="工单编号">{{ currentWO.id }}</el-descriptions-item>
        <el-descriptions-item label="标题">{{ currentWO.title }}</el-descriptions-item>
        <el-descriptions-item label="类型">{{ currentWO.type }}</el-descriptions-item>
        <el-descriptions-item label="位置">{{ currentWO.location }}</el-descriptions-item>
        <el-descriptions-item label="提交人">{{ currentWO.submitter }}</el-descriptions-item>
        <el-descriptions-item label="处理人">{{ currentWO.assignee || '待分配' }}</el-descriptions-item>
      </el-descriptions>
      <div style="margin-top: 16px; font-weight: 600; margin-bottom: 8px;">处理进度</div>
      <WorkOrderTimeline v-if="currentWO" :timeline="currentWO.timeline" />
    </el-dialog>

    <!-- Announcement Detail Dialog -->
    <el-dialog v-model="announceVisible" title="公告详情" width="560px">
      <template v-if="currentAnnounce">
        <div style="margin-bottom: 12px; color: #909399; font-size: 13px;">
          {{ currentAnnounce.author }} · {{ currentAnnounce.time }} · {{ currentAnnounce.scope }}
        </div>
        <div style="line-height: 1.8; white-space: pre-wrap;">{{ currentAnnounce.content }}</div>
      </template>
    </el-dialog>

    <!-- New Announcement Dialog -->
    <el-dialog v-model="newAnnounceVisible" title="发布公告" width="520px">
      <el-form :model="newAnnounce" label-width="80px">
        <el-form-item label="标题">
          <el-input v-model="newAnnounce.title" placeholder="请输入公告标题" />
        </el-form-item>
        <el-form-item label="内容">
          <el-input v-model="newAnnounce.content" type="textarea" :rows="4" placeholder="请输入公告内容" />
        </el-form-item>
        <el-form-item label="发布范围">
          <el-select v-model="newAnnounce.scope" style="width:100%">
            <el-option label="全园区" value="全园区" />
            <el-option label="A栋" value="A栋" />
            <el-option label="B栋" value="B栋" />
            <el-option label="C栋" value="C栋" />
            <el-option label="D栋" value="D栋" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="newAnnounceVisible = false">取消</el-button>
        <el-button type="primary" @click="publishAnnounce">发布</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { usePropertyStore } from '../stores/property'
import { ElMessage } from 'element-plus'
import WorkOrderTimeline from '../components/WorkOrderTimeline.vue'

const store = usePropertyStore()
const woVisible = ref(false)
const currentWO = ref(null)
const announceVisible = ref(false)
const currentAnnounce = ref(null)
const newAnnounceVisible = ref(false)
const newAnnounce = reactive({ title: '', content: '', scope: '全园区' })

function showDetail(row) { currentWO.value = row; woVisible.value = true }
function viewAnnounce(row) { currentAnnounce.value = row; announceVisible.value = true }
function openAnnounceDialog() {
  newAnnounce.title = ''
  newAnnounce.content = ''
  newAnnounce.scope = '全园区'
  newAnnounceVisible.value = true
}

function publishAnnounce() {
  if (!newAnnounce.title) { ElMessage.warning('请输入标题'); return }
  store.announcements.unshift({
    id: Date.now(),
    title: newAnnounce.title,
    content: newAnnounce.content,
    author: '物业中心',
    time: new Date().toLocaleString('zh-CN'),
    scope: newAnnounce.scope,
  })
  newAnnounceVisible.value = false
  ElMessage.success('公告已发布')
}
</script>

<style scoped>
.section-title { font-size: 15px; font-weight: 600; color: #303133; margin-bottom: 12px; }
.table-card { background: #fff; border-radius: 8px; padding: 20px; box-shadow: 0 1px 3px rgba(0,0,0,0.06); }
.announce-header { display: flex; justify-content: space-between; align-items: center; }
</style>
