# 🏡 温馨家园 - 物业管理系统

> 一个基于 Vue 3 + Vite + TypeScript + Pinia 构建的现代化物业管理系统，采用红砖暖色主题设计，温馨社区风格，功能完整，界面友好。

---

## ✨ 功能特性

### 🏠 首页概览
- **数据统计卡片**：业主总数、收费总额、未缴账单、管理面积等核心指标一目了然
- **账单状态汇总**：已缴费 / 待缴费 / 已逾期 数量统计与金额分布
- **近期账单**：快速查看最新账单记录
- **社区公告**：置顶公告优先展示，最新动态随时掌握
- **业主速览**：快速浏览已入住业主信息

### 👥 业主管理
- **业主信息档案**：姓名、电话、房号、楼栋、面积、入住日期等完整信息
- **增删改查**：支持业主的新增、编辑、删除、状态切换（居住中/已搬出）
- **多维度筛选**：按楼栋、状态筛选，支持姓名/房号/电话模糊搜索
- **分页展示**：大数据量下流畅分页浏览

### 💳 缴费账单管理
- **多费用类型**：物业费、水费、电费、燃气费、停车费、其他费用
- **账单生命周期**：待缴费 → 已缴费 / 已逾期 完整状态流转
- **快捷操作**：一键标记已缴费、撤销缴费、生成新账单
- **金额汇总**：已收金额、待收金额、逾期金额、总账单金额实时统计
- **筛选查询**：按状态、费用类型、账期月份、业主信息多维度检索
- **关联业主**：创建账单时自动关联业主信息与房号

### 📢 公告发布管理
- **多种公告类型**：通知、社区活动、维护通知、紧急通知、其他
- **发布流程**：支持立即发布 / 存为草稿 两种模式
- **置顶功能**：重要公告可设置置顶优先展示
- **富文本内容**：支持多行文本，段落清晰排版美观
- **卡片式布局**：温馨卡片式设计，列表预览 + 详情弹窗双模式
- **草稿管理**：未发布内容可随时编辑后发布

---

## 🎨 设计特色

### 红砖暖色主题
- **主色调**：经典红砖色系（#B22222 → #D4613C → #E2725B），温暖沉稳
- **背景色**：暖米色（#FDF5E6 → #FFF8DC）渐变，营造社区温馨感
- **点缀色**：红砖色强调按钮、边框、状态标签，视觉层次分明

### 温馨社区风格
- 🏠 房屋、社区相关 Emoji 图标增强亲切感
- 圆角卡片设计 + 柔和阴影，视觉舒适不生硬
- 渐变侧边栏，层次分明
- 悬停微动效，交互细腻流畅
- 响应式布局，适配桌面与移动端

---

## 🛠️ 技术栈

| 技术 | 版本 | 说明 |
|------|------|------|
| **Vue** | 3.5.x | 渐进式前端框架，Composition API |
| **TypeScript** | 5.6.x | 类型安全，提升开发体验 |
| **Vite** | 5.4.x | 下一代前端构建工具，极速 HMR |
| **Pinia** | 2.2.x | Vue 官方推荐状态管理 |
| **Vue Router** | 4.4.x | 官方路由管理 |
| **vue-tsc** | 2.1.x | 类型检查工具 |

---

## 📁 项目结构

```
pro-31/
├── src/
│   ├── assets/                 # 静态资源目录
│   ├── components/             # 通用组件
│   │   └── BaseModal.vue       # 通用弹窗/模态框组件
│   ├── layouts/                # 布局组件
│   │   └── DefaultLayout.vue   # 主布局（侧边栏+顶栏+内容区）
│   ├── router/                 # 路由配置
│   │   └── index.ts
│   ├── stores/                 # Pinia 状态管理
│   │   ├── owner.ts            # 业主数据 Store
│   │   ├── bill.ts             # 账单数据 Store
│   │   └── announcement.ts     # 公告数据 Store
│   ├── styles/                 # 全局样式
│   │   └── theme.css           # 红砖暖色主题 + 通用样式
│   ├── types/                  # TypeScript 类型定义
│   │   └── index.ts            # 核心类型 + 枚举映射
│   ├── views/                  # 页面视图
│   │   ├── Dashboard.vue       # 🏠 首页概览
│   │   ├── OwnerList.vue       # 👥 业主管理
│   │   ├── BillList.vue        # 💳 缴费账单
│   │   └── AnnouncementList.vue # 📢 公告管理
│   ├── App.vue                 # 根组件
│   ├── env.d.ts                # 类型声明（.vue 模块）
│   └── main.ts                 # 应用入口
├── index.html                  # HTML 入口模板
├── package.json                # 依赖与脚本
├── tsconfig.json               # TypeScript 配置
├── tsconfig.node.json          # Node 环境 TS 配置
├── vite.config.ts              # Vite 配置（含路径别名）
└── README.md                   # 项目文档（当前文件）
```

---

## 🚀 快速开始

### 环境要求
- **Node.js** >= 18.0.0（推荐 v20+，已兼容 v26）
- **npm** >= 9.0.0 或 **pnpm** / **yarn**

### 安装依赖

```bash
# 使用 npm
npm install

# 或使用 pnpm（推荐，速度更快）
pnpm install

# 或使用 yarn
yarn install
```

### 启动开发服务器

```bash
npm run dev
```

启动完成后，访问 [http://localhost:3000](http://localhost:3000) 即可打开系统。

### 生产环境构建

```bash
npm run build
```

构建产物输出到 `dist/` 目录，可直接部署到 Nginx 等静态服务器。

### 预览生产构建

```bash
npm run preview
```

本地预览打包后的生产版本。

---

## 📱 页面说明

### 1. 首页概览 (`/dashboard`)
核心数据大盘，包含 4 个统计卡片、账单状态汇总、近期账单表格、社区公告、业主信息速览。

### 2. 业主管理 (`/owners`)
- **新增业主**：填写姓名、电话、楼栋、房号、面积、入住日期等信息
- **编辑业主**：修改已有业主的任意信息
- **状态切换**：一键切换"居住中/已搬出"状态
- **删除业主**：带二次确认的删除操作
- **搜索筛选**：姓名/房号/电话模糊搜索 + 状态 + 楼栋筛选

### 3. 缴费账单 (`/bills`)
- **顶部汇总卡片**：4 类金额（已收、待收、逾期、总额）实时统计
- **生成账单**：选择业主、费用类型、金额、账期、截止日期
- **标记已缴**：一键标记账单为已缴费并自动记录缴费日期
- **撤销缴费**：可将已缴费记录恢复为待缴费状态
- **编辑/删除**：账单信息的完整 CRUD 操作
- **多维筛选**：状态 / 费用类型 / 账期月份 / 业主信息

### 4. 公告管理 (`/announcements`)
- **卡片式列表**：视觉友好的卡片展示，置顶公告高亮边框
- **发布公告**：标题、类型、内容、发布人、发布日期、是否置顶
- **草稿模式**：未确定的公告可先保存为草稿
- **置顶/取消置顶**：一键切换
- **详情弹窗**：段落清晰的详情阅读界面
- **搜索筛选**：标题/内容关键词搜索 + 类型 + 状态筛选

---

## 🧩 数据模型

### 业主 (Owner)
```typescript
interface Owner {
  id: string
  name: string           // 业主姓名
  phone: string          // 联系电话
  roomNumber: string     // 房号 如 A-101
  building: string       // 楼栋 如 1号楼
  area: number           // 建筑面积（㎡）
  moveInDate: string     // 入住日期 YYYY-MM-DD
  status: 'active' | 'inactive'  // 居住状态
  remark?: string        // 备注
}
```

### 账单 (Bill)
```typescript
interface Bill {
  id: string
  ownerId: string        // 关联业主ID
  ownerName: string      // 业主姓名（冗余方便展示）
  roomNumber: string     // 房号
  type: 'property' | 'water' | 'electricity' | 'gas' | 'parking' | 'other'
  amount: number         // 金额
  billingMonth: string   // 账期 YYYY-MM
  dueDate: string        // 截止日期
  paidDate?: string      // 缴费日期
  status: 'unpaid' | 'paid' | 'overdue'
  remark?: string
}
```

### 公告 (Announcement)
```typescript
interface Announcement {
  id: string
  title: string          // 标题
  content: string        // 正文
  type: 'notice' | 'activity' | 'maintenance' | 'emergency' | 'other'
  publishDate: string    // 发布日期
  author: string         // 发布人/部门
  isTop: boolean         // 是否置顶
  status: 'published' | 'draft'
}
```

---

## 🎯 主题定制

所有主题变量集中定义于 [theme.css](file:///Users/lilixian/工作相关/AI/ai-apps-workspace/02.work%20session/solo-0605/source%20code%20/pro-31/pro-31/src/styles/theme.css) 顶部 `:root`，修改 CSS 变量即可一键换肤：

```css
:root {
  --brick-dark: #8B2500;     /* 深红砖色 */
  --brick-primary: #B22222;  /* 主砖色 */
  --brick-light: #CD5C5C;    /* 浅砖色 */
  --brick-warm: #D4613C;     /* 暖橙色 */
  --brick-accent: #E2725B;   /* 点缀色 */
  --warm-bg: #FDF5E6;        /* 页面背景 */
  --warm-card: #FFFAF0;      /* 卡片背景 */
  --warm-border: #F5DEB3;    /* 边框色 */
  /* ...更多变量见源码 */
}
```

---

## 💡 使用指南

### 数据说明
系统内置了若干示例数据（8 位业主、8 条账单、5 条公告），方便演示。数据存储于各 Pinia Store 中，**刷新页面后重置**。实际使用可接入后端 API 替换 `stores/` 中的 mock 实现。

### 路径别名
项目已配置 `@` 别名指向 `src/` 目录，导入文件时无需写相对路径：
```typescript
import { useOwnerStore } from '@/stores/owner'  // ✅ 推荐
import { useOwnerStore } from '../stores/owner'  // ❌ 无需这样
```

### 路由扩展
新增页面只需在 [router/index.ts](file:///Users/lilixian/工作相关/AI/ai-apps-workspace/02.work%20session/solo-0605/source%20code%20/pro-31/pro-31/src/router/index.ts) 的 `children` 数组中添加路由项，同时在 [DefaultLayout.vue](file:///Users/lilixian/工作相关/AI/ai-apps-workspace/02.work%20session/solo-0605/source%20code%20/pro-31/pro-31/src/layouts/DefaultLayout.vue) 的 `menuItems` 中添加菜单项即可。

---

## 🤝 扩展建议

- **持久化存储**：集成 `pinia-plugin-persistedstate`，将数据存入 localStorage
- **后端对接**：为每个 Store 中的 action 替换为 `axios` API 调用
- **权限控制**：基于路由守卫 + 角色配置，实现菜单/按钮级权限
- **数据导出**：集成 `xlsx` 或 `jsPDF`，支持账单、业主信息导出 Excel/PDF
- **图表可视化**：集成 ECharts 展示收费趋势、入住率分析等图表
- **消息推送**：接入 WebSocket 实现公告实时推送

---

## 📝 License

MIT © 2024 温馨家园物业管理系统

---

> **用心服务，温暖每一家** 🏠❤️
