<script setup>
import { useAdminStore } from '@/stores/admin'
import { useRouter, useRoute } from 'vue-router'
import { logout } from '@/api/admin'
import { ElMessageBox } from 'element-plus'

const router = useRouter()
const route = useRoute()
console.log(route)
console.log(router)

const adminStore = useAdminStore()
const userName = 'admin'
const handleCommand = (command) => {
  if (command === 'logout') {
    // 处理退出登录逻辑
    ElMessageBox.confirm('确定退出登录吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
      .then(async () => {
        await logout()
        /* localStorage.removeItem('token')
        localStorage.removeItem('userInfo') */
        adminStore.removeAll()
        router.push('/auth/login')
      })
      .catch(() => {})
  }
}
const toggleCollapse = () => {
  adminStore.toggleCollapse()
}
</script>

<template>
  <div class="navbar">
    <div class="flex-box">
      <el-button icon="Expand" @click="toggleCollapse"></el-button>
      <p class="page-title">{{ route.meta.title }}</p>
    </div>
    <div class="flex-box">
      <el-dropdown @command="handleCommand">
        <div class="flex-box">
          <el-avatar
            src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png"
            size="small"
          />
          <p class="user-name" style="margin: 0 5px">{{ userName }}</p>
          <el-icon><ArrowDown /></el-icon>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="logout">退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.navbar {
  height: 100%;
  background: #fff;
  border-bottom: 1px solid #e4e7ed;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 1px 4px rgba(0, 21, 45, 0.08);
  .flex-box {
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .page-title {
    font-size: 20px;
    font-weight: bold;
    margin-left: 20px;
    color: #303133;
    text-align: center;
  }
}
</style>
