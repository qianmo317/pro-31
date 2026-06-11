<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div v-if="visible" class="confirm-overlay" @click.self="handleCancel">
        <Transition name="modal-pop">
          <div v-if="visible" class="confirm-dialog" :class="[`type-${type}`, sizeClass]">
            <div class="confirm-icon" v-if="effectiveIcon">
              <span>{{ effectiveIcon }}</span>
            </div>
            <div class="confirm-content">
              <h3 v-if="title" class="confirm-title">{{ title }}</h3>
              <div v-if="message" class="confirm-message">
                <p v-for="(line, i) in messageLines" :key="i">{{ line }}</p>
              </div>
              <slot name="content"></slot>
            </div>
            <div class="confirm-actions">
              <button
                v-if="showCancel"
                class="confirm-btn btn-cancel"
                @click="handleCancel"
                :disabled="loading"
              >
                {{ cancelText }}
              </button>
              <button
                class="confirm-btn btn-confirm"
                :class="{ 'btn-danger': type === 'danger', 'btn-warn': type === 'warning' }"
                @click="handleConfirm"
                :disabled="loading"
              >
                <span v-if="loading" class="btn-spinner"></span>
                <span>{{ loading ? '处理中...' : confirmText }}</span>
              </button>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  visible: boolean
  title?: string
  message?: string
  confirmText?: string
  cancelText?: string
  type?: 'default' | 'danger' | 'warning' | 'success' | 'info'
  size?: 'small' | 'medium' | 'large'
  icon?: string
  showCancel?: boolean
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  title: '提示',
  message: '',
  confirmText: '确认',
  cancelText: '取消',
  type: 'default',
  size: 'medium',
  icon: '',
  showCancel: true,
  loading: false
})

const emit = defineEmits<{
  (e: 'update:visible', value: boolean): void
  (e: 'confirm'): void
  (e: 'cancel'): void
}>()

const sizeClass = computed(() => `size-${props.size}`)

const effectiveIcon = computed(() => {
  if (props.icon) return props.icon
  return iconMap[props.type] || ''
})

const messageLines = computed(() => {
  if (!props.message) return []
  return props.message.split('\n').filter(line => line.trim())
})

const iconMap: Record<string, string> = {
  default: '💡',
  danger: '⚠️',
  warning: '⚡',
  success: '✅',
  info: 'ℹ️'
}

function handleConfirm() {
  emit('confirm')
}

function handleCancel() {
  emit('update:visible', false)
  emit('cancel')
}
</script>

<style scoped>
.confirm-overlay {
  position: fixed;
  inset: 0;
  background: rgba(62, 39, 35, 0.5);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  padding: 20px;
}

.confirm-dialog {
  background: var(--warm-card);
  border-radius: var(--radius-lg);
  box-shadow: 0 20px 60px rgba(139, 37, 0, 0.3);
  width: 100%;
  max-width: 420px;
  padding: 28px 28px 24px;
  position: relative;
  overflow: hidden;
  border: 1px solid var(--warm-border);
}

.confirm-dialog::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, var(--brick-primary), var(--brick-warm), var(--brick-accent));
}

.size-small { max-width: 360px; padding: 22px 22px 18px; }
.size-large { max-width: 560px; }

.type-danger::before { background: linear-gradient(90deg, #F44336, #FF5722, #FF9800); }
.type-warning::before { background: linear-gradient(90deg, #FF9800, #FFC107, #FFEB3B); }
.type-success::before { background: linear-gradient(90deg, #4CAF50, #8BC34A, #CDDC39); }
.type-info::before { background: linear-gradient(90deg, #2196F3, #03A9F4, #00BCD4); }

.confirm-icon {
  text-align: center;
  margin-bottom: 16px;
  font-size: 48px;
  animation: bounceIn 0.5s ease;
}

@keyframes bounceIn {
  0% { transform: scale(0.5); opacity: 0; }
  60% { transform: scale(1.1); }
  100% { transform: scale(1); opacity: 1; }
}

.confirm-content {
  text-align: center;
  margin-bottom: 24px;
}

.confirm-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--brick-dark);
  margin-bottom: 10px;
  line-height: 1.5;
}

.confirm-message {
  color: var(--warm-text-light);
  font-size: 14px;
  line-height: 1.8;
}

.confirm-message p {
  margin-bottom: 6px;
}

.confirm-message p:last-child {
  margin-bottom: 0;
}

.type-danger .confirm-title { color: #D32F2F; }
.type-warning .confirm-title { color: #F57C00; }
.type-success .confirm-title { color: #388E3C; }
.type-info .confirm-title { color: #1976D2; }

.confirm-actions {
  display: flex;
  gap: 12px;
  justify-content: center;
}

.confirm-btn {
  flex: 1;
  max-width: 140px;
  padding: 10px 24px;
  border-radius: var(--radius-md);
  font-size: 14px;
  font-weight: 600;
  transition: all 0.25s ease;
  border: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.confirm-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-cancel {
  background: white;
  color: var(--warm-text-light);
  border: 1px solid var(--warm-border);
}

.btn-cancel:hover:not(:disabled) {
  background: var(--warm-bg);
  border-color: var(--brick-light);
  color: var(--brick-primary);
}

.btn-confirm {
  background: linear-gradient(135deg, var(--brick-primary), var(--brick-warm));
  color: white;
  box-shadow: 0 4px 12px rgba(178, 34, 34, 0.3);
}

.btn-confirm:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(178, 34, 34, 0.4);
}

.btn-danger {
  background: linear-gradient(135deg, #F44336, #E53935);
  box-shadow: 0 4px 12px rgba(244, 67, 54, 0.3);
}

.btn-danger:hover:not(:disabled) {
  box-shadow: 0 6px 16px rgba(244, 67, 54, 0.4);
}

.btn-warn {
  background: linear-gradient(135deg, #FF9800, #F57C00);
  box-shadow: 0 4px 12px rgba(255, 152, 0, 0.3);
}

.btn-warn:hover:not(:disabled) {
  box-shadow: 0 6px 16px rgba(255, 152, 0, 0.4);
}

.btn-spinner {
  display: inline-block;
  width: 14px;
  height: 14px;
  border: 2px solid rgba(255, 255, 255, 0.4);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.25s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

.modal-pop-enter-active,
.modal-pop-leave-active {
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.modal-pop-enter-from,
.modal-pop-leave-to {
  opacity: 0;
  transform: scale(0.9) translateY(20px);
}

@media (max-width: 480px) {
  .confirm-dialog {
    padding: 22px 20px 18px;
  }
  .confirm-actions {
    flex-direction: column;
  }
  .confirm-btn {
    max-width: none;
  }
}
</style>
