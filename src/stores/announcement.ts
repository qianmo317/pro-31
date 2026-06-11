import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Announcement } from '@/types'

const initialAnnouncements: Announcement[] = [
  {
    id: '1',
    title: '关于春节期间物业服务安排的通知',
    content: '尊敬的业主朋友们：\n\n新春佳节即将来临，为确保广大业主度过一个平安、祥和、欢乐的节日，现将春节期间物业服务安排通知如下：\n\n一、物业服务中心24小时值班电话：400-888-8888\n二、2月9日（除夕）至2月17日（初八）期间，日常维修服务正常开展。\n三、请各位业主在节前检查水电燃气安全，外出时关好门窗及水电气阀门。\n\n祝大家新春快乐，阖家幸福！\n\n温馨家园物业服务中心\n2024年1月20日',
    type: 'notice',
    publishDate: '2024-01-20',
    author: '物业管理处',
    isTop: true,
    status: 'published'
  },
  {
    id: '2',
    title: '小区电梯年度维保通知',
    content: '尊敬的业主：\n\n为保障电梯安全运行，我司将于1月25日至1月26日对小区所有电梯进行年度维护保养。\n\n维保时间：每日上午8:00-12:00，下午14:00-18:00\n影响范围：各楼栋电梯将分批停运\n\n请业主朋友们提前安排好出行，给您带来的不便敬请谅解！\n\n温馨家园物业服务中心',
    type: 'maintenance',
    publishDate: '2024-01-18',
    author: '工程运维部',
    isTop: false,
    status: 'published'
  },
  {
    id: '3',
    title: '社区新春联欢会活动招募',
    content: '亲爱的邻居们：\n\n为迎接新春佳节，增进邻里情谊，社区将举办"温馨家园·新春联欢会"活动！\n\n活动时间：2024年2月3日（周六）下午14:00\n活动地点：小区中心广场\n活动内容：文艺表演、趣味游戏、春联书写、抽奖活动\n\n现面向全体业主招募节目表演者和志愿者，有意向的邻居请于1月30日前到物业服务中心报名。\n\n期待您的参与！',
    type: 'activity',
    publishDate: '2024-01-15',
    author: '社区活动中心',
    isTop: true,
    status: 'published'
  },
  {
    id: '4',
    title: '冬季防冻温馨提示',
    content: '尊敬的业主：\n\n近期气温骤降，请各位业主注意做好以下防冻措施：\n\n1. 关闭阳台、厨房、卫生间等窗户，防止水管冻裂\n2. 夜间可适当打开水龙头滴水，保持水流动\n3. 太阳能热水器请提前排空积水\n4. 车辆停放在室外的业主，请做好车辆防冻措施\n\n如遇水管冻裂等紧急情况，请及时拨打服务热线：400-888-8888',
    type: 'emergency',
    publishDate: '2024-01-10',
    author: '物业管理处',
    isTop: false,
    status: 'published'
  },
  {
    id: '5',
    title: '垃圾分类宣传教育活动',
    content: '为进一步推进垃圾分类工作，提高业主环保意识，物业将于近期开展垃圾分类宣传教育活动。\n\n活动时间：1月28日上午9:00-11:00\n活动地点：小区南门\n\n现场将发放垃圾分类指南手册，并有小礼品赠送，欢迎大家积极参与！',
    type: 'activity',
    publishDate: '2024-01-08',
    author: '社区居委会',
    isTop: false,
    status: 'published'
  }
]

export const useAnnouncementStore = defineStore('announcement', () => {
  const announcements = ref<Announcement[]>(initialAnnouncements)

  const publishedCount = computed(() => announcements.value.filter(a => a.status === 'published').length)
  const draftCount = computed(() => announcements.value.filter(a => a.status === 'draft').length)
  const topCount = computed(() => announcements.value.filter(a => a.isTop).length)

  const sortedAnnouncements = computed(() => {
    return [...announcements.value].sort((a, b) => {
      if (a.isTop !== b.isTop) return b.isTop ? 1 : -1
      return new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()
    })
  })

  function addAnnouncement(announcement: Omit<Announcement, 'id'>) {
    const newAnnouncement: Announcement = {
      ...announcement,
      id: Date.now().toString()
    }
    announcements.value.unshift(newAnnouncement)
  }

  function updateAnnouncement(id: string, data: Partial<Announcement>) {
    const index = announcements.value.findIndex(a => a.id === id)
    if (index !== -1) {
      announcements.value[index] = { ...announcements.value[index], ...data }
    }
  }

  function deleteAnnouncement(id: string) {
    const index = announcements.value.findIndex(a => a.id === id)
    if (index !== -1) {
      announcements.value.splice(index, 1)
    }
  }

  function toggleTop(id: string) {
    const item = announcements.value.find(a => a.id === id)
    if (item) {
      item.isTop = !item.isTop
    }
  }

  function getById(id: string) {
    return announcements.value.find(a => a.id === id)
  }

  return {
    announcements,
    sortedAnnouncements,
    publishedCount,
    draftCount,
    topCount,
    addAnnouncement,
    updateAnnouncement,
    deleteAnnouncement,
    toggleTop,
    getById
  }
})
