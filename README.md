# G3 English - MVP 英语学习应用

一个专为三年级学生设计的英语学习应用，采用 Next.js + TypeScript + TailwindCSS 构建。

## 功能特性

### 🎯 核心功能
- **多单元学习**: Unit 0-7，涵盖字母、单词、短语、对话
- **智能听写**: 基于 TTS 的单词听写练习，支持相似度评分
- **错题管理**: 自动收集错题，支持专项练习
- **SRS 复习**: 基于间隔重复算法的每日复习系统
- **闯关挑战**: 单元综合测试，80% 过关标准
- **家长看板**: 学习进度报告和数据分析

### 🎨 界面设计
- **移动端优先**: 响应式设计，完美适配手机和平板
- **微信绿主题**: 使用 TailwindCSS emerald 色彩方案
- **中英切换**: 默认中文界面，支持语言切换
- **卡片式布局**: 简洁现代的 UI 设计

### 💾 数据存储
- **本地存储**: 所有数据保存在浏览器 localStorage
- **隐私保护**: 无需云端存储，数据完全本地化
- **离线可用**: 支持离线学习，无需网络连接

## 技术栈

- **框架**: Next.js 16 (App Router)
- **语言**: TypeScript
- **样式**: TailwindCSS 4
- **语音**: 浏览器 SpeechSynthesis API
- **存储**: localStorage
- **状态管理**: React Context

## 快速开始

### 环境要求
- Node.js 18+ 
- npm 或 yarn

### 安装依赖
```bash
npm install
# 或
yarn install
```

### 启动开发服务器
```bash
npm run dev
# 或
yarn dev
```

应用将在 [http://localhost:3001](http://localhost:3001) 启动

### 构建生产版本
```bash
npm run build
npm start
```

## 项目结构

```
app/
├── components/           # 组件目录
│   ├── learn/           # 学习相关组件
│   │   ├── OverviewPanel.tsx      # 总览面板
│   │   ├── LettersPanel.tsx       # 字母学习
│   │   ├── WordsPanel.tsx         # 单词听写
│   │   ├── PhrasesPanel.tsx       # 短语练习
│   │   ├── DialoguesPanel.tsx     # 对话练习
│   │   ├── MistakesPanel.tsx      # 错题集
│   │   ├── DailyReviewPanel.tsx   # 每日复习
│   │   ├── ChallengePanel.tsx     # 闯关挑战
│   │   └── ParentDashboard.tsx    # 家长看板
│   ├── UnitSelector.tsx           # 单元选择器
│   └── MainNavigation.tsx         # 主导航
├── contexts/            # React Context
│   └── LanguageContext.tsx        # 语言切换上下文
├── data/                # 数据文件
│   └── units.ts         # 单元数据
├── utils/               # 工具函数
│   ├── storage.ts       # localStorage 管理
│   ├── tts.ts          # 语音合成
│   └── levenshtein.ts   # 相似度计算
├── types/               # 类型定义
│   └── index.ts         # 核心类型
├── page.tsx            # 首页
└── learn/page.tsx      # 学习页面
```

## 核心功能说明

### 1. 单元学习系统
- **Unit 0**: 26个字母 + 自然拼读规则
- **Unit 1-7**: 单词、短语、对话学习
- 支持单元间切换，进度本地保存

### 2. 智能听写系统
- 基于浏览器 TTS 的单词发音
- Levenshtein 距离算法计算相似度
- 支持大小写和空格容错
- 85% 相似度阈值判定正确

### 3. SRS 复习算法
- 5个复习盒子：今天/明天/3天/7天/14天
- 答对进入下一盒，答错回到盒0
- 自动筛选今日到期项目

### 4. 错题管理系统
- 自动收集所有错误答案
- 支持按类型筛选（单词/字母/短语/对话）
- 错题练习模式双倍积分奖励

### 5. 家长看板
- 学习时长和正确率统计
- 薄弱项分析和改进建议
- 下周学习目标设定
- 支持打印学习报告

## 数据存储约定

所有数据使用 localStorage 存储，键名约定：

- `g3-selected-unit`: 当前选择的单元ID
- `g3-mistakes`: 错题记录数组
- `g3-srs`: SRS 复习项目数据
- `g3-user-progress`: 用户学习进度
- `g3-language`: 界面语言设置

## 开发说明

### 添加新单元
在 `app/data/units.ts` 中添加新的单元数据：

```typescript
const unitX: Unit = {
  id: X,
  title: "Unit X 标题",
  words: [...],
  phrases: [...],
  dialogues: [...]
};
```

### 自定义主题
修改 `tailwind.config.js` 中的颜色配置：

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // 自定义主色调
      }
    }
  }
}
```

### 添加新功能
1. 在 `app/types/index.ts` 中定义类型
2. 在 `app/utils/` 中添加工具函数
3. 在 `app/components/` 中创建组件
4. 在 `app/learn/page.tsx` 中集成

## 浏览器兼容性

- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+

需要支持：
- ES6+ 语法
- localStorage API
- SpeechSynthesis API
- CSS Grid 和 Flexbox

## 许可证

MIT License

## 贡献指南

欢迎提交 Issue 和 Pull Request！

## 更新日志

### v0.1.0 (2024-01-XX)
- 初始版本发布
- 完成核心学习功能
- 实现 SRS 复习系统
- 添加家长看板功能
