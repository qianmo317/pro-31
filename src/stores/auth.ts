import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { UserInfo } from '@/types'

const STORAGE_KEY = 'pm_user_info'

export const useAuthStore = defineStore('auth', () => {
  const storedUser = localStorage.getItem(STORAGE_KEY)
  const userInfo = ref<UserInfo | null>(storedUser ? JSON.parse(storedUser) : null)

  const isLoggedIn = computed(() => !!userInfo.value)
  const userName = computed(() => userInfo.value?.name || '')
  const userAvatar = computed(() => userInfo.value?.avatar || '')

  function login(username: string, password: string): Promise<{ success: boolean; message: string }> {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (!username || !password) {
          resolve({ success: false, message: '请输入用户名和密码' })
          return
        }

        const defaultUsers: { username: string; password: string; name: string; role: UserInfo['role']; avatar: string }[] = [
          { username: 'admin', password: 'admin123', name: '系统管理员', role: 'admin', avatar: '👨‍💼' },
          { username: 'manager', password: '123456', name: '物业经理', role: 'manager', avatar: '👩‍💼' }
        ]

        const foundUser = defaultUsers.find(
          u => u.username === username && u.password === password
        )

        if (foundUser) {
          const user: UserInfo = {
            id: Date.now().toString(),
            username: foundUser.username,
            name: foundUser.name,
            role: foundUser.role,
            avatar: foundUser.avatar,
            loginTime: new Date().toISOString()
          }
          userInfo.value = user
          localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
          resolve({ success: true, message: '登录成功' })
        } else {
          resolve({ success: false, message: '用户名或密码错误' })
        }
      }, 500)
    })
  }

  function logout() {
    userInfo.value = null
    localStorage.removeItem(STORAGE_KEY)
  }

  function updateUserInfo(data: Partial<UserInfo>) {
    if (userInfo.value) {
      userInfo.value = { ...userInfo.value, ...data }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userInfo.value))
    }
  }

  return {
    userInfo,
    isLoggedIn,
    userName,
    userAvatar,
    login,
    logout,
    updateUserInfo
  }
})
