import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Owner } from '@/types'

const initialOwners: Owner[] = [
  {
    id: '1',
    name: '张伟',
    phone: '13800138001',
    roomNumber: 'A-101',
    building: '1号楼',
    area: 120.5,
    moveInDate: '2020-03-15',
    status: 'active',
    remark: '长住业主'
  },
  {
    id: '2',
    name: '李娜',
    phone: '13800138002',
    roomNumber: 'A-203',
    building: '1号楼',
    area: 98.0,
    moveInDate: '2019-07-20',
    status: 'active',
    remark: ''
  },
  {
    id: '3',
    name: '王芳',
    phone: '13800138003',
    roomNumber: 'B-102',
    building: '2号楼',
    area: 135.0,
    moveInDate: '2021-01-10',
    status: 'active',
    remark: '业委会委员'
  },
  {
    id: '4',
    name: '刘洋',
    phone: '13800138004',
    roomNumber: 'B-305',
    building: '2号楼',
    area: 88.5,
    moveInDate: '2018-11-05',
    status: 'inactive',
    remark: '已搬迁'
  },
  {
    id: '5',
    name: '陈明',
    phone: '13800138005',
    roomNumber: 'C-502',
    building: '3号楼',
    area: 150.0,
    moveInDate: '2022-05-18',
    status: 'active',
    remark: ''
  },
  {
    id: '6',
    name: '赵雅',
    phone: '13800138006',
    roomNumber: 'C-201',
    building: '3号楼',
    area: 75.0,
    moveInDate: '2023-02-28',
    status: 'active',
    remark: ''
  },
  {
    id: '7',
    name: '孙强',
    phone: '13800138007',
    roomNumber: 'A-601',
    building: '1号楼',
    area: 110.0,
    moveInDate: '2020-09-12',
    status: 'active',
    remark: ''
  },
  {
    id: '8',
    name: '周丽',
    phone: '13800138008',
    roomNumber: 'B-408',
    building: '2号楼',
    area: 105.5,
    moveInDate: '2021-12-01',
    status: 'active',
    remark: ''
  }
]

export const useOwnerStore = defineStore('owner', () => {
  const owners = ref<Owner[]>(initialOwners)

  const activeCount = computed(() => owners.value.filter(o => o.status === 'active').length)
  const inactiveCount = computed(() => owners.value.filter(o => o.status === 'inactive').length)
  const totalArea = computed(() => owners.value.reduce((sum, o) => sum + o.area, 0))

  function addOwner(owner: Omit<Owner, 'id'>) {
    const newOwner: Owner = {
      ...owner,
      id: Date.now().toString()
    }
    owners.value.unshift(newOwner)
  }

  function updateOwner(id: string, data: Partial<Owner>) {
    const index = owners.value.findIndex(o => o.id === id)
    if (index !== -1) {
      owners.value[index] = { ...owners.value[index], ...data }
    }
  }

  function deleteOwner(id: string) {
    const index = owners.value.findIndex(o => o.id === id)
    if (index !== -1) {
      owners.value.splice(index, 1)
    }
  }

  function getOwnerById(id: string) {
    return owners.value.find(o => o.id === id)
  }

  function getOwnerByRoom(roomNumber: string) {
    return owners.value.find(o => o.roomNumber === roomNumber)
  }

  return {
    owners,
    activeCount,
    inactiveCount,
    totalArea,
    addOwner,
    updateOwner,
    deleteOwner,
    getOwnerById,
    getOwnerByRoom
  }
})
