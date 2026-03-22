<script setup>
import { ref } from 'vue'
import { login } from '@/api/admin'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useAdminStore } from '@/stores/admin'
const adminStore = useAdminStore()

const router = useRouter()
const formRef = ref()
const formData = ref({
  username: '',
  password: ''
})
const rules = ref({
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
})
const loading = ref(false)
const handleLogin = async () => {
  if (!formRef.value) return
  await formRef.value.validate()
  loading.value = true
  const { token, userInfo } = await login(formData.value)

  if (!token) {
    loading.value = false
    ElMessage.error('登录失败')
    return
  }
  loading.value = false
  ElMessage.success('登录成功')
  /*  localStorage.setItem('token', token)
  localStorage.setItem('userInfo', JSON.stringify(userInfo)) */
  adminStore.setToken(token)
  adminStore.setUserInfo(userInfo)
  if (userInfo.userType === 2) {
    router.push('/back/dashboard')
  } else {
    router.push('/')
  }
}
</script>
<template>
  <div class="container">
    <div class="title">
      <div class="back-home" @click="router.push('/')">
        <el-icon><Back></Back></el-icon>
        <span>返回首页</span>
      </div>
      <div class="title-text">
        <h2>登录</h2>
        <p>请登录您的账号</p>
      </div>
    </div>
    <div class="form-container">
      <el-form
        v-loading="loading"
        ref="formRef"
        :model="formData"
        :rules="rules"
        label-position="top"
      >
        <el-form-item label="用户名或邮箱" prop="username">
          <el-input
            v-model="formData.username"
            placeholder="请输入用户名"
            size="large"
          ></el-input>
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input
            v-model="formData.password"
            placeholder="请输入密码"
            type="password"
            size="large"
          ></el-input>
        </el-form-item>
        <el-button class="btn" size="large" type="primary" @click="handleLogin">
          登录
        </el-button>
      </el-form>
      <div class="footer">
        <p>
          还没有账号？
          <router-link to="/auth/register">去注册</router-link>
        </p>
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.container {
  width: 384px;

  .title {
    .back-home {
      margin-bottom: 60px;
    }
    .title-text {
      text-align: center;
      h2 {
        font-size: 36px;
        font-weight: bold;
        margin-bottom: 10px;
        color: #303133;
      }
      p {
        font-size: 14px;
        color: #606266;
      }
    }
  }
  .form-container {
    margin-top: 30px;
    .btn {
      width: 100%;
      margin-top: 40px;
    }
  }
  .footer {
    margin-top: 40px;
    text-align: center;
    p {
      font-size: 14px;
      color: #606266;
    }
  }
}
</style>
