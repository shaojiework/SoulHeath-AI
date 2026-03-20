<script setup>
import { useRouter } from 'vue-router'
import { useAdminStore } from '@/stores/admin'
import { computed } from 'vue'
const adminStore = useAdminStore()
const router = useRouter()

const isCollapse = computed(() => adminStore.isCollapse)

const iconUrl = new URL('@/assets/images/机器人.png', import.meta.url).href

const selectMenu = (key) => {
  router.push(`/back/${key.index}`)
}
const handleOpen = (key) => {
  console.log(key)
}
const handleClose = (key) => {
  console.log(key)
}
</script>
<template>
  <el-aside :width="isCollapse ? '64px' : '264px'">
    <el-menu
      class="menu-style"
      :collapse="isCollapse"
      :collapse-transition="false"
      @open="handleOpen"
      @close="handleClose"
    >
      <div class="brand">
        <el-image :src="iconUrl" style="width: 50px; height: 50px" alt="logo" />
        <div class="info-card" v-show="!isCollapse">
          <h1 class="brand-title">SoulHealth AI</h1>
          <p class="brand-subtitle">基于大模型的智能咨询系统</p>
        </div>
      </div>
      <el-menu-item
        v-for="item in router.options.routes[0].children"
        :key="item.path"
        :index="item.path"
        @click="selectMenu"
      >
        <el-icon><component :is="item.meta.icon" /></el-icon>
        <span>{{ item.meta.title }}</span>
      </el-menu-item>
    </el-menu>
  </el-aside>
</template>
<style lang="scss" scoped>
.menu-style {
  height: 100%;
  background: #fff;
  border-right: 1px solid #e4e7ed;
  .brand {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 10px;
    background: #fff;
    border-bottom: 1px solid #e4e7ed;
    .info-card {
      margin-left: 10px;
      .brand-title {
        font-size: 20px;
        font-weight: bold;
        margin-bottom: 5px;
        color: #303133;
        text-align: center;
      }
      .brand-subtitle {
        font-size: 14px;
        color: #606266;
        text-align: center;
      }
    }
  }
}
</style>
