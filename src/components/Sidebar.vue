<template>
  <div class="sidebar">
    <div class="logo-area">
      <div class="logo-icon"><el-icon :size="28"><Monitor /></el-icon></div>
      <span class="logo-text">智慧园区管理</span>
    </div>
    <el-menu
      :default-active="activeMenu"
      background-color="#1d1e2c"
      text-color="#a0a4b4"
      active-text-color="#fff"
      router
    >
      <el-menu-item index="/dashboard">
        <el-icon><DataBoard /></el-icon>
        <span>数据驾驶舱</span>
      </el-menu-item>
      <el-menu-item index="/security">
        <el-icon><VideoCamera /></el-icon>
        <span>安防管理</span>
      </el-menu-item>
      <el-menu-item index="/parking">
        <el-icon><Van /></el-icon>
        <span>停车管理</span>
      </el-menu-item>
      <el-menu-item index="/property">
        <el-icon><Service /></el-icon>
        <span>物业服务</span>
      </el-menu-item>
    </el-menu>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const activeMenu = computed(() => route.path)
</script>

<style scoped>
.sidebar {
  width: var(--sidebar-width);
  min-width: var(--sidebar-width);
  background: var(--bg-sidebar);
  display: flex;
  flex-direction: column;
}
.logo-area {
  height: var(--header-height);
  display: flex;
  align-items: center;
  padding: 0 20px;
  gap: 10px;
  border-bottom: 1px solid rgba(255,255,255,0.08);
}
.logo-icon { color: var(--color-primary); }
.logo-text { color: #fff; font-size: 16px; font-weight: 600; white-space: nowrap; }
.el-menu { border-right: none !important; flex: 1; }
</style>
