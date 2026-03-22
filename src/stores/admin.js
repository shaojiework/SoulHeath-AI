import { defineStore } from 'pinia'
import { ref } from 'vue'
export const useAdminStore = defineStore(
  'admin',
  () => {
    const isCollapse = ref(false)
    const toggleCollapse = () => {
      isCollapse.value = !isCollapse.value
    }

    //token和userInfo
    const token = ref('')
    const userInfo = ref({})
    const setToken = (newToken) => {
      token.value = newToken
    }
    const setUserInfo = (newUserInfo) => {
      userInfo.value = newUserInfo
    }

    //移除所有数据
    const removeAll = () => {
      token.value = ''
      userInfo.value = {}
    }
    return {
      isCollapse,
      toggleCollapse,
      token,
      userInfo,
      setToken,
      setUserInfo,
      removeAll
    }
  },
  {
    persist: true
  }
)
