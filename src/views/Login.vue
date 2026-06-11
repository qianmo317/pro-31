<template>
  <div class="login-page">
    <div class="login-bg">
      <div class="bg-decoration">
        <div class="brick-pattern"></div>
        <div class="warm-glow glow-1"></div>
        <div class="warm-glow glow-2"></div>
        <div class="warm-glow glow-3"></div>
      </div>
    </div>

    <div class="login-container">
      <div class="login-card">
        <div class="login-header">
          <div class="logo-wrapper">
            <span class="logo-icon">🏡</span>
          </div>
          <h1 class="app-title">温馨家园</h1>
          <p class="app-subtitle">物业管理系统</p>
        </div>

        <form @submit.prevent="handleLogin" class="login-form">
          <div class="form-item">
            <label class="form-label">
              <span class="label-icon">👤</span>
              用户名
            </label>
            <div class="input-wrapper">
              <span class="input-prefix">🔑</span>
              <input
                v-model="form.username"
                type="text"
                placeholder="请输入用户名"
                autocomplete="username"
                required
              />
            </div>
          </div>

          <div class="form-item">
            <label class="form-label">
              <span class="label-icon">🔒</span>
              密码
            </label>
            <div class="input-wrapper">
              <span class="input-prefix">🔐</span>
              <input
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="请输入密码"
                autocomplete="current-password"
                required
                @keyup.enter="handleLogin"
              />
              <button
                type="button"
                class="toggle-pwd"
                @click="showPassword = !showPassword"
              >
                {{ showPassword ? '🙈' : '👁️' }}
              </button>
            </div>
          </div>

          <div class="form-options">
            <label class="remember-me">
              <input v-model="form.remember" type="checkbox" />
              <span>记住我</span>
            </label>
            <a href="#" class="forgot-pwd">忘记密码？</a>
          </div>

          <button
            type="submit"
            class="login-btn"
            :disabled="loading"
          >
            <span v-if="loading" class="loading-spinner"></span>
            <span v-else>{{ loading ? '登录中...' : '登 录' }}</span>
          </button>

          <div v-if="errorMsg" class="error-tip">
            <span>⚠️ {{ errorMsg }}</span>
          </div>
        </form>

        <div class="login-footer">
          <p class="tips-title">测试账号：</p>
          <div class="account-tips">
            <span class="tip-item">管理员：admin / admin123</span>
            <span class="tip-item">物业经理：manager / 123456</span>
          </div>
        </div>
      </div>

      <div class="login-welcome">
        <div class="welcome-content">
          <h2>欢迎使用 🏠</h2>
          <p class="welcome-desc">
            温馨家园物业管理系统，<br />
            用心服务每一位业主，<br />
            让社区更美好、更温馨。
          </p>
          <div class="feature-list">
            <div class="feature-item">
              <span class="feature-icon">👥</span>
              <span>高效业主管理</span>
            </div>
            <div class="feature-item">
              <span class="feature-icon">💳</span>
              <span>智能缴费账单</span>
            </div>
            <div class="feature-item">
              <span class="feature-icon">📢</span>
              <span>及时信息公告</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="page-footer">
      <p>© 2024 温馨家园物业管理系统 · 用心服务，温暖每一家</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const showPassword = ref(false)
const loading = ref(false)
const errorMsg = ref('')

const form = reactive({
  username: '',
  password: '',
  remember: false
})

onMounted(() => {
  if (authStore.isLoggedIn) {
    router.replace('/dashboard')
  }
  const savedUser = localStorage.getItem('pm_remember_user')
  if (savedUser) {
    form.username = savedUser
    form.remember = true
  }
})

async function handleLogin() {
  if (!form.username || !form.password) {
    errorMsg.value = '请输入用户名和密码'
    return
  }

  loading.value = true
  errorMsg.value = ''

  try {
    const result = await authStore.login(form.username, form.password)
    if (result.success) {
      if (form.remember) {
        localStorage.setItem('pm_remember_user', form.username)
      } else {
        localStorage.removeItem('pm_remember_user')
      }
      const redirect = (route.query.redirect as string) || '/dashboard'
      router.replace(redirect)
    } else {
      errorMsg.value = result.message
    }
  } catch (e) {
    errorMsg.value = '登录失败，请稍后重试'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.login-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #8B2500 0%, #B22222 30%, #CD5C5C 60%, #E2725B 100%);
}

.bg-decoration {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.brick-pattern {
  position: absolute;
  inset: 0;
  background-image:
    repeating-linear-gradient(
      0deg,
      transparent,
      transparent 28px,
      rgba(0,0,0,0.08) 28px,
      rgba(0,0,0,0.08) 30px
    ),
    repeating-linear-gradient(
      90deg,
      transparent,
      transparent 58px,
      rgba(0,0,0,0.06) 58px,
      rgba(0,0,0,0.06) 60px
    );
  opacity: 0.4;
}

.warm-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.5;
  animation: float 8s ease-in-out infinite;
}

.glow-1 {
  width: 400px;
  height: 400px;
  background: #FFB74D;
  top: -100px;
  right: 10%;
}

.glow-2 {
  width: 300px;
  height: 300px;
  background: #FF8A65;
  bottom: 20%;
  left: 5%;
  animation-delay: -3s;
}

.glow-3 {
  width: 250px;
  height: 250px;
  background: #FFD54F;
  top: 40%;
  right: 20%;
  animation-delay: -5s;
}

@keyframes float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  50% { transform: translate(20px, -30px) scale(1.1); }
}

.login-container {
  flex: 1;
  position: relative;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 60px;
  padding: 40px;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

.login-card {
  width: 100%;
  max-width: 420px;
  background: rgba(255, 250, 240, 0.97);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 40px 36px;
  box-shadow: 0 20px 60px rgba(139, 37, 0, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.5);
}

.login-header {
  text-align: center;
  margin-bottom: 32px;
}

.logo-wrapper {
  width: 80px;
  height: 80px;
  margin: 0 auto 16px;
  background: linear-gradient(135deg, #B22222, #CD5C5C);
  border-radius: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 24px rgba(178, 34, 34, 0.4);
}

.logo-icon {
  font-size: 42px;
}

.app-title {
  font-size: 28px;
  font-weight: 700;
  color: #8B2500;
  margin-bottom: 4px;
  letter-spacing: 2px;
}

.app-subtitle {
  font-size: 15px;
  color: #8D6E63;
  font-weight: 400;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.form-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 500;
  color: #5D4037;
}

.label-icon {
  font-size: 14px;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-prefix {
  position: absolute;
  left: 14px;
  font-size: 16px;
  z-index: 1;
}

.input-wrapper input {
  width: 100%;
  padding: 12px 14px 12px 42px;
  font-size: 15px;
  border: 2px solid #F5DEB3;
  border-radius: 12px;
  background: white;
  color: #3E2723;
  transition: all 0.3s ease;
  outline: none;
}

.input-wrapper input:focus {
  border-color: #CD5C5C;
  box-shadow: 0 0 0 4px rgba(205, 92, 92, 0.15);
}

.toggle-pwd {
  position: absolute;
  right: 12px;
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  padding: 4px;
  opacity: 0.6;
  transition: opacity 0.2s;
}

.toggle-pwd:hover {
  opacity: 1;
}

.form-options {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: -4px 0 4px;
}

.remember-me {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #6D4C41;
  cursor: pointer;
}

.remember-me input {
  accent-color: #B22222;
  cursor: pointer;
}

.forgot-pwd {
  font-size: 13px;
  color: #CD5C5C;
  text-decoration: none;
  transition: color 0.2s;
}

.forgot-pwd:hover {
  color: #8B2500;
}

.login-btn {
  width: 100%;
  padding: 14px;
  font-size: 16px;
  font-weight: 600;
  color: white;
  background: linear-gradient(135deg, #B22222 0%, #CD5C5C 50%, #D4613C 100%);
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 6px 20px rgba(178, 34, 34, 0.35);
  letter-spacing: 4px;
  margin-top: 6px;
}

.login-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 28px rgba(178, 34, 34, 0.45);
}

.login-btn:active:not(:disabled) {
  transform: translateY(0);
}

.login-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.loading-spinner {
  display: inline-block;
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255, 255, 255, 0.4);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.error-tip {
  background: rgba(244, 67, 54, 0.1);
  border: 1px solid rgba(244, 67, 54, 0.3);
  color: #D32F2F;
  padding: 10px 14px;
  border-radius: 10px;
  font-size: 13px;
  text-align: center;
  animation: shake 0.4s ease;
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-6px); }
  75% { transform: translateX(6px); }
}

.login-footer {
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px dashed #D7CCC8;
}

.tips-title {
  font-size: 12px;
  color: #8D6E63;
  margin-bottom: 8px;
  font-weight: 500;
}

.account-tips {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.tip-item {
  font-size: 12px;
  color: #A1887F;
  font-family: 'SF Mono', Monaco, monospace;
}

.login-welcome {
  display: flex;
  align-items: center;
  color: white;
  max-width: 420px;
}

.welcome-content h2 {
  font-size: 36px;
  font-weight: 700;
  margin-bottom: 20px;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
}

.welcome-desc {
  font-size: 17px;
  line-height: 2;
  opacity: 0.95;
  margin-bottom: 32px;
}

.feature-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  padding: 14px 20px;
  border-radius: 14px;
  font-size: 15px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;
}

.feature-item:hover {
  background: rgba(255, 255, 255, 0.22);
  transform: translateX(6px);
}

.feature-icon {
  font-size: 22px;
}

.page-footer {
  position: relative;
  z-index: 10;
  text-align: center;
  padding: 20px;
  color: rgba(255, 255, 255, 0.8);
  font-size: 13px;
}

@media (max-width: 900px) {
  .login-welcome {
    display: none;
  }
  .login-container {
    justify-content: center;
  }
}

@media (max-width: 480px) {
  .login-container {
    padding: 20px;
  }
  .login-card {
    padding: 28px 24px;
  }
  .app-title {
    font-size: 24px;
  }
}
</style>
