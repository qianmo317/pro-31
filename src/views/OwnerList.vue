<template>
  <div class="owner-page">
    <div class="card">
      <div class="card-header">
        <h2>👥 业主管理</h2>
        <div class="header-actions">
          <button class="btn btn-primary" @click="openAddModal">
            <span>＋</span> 新增业主
          </button>
        </div>
      </div>
      <div class="card-body">
        <div class="filter-bar">
          <div class="search-input">
            <input v-model="searchKeyword" type="text" placeholder="搜索姓名/房号/电话..." />
          </div>
          <select v-model="statusFilter" class="filter-select">
            <option value="">全部状态</option>
            <option value="active">居住中</option>
            <option value="inactive">已搬出</option>
          </select>
          <select v-model="buildingFilter" class="filter-select">
            <option value="">全部楼栋</option>
            <option v-for="b in buildings" :key="b" :value="b">{{ b }}</option>
          </select>
        </div>

        <div class="table-container">
          <table>
            <thead>
              <tr>
                <th>房号</th>
                <th>业主姓名</th>
                <th>联系电话</th>
                <th>楼栋</th>
                <th>面积(㎡)</th>
                <th>入住日期</th>
                <th>状态</th>
                <th>备注</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="owner in pagedOwners" :key="owner.id">
                <td class="room-cell">
                  <span class="room-badge">{{ owner.roomNumber }}</span>
                </td>
                <td>
                  <div class="owner-cell">
                    <div class="mini-avatar">{{ owner.name.charAt(0) }}</div>
                    <span>{{ owner.name }}</span>
                  </div>
                </td>
                <td>{{ owner.phone }}</td>
                <td>{{ owner.building }}</td>
                <td>{{ owner.area.toFixed(1) }}</td>
                <td>{{ owner.moveInDate }}</td>
                <td>
                  <span :class="OwnerStatusMap[owner.status].class">
                    {{ OwnerStatusMap[owner.status].label }}
                  </span>
                </td>
                <td class="remark-cell">{{ owner.remark || '-' }}</td>
                <td>
                  <div class="table-actions">
                    <button class="btn btn-secondary btn-sm" @click="openEditModal(owner)">
                      编辑
                    </button>
                    <button class="btn btn-sm" :class="owner.status === 'active' ? 'btn-danger' : 'btn-secondary'" @click="toggleStatus(owner)">
                      {{ owner.status === 'active' ? '迁出' : '恢复' }}
                    </button>
                    <button class="btn btn-danger btn-sm" @click="openDeleteConfirm(owner)">
                      删除
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
          <div v-if="filteredOwners.length === 0" class="empty-state">
            <div class="icon">🔍</div>
            <div class="text">暂无符合条件的业主信息</div>
          </div>
        </div>

        <div class="pagination">
          <div class="pagination-info">
            共 {{ filteredOwners.length }} 条记录，第 {{ currentPage }} / {{ totalPages }} 页
          </div>
          <div class="pagination-actions">
            <button class="page-btn" :disabled="currentPage === 1" @click="currentPage--">
              上一页
            </button>
            <button
              v-for="page in pageNumbers"
              :key="page"
              class="page-btn"
              :class="{ active: page === currentPage }"
              @click="currentPage = page"
            >
              {{ page }}
            </button>
            <button class="page-btn" :disabled="currentPage === totalPages" @click="currentPage++">
              下一页
            </button>
          </div>
        </div>
      </div>
    </div>

    <BaseModal
      v-model:visible="formModalVisible"
      :title="isEdit ? '编辑业主' : '新增业主'"
      @confirm="submitForm"
    >
      <form @submit.prevent class="owner-form">
        <div class="form-row">
          <div class="form-group">
            <label>姓名 <span class="required">*</span></label>
            <input v-model="form.name" type="text" placeholder="请输入业主姓名" required />
          </div>
          <div class="form-group">
            <label>联系电话 <span class="required">*</span></label>
            <input v-model="form.phone" type="tel" placeholder="请输入手机号码" required />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>楼栋 <span class="required">*</span></label>
            <select v-model="form.building" required>
              <option value="">请选择楼栋</option>
              <option v-for="b in buildings" :key="b" :value="b">{{ b }}</option>
            </select>
          </div>
          <div class="form-group">
            <label>房号 <span class="required">*</span></label>
            <input v-model="form.roomNumber" type="text" placeholder="例：A-101" required />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>建筑面积(㎡) <span class="required">*</span></label>
            <input v-model.number="form.area" type="number" step="0.1" min="0" placeholder="请输入面积" required />
          </div>
          <div class="form-group">
            <label>入住日期 <span class="required">*</span></label>
            <input v-model="form.moveInDate" type="date" required />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>状态</label>
            <select v-model="form.status">
              <option value="active">居住中</option>
              <option value="inactive">已搬出</option>
            </select>
          </div>
          <div class="form-group">
            <label>备注</label>
            <input v-model="form.remark" type="text" placeholder="选填" />
          </div>
        </div>
      </form>
    </BaseModal>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useOwnerStore } from '@/stores/owner'
import { OwnerStatusMap } from '@/types'
import type { Owner } from '@/types'
import BaseModal from '@/components/BaseModal.vue'
import { useConfirm } from '@/composables/useConfirm'

const ownerStore = useOwnerStore()
const confirm = useConfirm()
const buildings = ['1号楼', '2号楼', '3号楼', '4号楼', '5号楼']

const searchKeyword = ref('')
const statusFilter = ref('')
const buildingFilter = ref('')
const currentPage = ref(1)
const pageSize = 10

const formModalVisible = ref(false)
const isEdit = ref(false)
const editingId = ref('')

const defaultForm = {
  name: '',
  phone: '',
  roomNumber: '',
  building: '',
  area: 0,
  moveInDate: '',
  status: 'active' as const,
  remark: ''
}

const form = reactive({ ...defaultForm })

const filteredOwners = computed(() => {
  let list = ownerStore.owners
  if (searchKeyword.value) {
    const kw = searchKeyword.value.toLowerCase()
    list = list.filter(o =>
      o.name.toLowerCase().includes(kw) ||
      o.roomNumber.toLowerCase().includes(kw) ||
      o.phone.includes(kw)
    )
  }
  if (statusFilter.value) {
    list = list.filter(o => o.status === statusFilter.value)
  }
  if (buildingFilter.value) {
    list = list.filter(o => o.building === buildingFilter.value)
  }
  return list
})

const totalPages = computed(() => Math.max(1, Math.ceil(filteredOwners.value.length / pageSize)))
const pageNumbers = computed(() => {
  const pages: number[] = []
  const max = totalPages.value
  for (let i = 1; i <= max; i++) pages.push(i)
  return pages
})

const pagedOwners = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return filteredOwners.value.slice(start, start + pageSize)
})

function resetForm() {
  Object.assign(form, defaultForm)
  form.moveInDate = new Date().toISOString().split('T')[0]
}

function openAddModal() {
  isEdit.value = false
  editingId.value = ''
  resetForm()
  formModalVisible.value = true
}

function openEditModal(owner: Owner) {
  isEdit.value = true
  editingId.value = owner.id
  Object.assign(form, {
    name: owner.name,
    phone: owner.phone,
    roomNumber: owner.roomNumber,
    building: owner.building,
    area: owner.area,
    moveInDate: owner.moveInDate,
    status: owner.status,
    remark: owner.remark || ''
  })
  formModalVisible.value = true
}

function submitForm() {
  if (!form.name || !form.phone || !form.roomNumber || !form.building || !form.area || !form.moveInDate) {
    confirm.warning('请填写所有必填项', '表单校验失败')
    return
  }
  if (isEdit.value) {
    ownerStore.updateOwner(editingId.value, { ...form })
  } else {
    ownerStore.addOwner({ ...form })
  }
  formModalVisible.value = false
}

function toggleStatus(owner: Owner) {
  const newStatus = owner.status === 'active' ? 'inactive' : 'active'
  const action = newStatus === 'inactive' ? '迁出' : '恢复居住'
  confirm.confirm(`确定要将业主 ${owner.name}（${owner.roomNumber}）${action}吗？`, '状态变更确认')
    .then(result => {
      if (result) {
        ownerStore.updateOwner(owner.id, { status: newStatus })
      }
    })
}

async function openDeleteConfirm(owner: Owner) {
  const result = await confirm.dangerConfirm(
    `确定要删除业主 ${owner.name}（${owner.roomNumber}）吗？\n此操作不可撤销，相关账单数据可能受影响。`,
    '删除业主确认'
  )
  if (result) {
    ownerStore.deleteOwner(owner.id)
  }
}
</script>

<style scoped>
.header-actions {
  display: flex;
  gap: 8px;
}

.room-cell .room-badge {
  display: inline-block;
  padding: 4px 10px;
  background: linear-gradient(135deg, var(--brick-light), var(--brick-accent));
  color: white;
  border-radius: 6px;
  font-weight: 600;
  font-size: 13px;
}

.owner-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}

.mini-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--brick-warm), var(--brick-accent));
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 13px;
}

.remark-cell {
  max-width: 140px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: var(--warm-text-muted);
}

@media (max-width: 768px) {
  .filter-bar {
    flex-direction: column;
    align-items: stretch;
  }
  .search-input,
  .filter-select {
    max-width: none;
    width: 100%;
  }
}
</style>
