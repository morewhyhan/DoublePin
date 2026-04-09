# 双拼练习

> 一个简洁高效的双拼输入法练习网站，帮助你快速掌握双拼输入。

---

## ✨ 特性

- **🎯 即开即用** - 无需登录注册，打开网站即可练习
- **📝 多种练习模式** - 单字、词组、文章练习
- **🔄 多方案支持** - 小鹤双拼、微软双拼、自然码、拼音加加等
- **📊 实时统计** - WPM（每分钟字数）、准确率、错误分析
- **🧠 智能错误分析** - 自动追踪声母/韵母错误模式
- **🤖 AI 定制练习** - 根据错误数据生成针对性练习内容
- **💾 本地存储** - 练习记录保存在浏览器本地

---

## 🛠️ 技术栈

| 技术 | 版本 | 作用 |
|------|------|------|
| Next.js | 14.2.5 | React 框架，支持 SSR、App Router |
| Hono | 4.6.2 | 后端 API 框架 |
| React Query | 5.56.2 | 数据管理库 |
| TypeScript | 5 | 类型安全 |
| shadcn/ui | - | UI 组件库 |
| Tailwind CSS | 4.2.2 | 样式框架 |
| Anthropic Claude API | - | AI 内容生成 |

---

## 📦 快速开始

```bash
# 克隆项目
git clone https://github.com/your-username/shuangpin-practice.git
cd shuangpin-practice

# 安装依赖
npm install

# 配置环境变量（可选，用于 AI 生成功能）
cp .env.example .env.local
# 编辑 .env.local，填入你的 Anthropic API Key

# 启动开发服务器
npm run dev
```

访问 `http://localhost:3000`

---

## 📂 项目结构

```
shuangpin-practice/
├── app/                    # 前端页面
│   ├── page.tsx           # 主练习页面
│   └── layout.tsx         # 布局
├── components/            # 可复用组件
│   ├── error-analysis/    # 错误分析面板
│   ├── ai-practice/       # AI 练习生成器
│   ├── history-panel/     # 历史记录面板
│   └── ui/                # 基础 UI 组件
├── hooks/                 # 自定义 Hook
│   ├── use-practice.ts    # 练习状态管理
│   ├── use-errors.ts      # 错误管理
│   ├── use-ai-generate.ts # AI 生成
│   └── use-content.ts     # 内容获取
├── lib/                   # 工具库
│   ├── schemes/           # 双拼方案配置
│   ├── practice/          # 练习引擎
│   ├── content/           # 练习内容
│   └── pinyin-converter.ts # 拼音转换
├── server/               # 后端 API
│   └── api/
│       ├── routes/        # API 路由
│       ├── error.ts       # 错误处理
│       └── index.ts       # API 入口
└── docs/                 # 文档
    └── design.md         # 设计文档
```

---

## 🎮 使用说明

### 练习模式

1. **单字练习** - 按使用频率排列的常用字
2. **词组练习** - 常用词组和成语
3. **文章练习** - 古诗词、散文片段
4. **AI 定制** - 根据你的弱点生成专属练习

### 双拼方案

- **小鹤双拼**（默认）- 最流行的双拼方案之一
- **微软双拼** - Windows 系统内置方案
- **自然码** - 经典双拼方案
- **拼音加加** - 拼音加加输入法方案

### 键盘操作

- **字母键** - 输入对应的双拼键位
- **空格键** - 输入空格
- **ESC** - 重置当前练习

---

## 🤖 AI 功能

项目集成了 Anthropic Claude API，可根据你的练习数据生成定制化练习内容：

1. 完成几次练习后，系统会分析你的薄弱声母和韵母
2. 点击顶部「AI 练习」按钮
3. AI 会生成针对你弱点的专属练习内容

**注意**：需要配置 `ANTHROPIC_API_KEY` 环境变量才能使用 AI 功能。

---

## 📊 错误分析

系统会自动追踪你的错误模式：

- **声母错误统计** - 哪些声母经常输错
- **韵母错误统计** - 哪些韵母容易混淆
- **趋势分析** - 查看你的进步情况
- **练习建议** - 系统会给出针对性的练习建议

点击顶部「弱点分析」按钮查看详细报告。

---

## 📝 开发规范

本项目遵循 [Ignite](https://github.com/morewhyhan/Ignite) 开发规范：

- **RPC 是主要方式**：使用 Hono 的 RPC 特性调用 API
- **类型安全是核心**：使用 TypeScript 自动推导请求和响应类型
- **自定义 Hook 是推荐**：在自定义 Hook 中封装 RPC 和 React Query
- **错误处理是必须**：统一的错误处理函数

---

## 🚀 构建与部署

```bash
# 构建生产版本
npm run build

# 启动生产服务器
npm start
```

### 环境变量

生产环境需要配置以下环境变量：

```bash
# Anthropic Claude API Key（可选）
ANTHROPIC_API_KEY=your_api_key_here

# 应用 URL（可选）
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

---

## 📄 许可证

MIT License

---

**开始练习 → 访问 `http://localhost:3000`**
