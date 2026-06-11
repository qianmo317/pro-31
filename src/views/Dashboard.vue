<template>
  <div class="dashboard">
    <div class="stats-grid">
      <div class="stat-card card stat-owners">
        <div class="stat-icon">👥</div>
        <div class="stat-info">
          <div class="stat-label">业主总数</div>
          <div class="stat-value">{{ ownerStore.owners.length }}<span class="stat-unit">户</span></div>
          <div class="stat-footer">
            <span class="up">居住中 {{ ownerStore.activeCount }} 户</span>
            <span class="muted">搬出 {{ ownerStore.inactiveCount }} 户</span>
          </div>
        </div>
      </div>

      <div class="stat-card card stat-bills">
        <div class="stat-icon">💰</div>
        <div class="stat-info">
          <div class="stat-label">收费总额</div>
          <div class="stat-value">¥{{ billStore.totalAmount.toFixed(2) }}</div>
          <div class="stat-footer">
            <span class="up">已收 ¥{{ billStore.paidAmount.toFixed(2) }}</span>
            <span class="down">待收 ¥{{ billStore.unpaidAmount.toFixed(2) }}</span>
          </div>
        </div>
      </div>

      <div class="stat-card card stat-unpaid">
        <div class="stat-icon">📋</div>
        <div class="stat-info">
          <div class="stat-label">未缴账单</div>
          <div class="stat-value">{{ billStore.unpaidCount + billStore.overdueCount }}<span class="stat-unit">单</span></div>
          <div class="stat-footer">
            <span class="warn">待缴费 {{ billStore.unpaidCount }} 单</span>
            <span class="down">逾期 {{ billStore.overdueCount }} 单</span>
          </div>
        </div>
      </div>

      <div class="stat-card card stat-area">
        <div class="stat-icon">📐</div>
        <div class="stat-info">
          <div class="stat-label">管理面积</div>
          <div class="stat-value">{{ ownerStore.totalArea.toFixed(1) }}<span class="stat-unit">㎡</span></div>
          <div class="stat-footer">
            <span class="up">已入住 {{ ownerStore.activeCount }} 户</span>
          </div>
        </div>
      </div>
    </div>

    <div class="content-grid">
      <div class="card bill-section">
        <div class="card-header">
          <h2>📊 近期账单状态</h2>
          <router-link to="/bills" class="view-all">查看全部 →</router-link>
        </div>
        <div class="card-body">
          <div class="bill-summary">
            <div class="summary-item paid">
              <div class="summary-icon">✅</div>
              <div>
                <div class="summary-value">{{ billStore.paidCount }}</div>
                <div class="summary-label">已缴费</div>
              </div>
            </div>
            <div class="summary-item unpaid">
              <div class="summary-icon">⏳</div>
              <div>
                <div class="summary-value">{{ billStore.unpaidCount }}</div>
                <div class="summary-label">待缴费</div>
              </div>
            </div>
            <div class="summary-item overdue">
              <div class="summary-icon">⚠️</div>
              <div>
                <div class="summary-value">{{ billStore.overdueCount }}</div>
                <div class="summary-label">已逾期</div>
              </div>
            </div>
          </div>
          <div class="bill-table">
            <div class="table-container">
              <table>
                <thead>
                  <tr>
                    <th>房号</th>
                    <th>业主</th>
                    <th>类型</th>
                    <th>金额</th>
                    <th>状态</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="bill in recentBills" :key="bill.id">
                    <td>{{ bill.roomNumber }}</td>
                    <td>{{ bill.ownerName }}</td>
                    <td>{{ BillTypeMap[bill.type] }}</td>
                    <td class="amount">¥{{ bill.amount.toFixed(2) }}</td>
                    <td>
                      <span :class="BillStatusMap[bill.status].class">
                        {{ BillStatusMap[bill.status].label }}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <div class="card announcement-section">
        <div class="card-header">
          <h2>📢 社区公告</h2>
          <router-link to="/announcements" class="view-all">查看全部 →</router-link>
        </div>
        <div class="card-body">
          <div class="announcement-list">
            <div
              v-for="ann in recentAnnouncements"
              :key="ann.id"
              class="announcement-item"
            >
              <div class="ann-header">
                <span :class="AnnouncementTypeMap[ann.type].class" class="ann-tag">
                  {{ AnnouncementTypeMap[ann.type].label }}
                </span>
                <span v-if="ann.isTop" class="badge badge-top">置顶</span>
                <span class="ann-date">{{ ann.publishDate }}</span>
              </div>
              <h4 class="ann-title">{{ ann.title }}</h4>
              <p class="ann-preview">{{ ann.content.substring(0, 80) }}...</p>
            </div>
            <div v-if="recentAnnouncements.length === 0" class="empty-state">
              <div class="icon">📭</div>
              <div class="text">暂无公告</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="card owner-section">
      <div class="card-header">
        <h2>🏘️ 业主信息速览</h2>
        <router-link to="/owners" class="view-all">查看全部 →</router-link>
      </div>
      <div class="card-body">
        <div class="owner-grid">
          <div v-for="owner in recentOwners" :key="owner.id" class="owner-card">
            <div class="owner-avatar">{{ owner.name.charAt(0) }}</div>
            <div class="owner-info">
              <div class="owner-name">
                {{ owner.name }}
                <span :class="OwnerStatusMap[owner.status].class">{{ OwnerStatusMap[owner.status].label }}</span>
              </div>
              <div class="owner-room">🏠 {{ owner.roomNumber }} · {{ owner.building }}</div>
              <div class="owner-contact">📱 {{ owner.phone }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useOwnerStore } from '@/stores/owner'
import { useBillStore } from '@/stores/bill'
import { useAnnouncementStore } from '@/stores/announcement'
import { BillTypeMap, BillStatusMap, AnnouncementTypeMap, OwnerStatusMap } from '@/types'

const ownerStore = useOwnerStore()
const billStore = useBillStore()
const announcementStore = useAnnouncementStore()

const recentBills = computed(() => billStore.bills.slice(0, 5))
const recentAnnouncements = computed(() => announcementStore.sortedAnnouncements.slice(0, 4))
const recentOwners = computed(() => ownerStore.owners.filter(o => o.status === 'active').slice(0, 6))
</script>

<style scoped>
.dashboard {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 20px;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 22px;
  position: relative;
  overflow: hidden;
}

.stat-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 4px;
  height: 100%;
  border-radius: var(--radius-lg) 0 0 var(--radius-lg);
}

.stat-owners::before { background: linear-gradient(180deg, #4CAF50, #81C784); }
.stat-bills::before { background: linear-gradient(180deg, var(--brick-primary), var(--brick-warm)); }
.stat-unpaid::before { background: linear-gradient(180deg, #FF9800, #FFB74D); }
.stat-area::before { background: linear-gradient(180deg, #2196F3, #64B5F6); }

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  flex-shrink: 0;
}

.stat-owners .stat-icon { background: rgba(76, 175, 80, 0.15); }
.stat-bills .stat-icon { background: rgba(178, 34, 34, 0.12); }
.stat-unpaid .stat-icon { background: rgba(255, 152, 0, 0.15); }
.stat-area .stat-icon { background: rgba(33, 150, 243, 0.15); }

.stat-info {
  flex: 1;
  min-width: 0;
}

.stat-label {
  font-size: 13px;
  color: var(--warm-text-muted);
  margin-bottom: 4px;
}

.stat-value {
  font-size: 28px;
  font-weight: 700;
  color: var(--brick-dark);
  line-height: 1.2;
}

.stat-unit {
  font-size: 14px;
  font-weight: 500;
  color: var(--warm-text-light);
  margin-left: 4px;
}

.stat-footer {
  display: flex;
  gap: 14px;
  margin-top: 8px;
  font-size: 12px;
  flex-wrap: wrap;
}

.stat-footer .up { color: var(--success); }
.stat-footer .down { color: var(--danger); }
.stat-footer .warn { color: var(--warning); }
.stat-footer .muted { color: var(--warm-text-muted); }

.content-grid {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 20px;
}

.view-all {
  font-size: 13px;
  color: var(--brick-primary);
  font-weight: 500;
}

.view-all:hover {
  color: var(--brick-dark);
}

.bill-summary {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 20px;
}

.summary-item {
  padding: 16px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  gap: 12px;
}

.summary-item.paid { background: rgba(76, 175, 80, 0.1); }
.summary-item.unpaid { background: rgba(255, 152, 0, 0.1); }
.summary-item.overdue { background: rgba(244, 67, 54, 0.1); }

.summary-icon {
  font-size: 26px;
  flex-shrink: 0;
}

.summary-value {
  font-size: 24px;
  font-weight: 700;
  color: var(--warm-text);
}

.summary-label {
  font-size: 12px;
  color: var(--warm-text-muted);
}

.amount {
  font-weight: 600;
  color: var(--brick-primary);
}

.announcement-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.announcement-item {
  padding: 14px;
  background: var(--warm-bg);
  border-radius: var(--radius-md);
  border-left: 3px solid var(--brick-accent);
  transition: var(--transition);
  cursor: pointer;
}

.announcement-item:hover {
  background: #FFF3E0;
  transform: translateX(2px);
}

.ann-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  flex-wrap: wrap;
}

.ann-date {
  margin-left: auto;
  font-size: 12px;
  color: var(--warm-text-muted);
}

.ann-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--warm-text);
  margin-bottom: 6px;
  line-height: 1.4;
}

.ann-preview {
  font-size: 13px;
  color: var(--warm-text-light);
  line-height: 1.6;
}

.ann-tag {
  margin-right: 4px;
}

.owner-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 16px;
}

.owner-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px;
  background: var(--warm-bg);
  border-radius: var(--radius-md);
  transition: var(--transition);
}

.owner-card:hover {
  background: #FFF3E0;
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.owner-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--brick-light), var(--brick-accent));
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: 600;
  flex-shrink: 0;
}

.owner-info {
  flex: 1;
  min-width: 0;
}

.owner-name {
  font-size: 15px;
  font-weight: 600;
  color: var(--warm-text);
  margin-bottom: 4px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.owner-room {
  font-size: 13px;
  color: var(--warm-text-light);
  margin-bottom: 2px;
}

.owner-contact {
  font-size: 13px;
  color: var(--warm-text-muted);
}

@media (max-width: 992px) {
  .content-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 576px) {
  .bill-summary {
    grid-template-columns: 1fr;
  }
  .stat-footer {
    flex-direction: column;
    gap: 4px;
  }
}
</style>
