<template>
  <div class="announcement-page">
    <div class="card">
      <div class="card-header">
        <h2>📢 公告管理</h2>
        <div class="header-actions">
          <button class="btn btn-primary" @click="openAddModal">
            <span>＋</span> 发布公告
          </button>
        </div>
      </div>
      <div class="card-body">
        <div class="filter-bar">
          <div class="search-input" style="max-width: 360px; flex: 1;">
            <input v-model="searchKeyword" type="text" placeholder="搜索公告标题或内容..." />
          </div>
          <select v-model="typeFilter" class="filter-select">
            <option value="">全部类型</option>
            <option value="notice">通知</option>
            <option value="activity">活动</option>
            <option value="maintenance">维护</option>
            <option value="emergency">紧急</option>
            <option value="other">其他</option>
          </select>
          <select v-model="statusFilter" class="filter-select">
            <option value="">全部状态</option>
            <option value="published">已发布</option>
            <option value="draft">草稿</option>
          </select>
        </div>

        <div class="announcement-grid">
          <article
            v-for="ann in pagedAnnouncements"
            :key="ann.id"
            class="announcement-card"
            :class="{ 'is-top': ann.isTop }"
          >
            <div class="card-head">
              <div class="card-tags">
                <span :class="AnnouncementTypeMap[ann.type].class">
                  {{ AnnouncementTypeMap[ann.type].label }}
                </span>
                <span v-if="ann.isTop" class="badge badge-top">📌 置顶</span>
                <span v-if="ann.status === 'draft'" class="badge badge-draft">草稿</span>
              </div>
              <span class="publish-date">{{ ann.publishDate }}</span>
            </div>
            <h3 class="card-title" @click="openDetail(ann)">{{ ann.title }}</h3>
            <p class="card-content">{{ ann.content.substring(0, 100) }}{{ ann.content.length > 100 ? '...' : '' }}</p>
            <div class="card-foot">
              <div class="author-info">
                <span class="author-avatar">{{ ann.author.charAt(0) }}</span>
                <span>{{ ann.author }}</span>
              </div>
              <div class="card-actions">
                <button class="btn btn-secondary btn-sm" @click="openDetail(ann)">
                  查看
                </button>
                <button
                  class="btn btn-sm"
                  :class="ann.isTop ? 'btn-secondary' : 'btn-success'"
                  @click="toggleTop(ann)"
                >
                  {{ ann.isTop ? '取消置顶' : '置顶' }}
                </button>
                <button class="btn btn-secondary btn-sm" @click="openEditModal(ann)">
                  编辑
                </button>
                <button class="btn btn-danger btn-sm" @click="openDeleteConfirm(ann)">
                  删除
                </button>
              </div>
            </div>
          </article>

          <div v-if="filteredAnnouncements.length === 0" class="empty-state" style="grid-column: 1 / -1;">
            <div class="icon">📭</div>
            <div class="text">暂无符合条件的公告</div>
          </div>
        </div>

        <div class="pagination">
          <div class="pagination-info">
            共 {{ filteredAnnouncements.length }} 条记录，第 {{ currentPage }} / {{ totalPages }} 页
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
      :title="isEdit ? '编辑公告' : '发布公告'"
      width="680px"
      @confirm="submitForm"
    >
      <form @submit.prevent class="announcement-form">
        <div class="form-row">
          <div class="form-group" style="grid-column: span 2;">
            <label>公告标题 <span class="required">*</span></label>
            <input v-model="form.title" type="text" placeholder="请输入公告标题" required maxlength="100" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>公告类型 <span class="required">*</span></label>
            <select v-model="form.type" required>
              <option value="">请选择类型</option>
              <option value="notice">通知</option>
              <option value="activity">社区活动</option>
              <option value="maintenance">维护通知</option>
              <option value="emergency">紧急通知</option>
              <option value="other">其他</option>
            </select>
          </div>
          <div class="form-group">
            <label>发布人 <span class="required">*</span></label>
            <input v-model="form.author" type="text" placeholder="如：物业管理处" required />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>发布日期</label>
            <input v-model="form.publishDate" type="date" />
          </div>
          <div class="form-group">
            <label>发布状态</label>
            <select v-model="form.status">
              <option value="published">立即发布</option>
              <option value="draft">存为草稿</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label class="checkbox-label">
            <input v-model="form.isTop" type="checkbox" />
            <span>设置为置顶公告</span>
          </label>
        </div>
        <div class="form-group">
          <label>公告内容 <span class="required">*</span></label>
          <textarea
            v-model="form.content"
            rows="8"
            placeholder="请输入公告正文内容..."
            required
            style="font-family: inherit; line-height: 1.8;"
          ></textarea>
        </div>
      </form>
    </BaseModal>

    <BaseModal
      v-model:visible="detailModalVisible"
      :title="viewingAnnouncement?.title || '公告详情'"
      width="680px"
      :show-footer="false"
    >
      <div v-if="viewingAnnouncement" class="announcement-detail">
        <div class="detail-meta">
          <span :class="AnnouncementTypeMap[viewingAnnouncement.type].class">
            {{ AnnouncementTypeMap[viewingAnnouncement.type].label }}
          </span>
          <span v-if="viewingAnnouncement.isTop" class="badge badge-top">📌 置顶</span>
          <span>📅 {{ viewingAnnouncement.publishDate }}</span>
          <span>👤 {{ viewingAnnouncement.author }}</span>
        </div>
        <div class="detail-content">
          <p v-for="(p, i) in contentParagraphs" :key="i">{{ p }}</p>
        </div>
      </div>
    </BaseModal>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useAnnouncementStore } from '@/stores/announcement'
import { AnnouncementTypeMap } from '@/types'
import type { Announcement } from '@/types'
import BaseModal from '@/components/BaseModal.vue'
import { useConfirm } from '@/composables/useConfirm'

const announcementStore = useAnnouncementStore()
const confirm = useConfirm()

const searchKeyword = ref('')
const typeFilter = ref('')
const statusFilter = ref('')
const currentPage = ref(1)
const pageSize = 6

const formModalVisible = ref(false)
const detailModalVisible = ref(false)
const isEdit = ref(false)
const viewingAnnouncement = ref<Announcement | null>(null)
const editingId = ref('')

const defaultForm = {
  title: '',
  type: '' as Announcement['type'] | '',
  content: '',
  publishDate: '',
  author: '',
  isTop: false,
  status: 'published' as Announcement['status']
}

const form = reactive({ ...defaultForm })

const filteredAnnouncements = computed(() => {
  let list = announcementStore.sortedAnnouncements
  if (searchKeyword.value) {
    const kw = searchKeyword.value.toLowerCase()
    list = list.filter(a =>
      a.title.toLowerCase().includes(kw) ||
      a.content.toLowerCase().includes(kw)
    )
  }
  if (typeFilter.value) {
    list = list.filter(a => a.type === typeFilter.value)
  }
  if (statusFilter.value) {
    list = list.filter(a => a.status === statusFilter.value)
  }
  return list
})

const totalPages = computed(() => Math.max(1, Math.ceil(filteredAnnouncements.value.length / pageSize)))
const pageNumbers = computed(() => {
  const pages: number[] = []
  for (let i = 1; i <= totalPages.value; i++) pages.push(i)
  return pages
})

const pagedAnnouncements = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return filteredAnnouncements.value.slice(start, start + pageSize)
})

const contentParagraphs = computed(() => {
  if (!viewingAnnouncement.value) return []
  return viewingAnnouncement.value.content.split('\n').filter(p => p.trim())
})

function resetForm() {
  Object.assign(form, defaultForm)
  form.publishDate = new Date().toISOString().split('T')[0]
  form.author = '物业管理处'
}

function openAddModal() {
  isEdit.value = false
  editingId.value = ''
  resetForm()
  formModalVisible.value = true
}

function openEditModal(ann: Announcement) {
  isEdit.value = true
  editingId.value = ann.id
  Object.assign(form, {
    title: ann.title,
    type: ann.type,
    content: ann.content,
    publishDate: ann.publishDate,
    author: ann.author,
    isTop: ann.isTop,
    status: ann.status
  })
  formModalVisible.value = true
}

function submitForm() {
  if (!form.title || !form.type || !form.content || !form.author) {
    confirm.warning('请填写所有必填项', '表单校验失败')
    return
  }
  const data = {
    title: form.title,
    type: form.type as Announcement['type'],
    content: form.content,
    publishDate: form.publishDate || new Date().toISOString().split('T')[0],
    author: form.author,
    isTop: form.isTop,
    status: form.status
  }
  if (isEdit.value) {
    announcementStore.updateAnnouncement(editingId.value, data)
  } else {
    announcementStore.addAnnouncement(data)
  }
  formModalVisible.value = false
}

function toggleTop(ann: Announcement) {
  announcementStore.toggleTop(ann.id)
}

async function openDeleteConfirm(ann: Announcement) {
  const result = await confirm.dangerConfirm(
    `确定要删除公告「${ann.title}」吗？\n此操作不可撤销。`,
    '删除公告确认'
  )
  if (result) {
    announcementStore.deleteAnnouncement(ann.id)
  }
}

function openDetail(ann: Announcement) {
  viewingAnnouncement.value = ann
  detailModalVisible.value = true
}
</script>

<style scoped>
.header-actions {
  display: flex;
  gap: 8px;
}

.announcement-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
  gap: 18px;
  margin-bottom: 8px;
}

.announcement-card {
  background: white;
  border: 1px solid var(--warm-border);
  border-radius: var(--radius-lg);
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: var(--transition);
  cursor: default;
  position: relative;
}

.announcement-card.is-top {
  border: 2px solid var(--brick-warm);
  background: linear-gradient(135deg, #FFFAF0 0%, #FFF3E0 100%);
  box-shadow: var(--shadow-md);
}

.announcement-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-lg);
}

.card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
}

.card-tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  align-items: center;
}

.badge-draft {
  background: rgba(158, 158, 158, 0.2);
  color: #616161;
}

.publish-date {
  font-size: 12px;
  color: var(--warm-text-muted);
}

.card-title {
  font-size: 17px;
  font-weight: 600;
  color: var(--warm-text);
  line-height: 1.5;
  cursor: pointer;
  transition: var(--transition);
}

.card-title:hover {
  color: var(--brick-primary);
}

.card-content {
  font-size: 14px;
  color: var(--warm-text-light);
  line-height: 1.7;
  flex: 1;
}

.card-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  padding-top: 12px;
  border-top: 1px dashed var(--warm-border);
}

.author-info {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--warm-text-light);
  font-size: 13px;
}

.author-avatar {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--brick-light), var(--brick-accent));
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
}

.card-actions {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.checkbox-label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-weight: 500;
  color: var(--warm-text);
}

.checkbox-label input {
  width: 18px;
  height: 18px;
  accent-color: var(--brick-primary);
}

.announcement-detail {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.detail-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 14px;
  padding-bottom: 16px;
  border-bottom: 1px dashed var(--warm-border);
  align-items: center;
  font-size: 13px;
  color: var(--warm-text-muted);
}

.detail-content {
  font-size: 15px;
  line-height: 2;
  color: var(--warm-text);
}

.detail-content p {
  margin-bottom: 12px;
  text-indent: 2em;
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
  .announcement-grid {
    grid-template-columns: 1fr;
  }
}
</style>
