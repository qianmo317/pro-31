<template>
  <div class="layout-container">
    <aside class="sidebar" :class="{ collapsed: sidebarCollapsed }">
      <div class="sidebar-header">
        <div class="logo">
          <span class="logo-icon">🏡</span>
          <span v-if="!sidebarCollapsed" class="logo-text">温馨家园</span>
        </div>
      </div>
      <nav class="sidebar-nav">
        <router-link
          v-for="item in menuItems"
          :key="item.name"
          :to="item.path"
          class="nav-item"
          active-class="active"
        >
          <span class="nav-icon">{{ item.icon }}</span>
          <span v-if="!sidebarCollapsed" class="nav-text">{{ item.title }}</span>
        </router-link>
      </nav>
      <div class="sidebar-footer">
        <button class="collapse-btn" @click="sidebarCollapsed = !sidebarCollapsed">
          {{ sidebarCollapsed ? '▶' : '◀' }}
        </button>
      </div>
    </aside>

    <div class="main-wrapper">
      <header class="top-header">
        <div class="header-left">
          <h1 class="page-title">{{ currentPageTitle }}</h1>
        </div>
        <div class="header-right">
          <div class="current-date">{{ formattedDate }}</div>
          <div class="user-menu" @click="toggleUserMenu" ref="userMenuRef">
            <div class="user-info-trigger">
              <span class="user-name">{{ authStore.userName }}</span>
              <div class="user-avatar">
                <span>{{ authStore.userAvatar || '👤' }}</span>
              </div>
              <span class="menu-arrow" :class="{ open: userMenuOpen }">▼</span>
            </div>
            <div v-if="userMenuOpen" class="user-dropdown">
              <div class="dropdown-header">
                <div class="dropdown-avatar">{{ authStore.userAvatar || '👤' }}</div>
                <div class="dropdown-info">
                  <div class="dropdown-name">{{ authStore.userName }}</div>
                  <div class="dropdown-role">{{ roleText }}</div>
                </div>
              </div>
              <div class="dropdown-divider"></div>
              <div class="dropdown-item" @click="handleProfile">
                <span class="item-icon">👤</span>
                <span>个人信息</span>
              </div>
              <div class="dropdown-item" @click="handleSettings">
                <span class="item-icon">⚙️</span>
                <span>系统设置</span>
              </div>
              <div class="dropdown-divider"></div>
              <div class="dropdown-item logout-item" @click="handleLogout">
                <span class="item-icon">🚪</span>
                <span>退出登录</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main class="main-content">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>

      <footer class="app-footer">
        <p>© 2024 温馨家园物业管理系统 · 用心服务，温暖每一家 🏠</p>
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useConfirm } from '@/composables/useConfirm'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const confirm = useConfirm()
const sidebarCollapsed = ref(false)
const userMenuOpen = ref(false)
const userMenuRef = ref<HTMLElement | null>(null)

const menuItems = [
  { name: 'Dashboard', path: '/dashboard', title: '首页概览', icon: '🏠' },
  { name: 'Owners', path: '/owners', title: '业主管理', icon: '👥' },
  { name: 'Bills', path: '/bills', title: '缴费账单', icon: '💳' },
  { name: 'Announcements', path: '/announcements', title: '公告管理', icon: '📢' }
]

const roleMap: Record<string, string> = {
  admin: '系统管理员',
  manager: '物业经理',
  operator: '物业操作员'
}

const roleText = computed(() => {
  const role = authStore.userInfo?.role || 'admin'
  return roleMap[role] || '管理员'
})

const currentPageTitle = computed(() => {
  return (route.meta.title as string) || '首页概览'
})

const formattedDate = computed(() => {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  const weekDays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
  return `${year}年${month}月${day}日 ${weekDays[now.getDay()]}`
})

function toggleUserMenu(e: Event) {
  e.stopPropagation()
  userMenuOpen.value = !userMenuOpen.value
}

function handleClickOutside(e: MouseEvent) {
  if (userMenuRef.value && !userMenuRef.value.contains(e.target as Node)) {
    userMenuOpen.value = false
  }
}

function handleProfile() {
  userMenuOpen.value = false
  confirm.info('个人信息功能开发中，敬请期待...', '功能提示')
}

function handleSettings() {
  userMenuOpen.value = false
  confirm.info('系统设置功能开发中，敬请期待...', '功能提示')
}

async function handleLogout() {
  userMenuOpen.value = false
  const result = await confirm.confirm(
    `确定要退出当前账号（${authStore.userName}）吗？`,
    '退出登录确认'
  )
  if (result) {
    authStore.logout()
    router.replace('/login')
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped>
.layout-container {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  width: 240px;
  background: linear-gradient(180deg, var(--brick-dark) 0%, var(--brick-primary) 50%, var(--brick-warm) 100%);
  color: white;
  display: flex;
  flex-direction: column;
  position: sticky;
  top: 0;
  height: 100vh;
  transition: width 0.3s ease;
  box-shadow: 2px 0 12px rgba(139, 37, 0, 0.2);
}

.sidebar.collapsed {
  width: 72px;
}

.sidebar-header {
  padding: 20px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.15);
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
}

.logo-icon {
  font-size: 32px;
  flex-shrink: 0;
}

.logo-text {
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 1px;
  white-space: nowrap;
}

.sidebar-nav {
  flex: 1;
  padding: 16px 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-y: auto;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border-radius: var(--radius-md);
  color: rgba(255, 255, 255, 0.85);
  text-decoration: none;
  transition: all 0.25s ease;
  white-space: nowrap;
}

.nav-item:hover {
  background: rgba(255, 255, 255, 0.15);
  color: white;
  transform: translateX(2px);
}

.nav-item.active {
  background: rgba(255, 255, 255, 0.22);
  color: white;
  font-weight: 600;
  box-shadow: inset 3px 0 0 #FFF8DC;
}

.nav-icon {
  font-size: 20px;
  flex-shrink: 0;
  width: 28px;
  text-align: center;
}

.nav-text {
  font-size: 15px;
}

.sidebar-footer {
  padding: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.15);
  display: flex;
  justify-content: center;
}

.collapse-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.15);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
}

.collapse-btn:hover {
  background: rgba(255, 255, 255, 0.25);
}

.main-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.top-header {
  background: white;
  padding: 16px 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 2px 8px rgba(139, 37, 0, 0.08);
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 2px solid var(--warm-border);
}

.header-left {
  display: flex;
  align-items: center;
}

.page-title {
  font-size: 22px;
  font-weight: 700;
  color: var(--brick-dark);
  position: relative;
  padding-left: 14px;
}

.page-title::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 4px;
  height: 24px;
  background: linear-gradient(180deg, var(--brick-primary), var(--brick-warm));
  border-radius: 2px;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.header-welcome {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--warm-text-light);
  font-size: 14px;
  padding: 6px 14px;
  background: var(--warm-bg);
  border-radius: 20px;
}

.welcome-icon {
  font-size: 16px;
}

.current-date {
  color: var(--warm-text-muted);
  font-size: 13px;
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--brick-light), var(--brick-accent));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  box-shadow: 0 2px 8px rgba(178, 34, 34, 0.3);
}

.user-menu {
  position: relative;
  cursor: pointer;
}

.user-info-trigger {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 4px 8px 4px 14px;
  border-radius: 24px;
  transition: background 0.2s ease;
}

.user-info-trigger:hover {
  background: var(--warm-bg);
}

.user-name {
  font-size: 14px;
  font-weight: 500;
  color: var(--warm-text);
}

.menu-arrow {
  font-size: 10px;
  color: var(--warm-text-muted);
  transition: transform 0.2s ease;
}

.menu-arrow.open {
  transform: rotate(180deg);
}

.user-dropdown {
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  width: 220px;
  background: white;
  border-radius: var(--radius-lg);
  box-shadow: 0 8px 24px rgba(139, 37, 0, 0.18);
  border: 1px solid var(--warm-border);
  overflow: hidden;
  z-index: 1000;
  animation: dropdownFade 0.2s ease;
}

@keyframes dropdownFade {
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.dropdown-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: linear-gradient(135deg, var(--warm-card), var(--warm-bg));
  border-bottom: 1px solid var(--warm-border);
}

.dropdown-avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--brick-light), var(--brick-accent));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  flex-shrink: 0;
}

.dropdown-info {
  flex: 1;
  min-width: 0;
}

.dropdown-name {
  font-size: 15px;
  font-weight: 600;
  color: var(--brick-dark);
  margin-bottom: 2px;
}

.dropdown-role {
  font-size: 12px;
  color: var(--warm-text-muted);
}

.dropdown-divider {
  height: 1px;
  background: var(--warm-border);
  margin: 4px 0;
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 16px;
  font-size: 14px;
  color: var(--warm-text);
  transition: all 0.15s ease;
}

.dropdown-item:hover {
  background: var(--warm-bg);
  color: var(--brick-primary);
}

.item-icon {
  font-size: 16px;
  width: 22px;
  text-align: center;
}

.logout-item {
  color: var(--danger);
}

.logout-item:hover {
  background: #FFEBEE;
  color: #D32F2F;
}

.main-content {
  flex: 1;
  padding: 24px 28px;
}

.app-footer {
  padding: 16px 28px;
  text-align: center;
  color: var(--warm-text-muted);
  font-size: 13px;
  border-top: 1px solid var(--warm-border);
  background: white;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (max-width: 768px) {
  .sidebar {
    position: fixed;
    z-index: 999;
    transform: translateX(-100%);
  }
  .sidebar.collapsed {
    transform: translateX(0);
    width: 240px;
  }
  .header-right .current-date,
  .header-right .header-welcome {
    display: none;
  }
  .main-content {
    padding: 16px;
  }
}
</style>
