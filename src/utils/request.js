import axios from 'axios'
import { ElMessage } from 'element-plus'
import router from '@/router'
import { useAdminStore } from '@/stores/admin'
const adminStore = useAdminStore()
const instance = axios.create({
  baseURL: '/api',
  timeout: 10000
})

instance.interceptors.request.use(
  (config) => {
    // const token = localStorage.getItem('token')
    const token = adminStore.token
    if (token) {
      config.headers.token = token
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

instance.interceptors.response.use(
  (response) => {
    const { data, config } = response
    if (data.code === '200') {
      return data.data
    } else {
      if (data.code === '-1') {
        if (!config.url.includes('/login')) {
          ElMessage.error(data.msg || '登录过期，需重新登录')
          /* localStorage.removeItem('token')
          localStorage.removeItem('userInfo') */
          adminStore.removeAll()
          router.push('/auth/login')
        } else {
          ElMessage.error(data.msg || '登录过期，需重新登录')
          return Promise.reject('网络请求失败')
        }
      }
    }
    return response
  },
  (error) => {
    return Promise.reject(error)
  }
)
export default instance
