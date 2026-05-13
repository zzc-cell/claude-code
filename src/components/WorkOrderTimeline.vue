<template>
  <div class="timeline">
    <div v-for="(item, idx) in timeline" :key="idx" class="tl-item">
      <div class="tl-dot" :class="{ active: idx === timeline.length - 1 }"></div>
      <div v-if="idx < timeline.length - 1" class="tl-line"></div>
      <div class="tl-content">
        <div class="tl-time">{{ item.time }}</div>
        <div class="tl-text">{{ item.content }}</div>
        <div class="tl-operator">{{ item.operator }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({ timeline: Array })
</script>

<style scoped>
.timeline { position: relative; padding-left: 20px; }
.tl-item { position: relative; padding-bottom: 18px; }
.tl-item:last-child { padding-bottom: 0; }
.tl-dot {
  position: absolute; left: -20px; top: 4px;
  width: 12px; height: 12px; border-radius: 50%;
  background: #dcdfe6; border: 2px solid #fff;
  box-shadow: 0 0 0 2px #dcdfe6;
}
.tl-dot.active { background: var(--color-primary); box-shadow: 0 0 0 2px var(--color-primary); }
.tl-line {
  position: absolute; left: -15px; top: 16px;
  width: 2px; height: calc(100% - 6px); background: #e4e7ed;
}
.tl-content { padding-left: 8px; }
.tl-time { font-size: 12px; color: #909399; }
.tl-text { font-size: 14px; color: #303133; margin: 2px 0; }
.tl-operator { font-size: 12px; color: #c0c4cc; }
</style>
