import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Bill } from '@/types'

const initialBills: Bill[] = [
  {
    id: '1',
    ownerId: '1',
    ownerName: '张伟',
    roomNumber: 'A-101',
    type: 'property',
    amount: 361.50,
    billingMonth: '2024-01',
    dueDate: '2024-01-31',
    paidDate: '2024-01-20',
    status: 'paid',
    remark: ''
  },
  {
    id: '2',
    ownerId: '1',
    ownerName: '张伟',
    roomNumber: 'A-101',
    type: 'water',
    amount: 45.20,
    billingMonth: '2024-01',
    dueDate: '2024-01-31',
    paidDate: '2024-01-20',
    status: 'paid',
    remark: ''
  },
  {
    id: '3',
    ownerId: '2',
    ownerName: '李娜',
    roomNumber: 'A-203',
    type: 'property',
    amount: 294.00,
    billingMonth: '2024-01',
    dueDate: '2024-01-31',
    status: 'unpaid',
    remark: ''
  },
  {
    id: '4',
    ownerId: '3',
    ownerName: '王芳',
    roomNumber: 'B-102',
    type: 'property',
    amount: 405.00,
    billingMonth: '2024-01',
    dueDate: '2024-01-31',
    paidDate: '2024-01-15',
    status: 'paid',
    remark: ''
  },
  {
    id: '5',
    ownerId: '3',
    ownerName: '王芳',
    roomNumber: 'B-102',
    type: 'parking',
    amount: 150.00,
    billingMonth: '2024-01',
    dueDate: '2024-01-31',
    status: 'unpaid',
    remark: ''
  },
  {
    id: '6',
    ownerId: '5',
    ownerName: '陈明',
    roomNumber: 'C-502',
    type: 'property',
    amount: 450.00,
    billingMonth: '2023-12',
    dueDate: '2023-12-31',
    status: 'overdue',
    remark: ''
  },
  {
    id: '7',
    ownerId: '6',
    ownerName: '赵雅',
    roomNumber: 'C-201',
    type: 'electricity',
    amount: 128.60,
    billingMonth: '2024-01',
    dueDate: '2024-01-31',
    paidDate: '2024-01-25',
    status: 'paid',
    remark: ''
  },
  {
    id: '8',
    ownerId: '7',
    ownerName: '孙强',
    roomNumber: 'A-601',
    type: 'property',
    amount: 330.00,
    billingMonth: '2024-01',
    dueDate: '2024-01-31',
    status: 'unpaid',
    remark: ''
  }
]

export const useBillStore = defineStore('bill', () => {
  const bills = ref<Bill[]>(initialBills)

  const totalAmount = computed(() => bills.value.reduce((sum, b) => sum + b.amount, 0))
  const paidAmount = computed(() => bills.value.filter(b => b.status === 'paid').reduce((sum, b) => sum + b.amount, 0))
  const unpaidAmount = computed(() => bills.value.filter(b => b.status === 'unpaid' || b.status === 'overdue').reduce((sum, b) => sum + b.amount, 0))
  const unpaidCount = computed(() => bills.value.filter(b => b.status === 'unpaid').length)
  const overdueCount = computed(() => bills.value.filter(b => b.status === 'overdue').length)
  const paidCount = computed(() => bills.value.filter(b => b.status === 'paid').length)

  function addBill(bill: Omit<Bill, 'id'>) {
    const newBill: Bill = {
      ...bill,
      id: Date.now().toString()
    }
    bills.value.unshift(newBill)
  }

  function updateBill(id: string, data: Partial<Bill>) {
    const index = bills.value.findIndex(b => b.id === id)
    if (index !== -1) {
      bills.value[index] = { ...bills.value[index], ...data }
    }
  }

  function deleteBill(id: string) {
    const index = bills.value.findIndex(b => b.id === id)
    if (index !== -1) {
      bills.value.splice(index, 1)
    }
  }

  function markAsPaid(id: string) {
    const index = bills.value.findIndex(b => b.id === id)
    if (index !== -1) {
      bills.value[index].status = 'paid'
      bills.value[index].paidDate = new Date().toISOString().split('T')[0]
    }
  }

  function getBillsByOwnerId(ownerId: string) {
    return bills.value.filter(b => b.ownerId === ownerId)
  }

  return {
    bills,
    totalAmount,
    paidAmount,
    unpaidAmount,
    unpaidCount,
    overdueCount,
    paidCount,
    addBill,
    updateBill,
    deleteBill,
    markAsPaid,
    getBillsByOwnerId
  }
})
