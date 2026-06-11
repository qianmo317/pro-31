<template>
  <Teleport to="body">
    <div v-if="visible" class="modal-overlay" @click.self="handleClose">
      <div class="modal-content" :style="{ maxWidth: width }">
        <div class="modal-header">
          <h3>{{ title }}</h3>
          <button class="modal-close" @click="handleClose">×</button>
        </div>
        <div class="modal-body">
          <slot />
        </div>
        <div v-if="showFooter" class="modal-footer">
          <button class="btn btn-secondary" @click="handleClose">{{ cancelText }}</button>
          <button class="btn btn-primary" @click="handleConfirm" :disabled="confirmLoading">
            {{ confirmLoading ? '处理中...' : confirmText }}
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
interface Props {
  visible: boolean
  title: string
  width?: string
  showFooter?: boolean
  confirmText?: string
  cancelText?: string
  confirmLoading?: boolean
}

withDefaults(defineProps<Props>(), {
  width: '560px',
  showFooter: true,
  confirmText: '确认',
  cancelText: '取消',
  confirmLoading: false
})

const emit = defineEmits<{
  (e: 'update:visible', value: boolean): void
  (e: 'confirm'): void
  (e: 'cancel'): void
  (e: 'close'): void
}>()

function handleClose() {
  emit('update:visible', false)
  emit('cancel')
  emit('close')
}

function handleConfirm() {
  emit('confirm')
}
</script>
