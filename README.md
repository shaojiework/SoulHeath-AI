# SoulHealth AI

## 项目简介

SoulHealth AI 是一个基于 Vue 3 和 Element Plus 开发的心理健康管理系统，集成了AI会话、情绪分析、咨询管理、知识文章等功能，旨在为用户提供全方位的心理健康服务。

## 技术栈

- **前端框架**: Vue 3.5.29
- **UI 库**: Element Plus 2.13.5
- **状态管理**: Pinia 3.0.4
- **路由**: Vue Router 5.0.3
- **构建工具**: Vite 7.3.1
- **图表库**: ECharts 6.0.0
- **HTTP 客户端**: Axios 1.13.6
- **日期处理**: Dayjs 1.11.20
- **富文本编辑器**: Quill
- **CSS 预处理器**: Sass

## 功能特性

### 后台功能
- **数据分析**: 情绪趋势分析、系统概览统计
- **知识文章**: 心理健康相关文章管理
- **咨询管理**: 会话管理和记录
- **情感分析**: 用户情绪分析和评估
- **用户认证**: 登录和权限管理

### 前台功能
- **首页**: 系统介绍和功能导航
- **情绪日记**: 记录和管理个人情绪状态
- **知识文章**: 浏览心理健康相关文章
- **在线咨询**: 与AI进行心理健康咨询
- **用户认证**: 登录和注册功能

## 项目结构

```
src/
├── api/               # API 接口定义
│   ├── admin.js       # 后台 API
│   └── frontend.js    # 前台 API
├── assets/            # 静态资源
│   └── images/        # 图片资源
├── components/        # 通用组件
├── config/            # 配置文件
├── router/            # 路由配置
├── stores/            # Pinia 状态管理
├── styles/            # 全局样式
├── utils/             # 工具函数
├── views/             # 页面组件
│   ├── AuthLayout.vue/  # 后台布局
│   │   ├── components/   # 后台相关组件
│   │   └── index.vue     # 后台布局主文件
│   ├── FrontendConsultation/  # 前台咨询
│   │   ├── components/         # 咨询相关组件
│   │   └── index.vue           # 前台咨询页面
│   ├── FrontendEmotionDiary/   # 前台情绪日记
│   │   └── index.vue           # 前台情绪日记页面
│   ├── FrontendKnowledge/      # 前台知识文章
│   │   ├── components/         # 知识文章相关组件
│   │   └── index.vue           # 前台知识文章页面
│   ├── FrontendLayout/         # 前台布局
│   │   └── index.vue           # 前台布局主文件
│   ├── backendLayout/          # 后台布局
│   │   ├── components/         # 后台布局相关组件
│   │   └── index.vue           # 后台布局主文件
│   ├── consultation/           # 后台咨询管理
│   │   └── index.vue           # 后台咨询管理页面
│   ├── dashboard/              # 后台数据分析
│   │   └── index.vue           # 后台数据分析页面
│   ├── emotion/                # 后台情感分析
│   │   └── index.vue           # 后台情感分析页面
│   ├── home/                   # 前台首页
│   │   └── index.vue           # 前台首页页面
│   └── knowledge/              # 后台知识文章管理
│       └── index.vue           # 后台知识文章管理页面
├── App.vue            # 根组件
└── main.js            # 入口文件
```

## 安装说明

### 前置要求

- Node.js ^20.19.0 || >=22.12.0
- pnpm 10.0+

### 安装步骤

1. 克隆项目

```bash
git clone <项目地址>
cd SoulHealth-AI
```

2. 安装依赖

```bash
pnpm install
```

3. 启动开发服务器

```bash
pnpm run dev
```

4. 构建生产版本

```bash
pnpm run build
```

5. 预览生产构建

```bash
pnpm run preview
```

## 开发命令

- `pnpm run dev`: 启动开发服务器
- `pnpm run build`: 构建生产版本
- `pnpm run preview`: 预览生产构建
- `pnpm run lint`: 运行代码检查和修复
- `pnpm run format`: 格式化代码

## 注意事项

- 项目使用了 Element Plus 的全局注册，确保所有组件和图标都能正常使用
- 图表功能依赖 ECharts，确保相关数据接口返回正确格式的数据
- 项目使用了 Sass 预处理器，确保样式文件正确编写

## 许可证

MIT
