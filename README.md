<div align="center">
  <h1>🧘 至宝</h1>
  <p><strong>一款贴心的痔疮预防助手</strong></p>
  <p>定时提醒勿久坐 · 健康小常识 · 数据统计追踪</p>
  <p>
    <img src="https://img.shields.io/badge/platform-Android%20%7C%20iOS%20%7C%20Web-brightgreen" alt="Platform" />
    <img src="https://img.shields.io/badge/Expo-54-blue" alt="Expo" />
    <img src="https://img.shields.io/badge/TypeScript-5.9-blue" alt="TypeScript" />
  </p>
</div>

---

## 📱 功能

| 模块 | 说明 |
|------|------|
| ⏱ **久坐提醒定时器** | 自定义坐姿间隔，到期提醒起身活动，带动画环形进度条 |
| 🏃 **微运动建议** | 定时器到期后展示站立拉伸、提肛运动等建议 |
| 📖 **健康小常识** | 34 条高质量中文健康常识，覆盖饮食、运动、生活习惯等 6 大分类 |
| 📊 **数据统计** | 日/周视图，柱状图展示坐姿时长，智能健康建议 |
| 🔔 **通知提醒** | 到期本地推送通知，支持免打扰时段 |
| ⚙️ **个性化设置** | 坐姿间隔、提醒方式、每日目标均可自定义 |

## 🎨 设计

- **配色**：暖色调养生风格（主色 `#D4A574` 暖琥珀）
- **风格**：大圆角、柔和阴影、宽松留白
- **导航**：底部 3 Tab（主页 / 常识 / 设置）

## 🛠 技术栈

- **框架**：React Native (Expo SDK 54) + TypeScript
- **路由**：expo-router（文件系统路由）
- **动画**：react-native-reanimated + react-native-svg
- **存储**：AsyncStorage（原生）/ localStorage（Web）
- **通知**：expo-notifications
- **Web**：react-native-web

## 🚀 快速开始

### 前置要求

- Node.js >= 18
- 手机安装 **Expo Go**（扫码测试）

### 安装

```bash
# 克隆仓库
git clone https://github.com/Boundless12/zhibao.git
cd zhibao

# 安装依赖
npm install --legacy-peer-deps
```

### 运行

```bash
# 启动开发服务器
npx expo start

# 或直接运行 Web 版本
npx expo start --web
```

用 Expo Go App 扫码二维码即可在手机上运行。

## 📁 项目结构

```
zhibao/
├── app/                     # 页面路由（expo-router）
│   ├── (tabs)/             # 底部标签页
│   │   ├── index.tsx       # 主页 - 定时器
│   │   ├── tips.tsx        # 健康常识列表
│   │   └── profile.tsx     # 设置
│   ├── tips/[id].tsx       # 常识详情
│   └── statistics.tsx       # 统计数据
├── src/
│   ├── components/          # UI 组件
│   ├── hooks/              # 业务逻辑 Hooks
│   ├── services/           # 数据存储服务
│   ├── data/               # 健康常识数据
│   ├── types/              # TypeScript 类型
│   ├── constants/          # 主题、默认值
│   └── utils/              # 工具函数
├── assets/                 # 图标、图片
└── app.json                # Expo 配置
```

## 📄 许可

MIT License
