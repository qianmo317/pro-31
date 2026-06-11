import { ref, createVNode, render } from 'vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'

let container: HTMLDivElement | null = null

export function useConfirm() {
  function show(options: {
    title?: string
    message?: string
    confirmText?: string
    cancelText?: string
    type?: 'default' | 'danger' | 'warning' | 'success' | 'info'
    icon?: string
    showCancel?: boolean
  } = {}): Promise<boolean> {
    return new Promise((resolve) => {
      if (!container) {
        container = document.createElement('div')
        document.body.appendChild(container)
      }

      const visible = ref(true)

      const handleConfirm = () => {
        visible.value = false
        cleanup()
        resolve(true)
      }

      const handleCancel = () => {
        visible.value = false
        cleanup()
        resolve(false)
      }

      function cleanup() {
        setTimeout(() => {
          render(null, container!)
        }, 300)
      }

      const vnode = createVNode(ConfirmDialog, {
        visible: visible.value,
        'onUpdate:visible': (val: boolean) => {
          visible.value = val
        },
        title: options.title,
        message: options.message,
        confirmText: options.confirmText,
        cancelText: options.cancelText,
        type: options.type,
        icon: options.icon,
        showCancel: options.showCancel !== false,
        onConfirm: handleConfirm,
        onCancel: handleCancel
      })

      render(vnode, container)
    })
  }

  function confirm(message: string, title = '确认'): Promise<boolean> {
    return show({
      title,
      message,
      type: 'default',
      icon: '❓'
    })
  }

  function dangerConfirm(message: string, title = '危险操作确认'): Promise<boolean> {
    return show({
      title,
      message,
      type: 'danger',
      icon: '⚠️',
      confirmText: '确认删除'
    })
  }

  function warningConfirm(message: string, title = '温馨提示'): Promise<boolean> {
    return show({
      title,
      message,
      type: 'warning',
      icon: '⚡'
    })
  }

  function success(message: string, title = '操作成功'): Promise<boolean> {
    return show({
      title,
      message,
      type: 'success',
      icon: '✅',
      showCancel: false,
      confirmText: '知道了'
    })
  }

  function info(message: string, title = '提示'): Promise<boolean> {
    return show({
      title,
      message,
      type: 'info',
      icon: 'ℹ️',
      showCancel: false,
      confirmText: '确定'
    })
  }

  return {
    show,
    confirm,
    dangerConfirm,
    warningConfirm,
    warning: warningConfirm,
    success,
    info
  }
}
