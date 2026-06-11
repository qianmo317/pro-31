<template>
  <div class="bill-page">
    <div class="summary-cards">
      <div class="summary-card card sum-paid">
        <div class="sum-icon">💚</div>
        <div>
          <div class="sum-label">已收金额</div>
          <div class="sum-value">¥{{ billStore.paidAmount.toFixed(2) }}</div>
          <div class="sum-sub">{{ billStore.paidCount }} 单已缴费</div>
        </div>
      </div>
      <div class="summary-card card sum-unpaid">
        <div class="sum-icon">⏳</div>
        <div>
          <div class="sum-label">待收金额</div>
          <div class="sum-value">¥{{ billStore.unpaidAmount.toFixed(2) }}</div>
          <div class="sum-sub">{{ billStore.unpaidCount }} 单待缴费</div>
        </div>
      </div>
      <div class="summary-card card sum-overdue">
        <div class="sum-icon">⚠️</div>
        <div>
          <div class="sum-label">逾期金额</div>
          <div class="sum-value">¥{{ overdueAmount.toFixed(2) }}</div>
          <div class="sum-sub">{{ billStore.overdueCount }} 单已逾期</div>
        </div>
      </div>
      <div class="summary-card card sum-total">
        <div class="sum-icon">📊</div>
        <div>
          <div class="sum-label">账单总额</div>
          <div class="sum-value">¥{{ billStore.totalAmount.toFixed(2) }}</div>
          <div class="sum-sub">共 {{ billStore.bills.length }} 单</div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h2>💳 缴费账单管理</h2>
        <div class="header-actions">
          <button class="btn btn-primary" @click="openAddModal">
            <span>＋</span> 生成账单
          </button>
        </div>
      </div>
      <div class="card-body">
        <div class="filter-bar">
          <div class="search-input">
            <input v-model="searchKeyword" type="text" placeholder="搜索房号/业主姓名..." />
          </div>
          <select v-model="statusFilter" class="filter-select">
            <option value="">全部状态</option>
            <option value="paid">已缴费</option>
            <option value="unpaid">待缴费</option>
            <option value="overdue">已逾期</option>
          </select>
          <select v-model="typeFilter" class="filter-select">
            <option value="">全部类型</option>
            <option value="property">物业费</option>
            <option value="water">水费</option>
            <option value="electricity">电费</option>
            <option value="gas">燃气费</option>
            <option value="parking">停车费</option>
            <option value="other">其他</option>
          </select>
          <select v-model="monthFilter" class="filter-select">
            <option value="">全部月份</option>
            <option v-for="m in availableMonths" :key="m" :value="m">{{ m }}</option>
          </select>
        </div>

        <div class="table-container">
          <table>
            <thead>
              <tr>
                <th>账单编号</th>
                <th>房号</th>
                <th>业主</th>
                <th>费用类型</th>
                <th>金额</th>
                <th>账期</th>
                <th>截止日期</th>
                <th>缴费日期</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="bill in pagedBills" :key="bill.id">
                <td class="bill-id">BILL-{{ bill.id.padStart(6, '0') }}</td>
                <td><span class="room-badge">{{ bill.roomNumber }}</span></td>
                <td>{{ bill.ownerName }}</td>
                <td>{{ BillTypeMap[bill.type] }}</td>
                <td class="amount-cell">¥{{ bill.amount.toFixed(2) }}</td>
                <td>{{ bill.billingMonth }}</td>
                <td>{{ bill.dueDate }}</td>
                <td>{{ bill.paidDate || '-' }}</td>
                <td>
                  <span :class="BillStatusMap[bill.status].class">
                    {{ BillStatusMap[bill.status].label }}
                  </span>
                </td>
                <td>
                  <div class="table-actions">
                    <button
                      v-if="bill.status !== 'paid'"
                      class="btn btn-success btn-sm"
                      @click="markPaid(bill)"
                    >
                      标记已缴
                    </button>
                    <button
                      v-if="bill.status === 'paid'"
                      class="btn btn-secondary btn-sm"
                      @click="undoPaid(bill)"
                    >
                      撤销缴费
                    </button>
                    <button class="btn btn-secondary btn-sm" @click="openEditModal(bill)">
                      编辑
                    </button>
                    <button class="btn btn-danger btn-sm" @click="openDeleteConfirm(bill)">
                      删除
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
          <div v-if="filteredBills.length === 0" class="empty-state">
            <div class="icon">🔍</div>
            <div class="text">暂无符合条件的账单记录</div>
          </div>
        </div>

        <div class="pagination">
          <div class="pagination-info">
            共 {{ filteredBills.length }} 条记录，第 {{ currentPage }} / {{ totalPages }} 页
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
      :title="isEdit ? '编辑账单' : '生成账单'"
      width="640px"
      @confirm="submitForm"
    >
      <form @submit.prevent class="bill-form">
        <div class="form-row">
          <div class="form-group">
            <label>关联业主 <span class="required">*</span></label>
            <select v-model="form.ownerId" @change="onOwnerChange" required>
              <option value="">请选择业主</option>
              <option v-for="o in ownerStore.owners" :key="o.id" :value="o.id">
                {{ o.name }} - {{ o.roomNumber }} ({{ o.building }})
              </option>
            </select>
          </div>
          <div class="form-group">
            <label>费用类型 <span class="required">*</span></label>
            <select v-model="form.type" required>
              <option value="">请选择类型</option>
              <option value="property">物业费</option>
              <option value="water">水费</option>
              <option value="electricity">电费</option>
              <option value="gas">燃气费</option>
              <option value="parking">停车费</option>
              <option value="other">其他</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>房号</label>
            <input v-model="form.roomNumber" type="text" disabled />
          </div>
          <div class="form-group">
            <label>业主姓名</label>
            <input v-model="form.ownerName" type="text" disabled />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>金额 (¥) <span class="required">*</span></label>
            <input v-model.number="form.amount" type="number" step="0.01" min="0" placeholder="请输入金额" required />
          </div>
          <div class="form-group">
            <label>账期月份 <span class="required">*</span></label>
            <input v-model="form.billingMonth" type="month" required />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>截止日期 <span class="required">*</span></label>
            <input v-model="form.dueDate" type="date" required />
          </div>
          <div class="form-group">
            <label>状态</label>
            <select v-model="form.status">
              <option value="unpaid">待缴费</option>
              <option value="paid">已缴费</option>
              <option value="overdue">已逾期</option>
            </select>
          </div>
        </div>
        <div class="form-row" v-if="form.status === 'paid'">
          <div class="form-group">
            <label>缴费日期</label>
            <input v-model="form.paidDate" type="date" />
          </div>
        </div>
        <div class="form-group">
          <label>备注</label>
          <textarea v-model="form.remark" placeholder="选填，如缴费方式说明等" rows="2"></textarea>
        </div>
      </form>
    </BaseModal>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useOwnerStore } from '@/stores/owner'
import { useBillStore } from '@/stores/bill'
import { BillTypeMap, BillStatusMap } from '@/types'
import type { Bill } from '@/types'
import BaseModal from '@/components/BaseModal.vue'
import { useConfirm } from '@/composables/useConfirm'

const ownerStore = useOwnerStore()
const billStore = useBillStore()
const confirm = useConfirm()

const searchKeyword = ref('')
const statusFilter = ref('')
const typeFilter = ref('')
const monthFilter = ref('')
const currentPage = ref(1)
const pageSize = 10

const formModalVisible = ref(false)
const isEdit = ref(false)
const editingId = ref('')

const defaultForm = {
  ownerId: '',
  ownerName: '',
  roomNumber: '',
  type: '' as Bill['type'] | '',
  amount: 0,
  billingMonth: '',
  dueDate: '',
  status: 'unpaid' as Bill['status'],
  paidDate: '',
  remark: ''
}

const form = reactive({ ...defaultForm })

const overdueAmount = computed(() =>
  billStore.bills.filter(b => b.status === 'overdue').reduce((s, b) => s + b.amount, 0)
)

const availableMonths = computed(() => {
  const months = new Set<string>()
  billStore.bills.forEach(b => months.add(b.billingMonth))
  return Array.from(months).sort().reverse()
})

const filteredBills = computed(() => {
  let list = billStore.bills
  if (searchKeyword.value) {
    const kw = searchKeyword.value.toLowerCase()
    list = list.filter(b =>
      b.roomNumber.toLowerCase().includes(kw) ||
      b.ownerName.toLowerCase().includes(kw)
    )
  }
  if (statusFilter.value) {
    list = list.filter(b => b.status === statusFilter.value)
  }
  if (typeFilter.value) {
    list = list.filter(b => b.type === typeFilter.value)
  }
  if (monthFilter.value) {
    list = list.filter(b => b.billingMonth === monthFilter.value)
  }
  return list
})

const totalPages = computed(() => Math.max(1, Math.ceil(filteredBills.value.length / pageSize)))
const pageNumbers = computed(() => {
  const pages: number[] = []
  for (let i = 1; i <= totalPages.value; i++) pages.push(i)
  return pages
})

const pagedBills = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return filteredBills.value.slice(start, start + pageSize)
})

function resetForm() {
  Object.assign(form, defaultForm)
  const now = new Date()
  form.billingMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
  form.dueDate = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString().split('T')[0]
}

function onOwnerChange() {
  const owner = ownerStore.getOwnerById(form.ownerId)
  if (owner) {
    form.ownerName = owner.name
    form.roomNumber = owner.roomNumber
  } else {
    form.ownerName = ''
    form.roomNumber = ''
  }
}

function openAddModal() {
  isEdit.value = false
  editingId.value = ''
  resetForm()
  formModalVisible.value = true
}

function openEditModal(bill: Bill) {
  isEdit.value = true
  editingId.value = bill.id
  Object.assign(form, {
    ownerId: bill.ownerId,
    ownerName: bill.ownerName,
    roomNumber: bill.roomNumber,
    type: bill.type,
    amount: bill.amount,
    billingMonth: bill.billingMonth,
    dueDate: bill.dueDate,
    status: bill.status,
    paidDate: bill.paidDate || '',
    remark: bill.remark || ''
  })
  formModalVisible.value = true
}

function submitForm() {
  if (!form.ownerId || !form.type || !form.amount || !form.billingMonth || !form.dueDate) {
    confirm.warning('请填写所有必填项', '表单校验失败')
    return
  }
  const data = {
    ownerId: form.ownerId,
    ownerName: form.ownerName,
    roomNumber: form.roomNumber,
    type: form.type as Bill['type'],
    amount: form.amount,
    billingMonth: form.billingMonth,
    dueDate: form.dueDate,
    status: form.status,
    paidDate: form.status === 'paid' ? (form.paidDate || new Date().toISOString().split('T')[0]) : undefined,
    remark: form.remark
  }
  if (isEdit.value) {
    billStore.updateBill(editingId.value, data)
  } else {
    billStore.addBill(data)
  }
  formModalVisible.value = false
}

async function markPaid(bill: Bill) {
  const result = await confirm.confirm(
    `确认将 ${bill.ownerName} - ${BillTypeMap[bill.type]} ¥${bill.amount.toFixed(2)} 标记为已缴费？`,
    '缴费确认'
  )
  if (result) {
    billStore.markAsPaid(bill.id)
  }
}

async function undoPaid(bill: Bill) {
  const result = await confirm.confirm('确认撤销此缴费记录？', '撤销缴费确认')
  if (result) {
    billStore.updateBill(bill.id, { status: 'unpaid', paidDate: undefined })
  }
}

async function openDeleteConfirm(bill: Bill) {
  const result = await confirm.dangerConfirm(
    `确定要删除账单 BILL-${bill.id.padStart(6, '0')} 吗？\n金额 ¥${bill.amount.toFixed(2)}，此操作不可撤销。`,
    '删除账单确认'
  )
  if (result) {
    billStore.deleteBill(bill.id)
  }
}
</script>

<style scoped>
.summary-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
  margin-bottom: 20px;
}

.summary-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px 20px;
  position: relative;
  overflow: hidden;
}

.summary-card::after {
  content: '';
  position: absolute;
  right: -20px;
  top: -20px;
  width: 100px;
  height: 100px;
  border-radius: 50%;
  opacity: 0.08;
}

.sum-paid::after { background: #4CAF50; }
.sum-unpaid::after { background: #FF9800; }
.sum-overdue::after { background: #F44336; }
.sum-total::after { background: var(--brick-primary); }

.sum-icon {
  width: 52px;
  height: 52px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  flex-shrink: 0;
}

.sum-paid .sum-icon { background: rgba(76, 175, 80, 0.15); }
.sum-unpaid .sum-icon { background: rgba(255, 152, 0, 0.15); }
.sum-overdue .sum-icon { background: rgba(244, 67, 54, 0.15); }
.sum-total .sum-icon { background: rgba(178, 34, 34, 0.12); }

.sum-label {
  font-size: 13px;
  color: var(--warm-text-muted);
  margin-bottom: 4px;
}

.sum-value {
  font-size: 24px;
  font-weight: 700;
  color: var(--brick-dark);
  line-height: 1.2;
}

.sum-sub {
  font-size: 12px;
  color: var(--warm-text-light);
  margin-top: 4px;
}

.header-actions {
  display: flex;
  gap: 8px;
}

.bill-id {
  font-family: 'SF Mono', Monaco, monospace;
  font-size: 13px;
  color: var(--warm-text-light);
}

.room-badge {
  display: inline-block;
  padding: 3px 10px;
  background: linear-gradient(135deg, var(--brick-light), var(--brick-accent));
  color: white;
  border-radius: 6px;
  font-weight: 600;
  font-size: 13px;
}

.amount-cell {
  font-weight: 700;
  color: var(--brick-primary);
  font-family: 'SF Mono', Monaco, monospace;
}

.bill-form input:disabled {
  background: var(--warm-bg);
  color: var(--warm-text-muted);
  cursor: not-allowed;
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
