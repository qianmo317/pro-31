export interface Owner {
  id: string
  name: string
  phone: string
  roomNumber: string
  building: string
  area: number
  moveInDate: string
  status: 'active' | 'inactive'
  remark?: string
}

export interface UserInfo {
  id: string
  username: string
  name: string
  role: 'admin' | 'manager' | 'operator'
  avatar: string
  loginTime: string
}

export interface Bill {
  id: string
  ownerId: string
  ownerName: string
  roomNumber: string
  type: 'property' | 'water' | 'electricity' | 'gas' | 'parking' | 'other'
  amount: number
  billingMonth: string
  dueDate: string
  paidDate?: string
  status: 'unpaid' | 'paid' | 'overdue'
  remark?: string
}

export interface Announcement {
  id: string
  title: string
  content: string
  type: 'notice' | 'activity' | 'maintenance' | 'emergency' | 'other'
  publishDate: string
  author: string
  isTop: boolean
  status: 'published' | 'draft'
}

export const BillTypeMap: Record<Bill['type'], string> = {
  property: '物业费',
  water: '水费',
  electricity: '电费',
  gas: '燃气费',
  parking: '停车费',
  other: '其他'
}

export const BillStatusMap: Record<Bill['status'], { label: string; class: string }> = {
  unpaid: { label: '待缴费', class: 'status-unpaid' },
  paid: { label: '已缴费', class: 'status-paid' },
  overdue: { label: '已逾期', class: 'status-overdue' }
}

export const AnnouncementTypeMap: Record<Announcement['type'], { label: string; class: string }> = {
  notice: { label: '通知', class: 'tag-notice' },
  activity: { label: '活动', class: 'tag-activity' },
  maintenance: { label: '维护', class: 'tag-maintenance' },
  emergency: { label: '紧急', class: 'tag-emergency' },
  other: { label: '其他', class: 'tag-other' }
}

export const OwnerStatusMap: Record<Owner['status'], { label: string; class: string }> = {
  active: { label: '居住中', class: 'status-active' },
  inactive: { label: '已搬出', class: 'status-inactive' }
}
