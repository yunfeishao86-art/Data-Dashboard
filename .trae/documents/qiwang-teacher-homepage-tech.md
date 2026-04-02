## 1. 架构设计

```mermaid
graph TD
  A[User Browser] --> B[React Frontend Application]
  B --> C[Tailwind CSS]
  B --> D[React Router]
  B --> E[State Management]

  subgraph "Frontend Layer"
    B
    C
    D
    E
  end
```

## 2. 技术描述

- **前端**: React@18 + Tailwind CSS@3 + Vite
- **初始化工具**: vite-init
- **后端**: 无（纯前端静态页面）

## 3. 路由定义

| 路由 | 用途 |
|-------|---------|
| / | 首页，显示教师后台主界面 |
| /login | 登录页面（如需要） |

## 4. 组件架构

### 4.1 核心组件结构
```
src/
├── components/
│   ├── layout/
│   │   ├── Header.jsx          # 顶部导航栏
│   │   └── Layout.jsx          # 页面布局容器
│   ├── home/
│   │   ├── WelcomeSection.jsx  # 欢迎区域
│   │   ├── Statistics.jsx      # 数据统计区
│   │   ├── FeatureCard.jsx     # 功能卡片
│   │   └── FeatureGrid.jsx     # 功能卡片区
├── pages/
│   └── Home.jsx               # 首页
├── styles/
│   └── index.css              # Tailwind CSS
└── App.jsx
```

### 4.2 组件依赖关系
```mermaid
graph TD
  A[App.jsx] --> B[Layout.jsx]
  B --> C[Header.jsx]
  B --> D[Home.jsx]
  D --> E[WelcomeSection.jsx]
  D --> F[Statistics.jsx]
  D --> G[FeatureGrid.jsx]
  G --> H[FeatureCard.jsx]
```

## 5. 状态管理

- 使用React内置的useState和useContext进行状态管理
- 页面级状态存储用户信息、统计数据等
- 无需复杂的全局状态管理

## 6. 样式设计

### 6.1 Tailwind CSS配置
```javascript
// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: '#3A7BFF',
        secondary: {
          purple: '#8B5CF6',
          orange: '#F59E0B',
          red: '#EF4444',
          green: '#10B981'
        }
      }
    }
  }
}
```

### 6.2 响应式断点
- 使用Tailwind默认断点（sm, md, lg, xl, 2xl）
- 桌面优先设计，确保在大屏幕上的最佳显示效果

## 7. 静态数据

页面使用静态JSON数据模拟：
```javascript
const statisticsData = [
  { label: '课程', value: '604', unit: '讲' },
  { label: '题目', value: '780,998', unit: '题' },
  { label: '试卷', value: '6,984', unit: '份' },
  { label: '联考测评卷', value: '2,467', unit: '份' }
];

const featureCards = [
  {
    title: '课程学习',
    description: '优质的课程资源，支持直播/双师等多种课程形式，随时随地教学',
    icon: 'document',
    color: 'blue',
    link: '去上课 >'
  },
  // ... 其他功能卡片数据
];
```

## 8. 部署说明

- 构建输出为静态文件，可部署到任意静态托管服务
- 支持CDN加速，无需服务器端环境
- 构建命令：`npm run build`