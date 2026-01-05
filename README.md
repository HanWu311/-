# 🏯 大明皇帝 AI

<div align="center">

**跨越时空，与大明皇帝对话**

一个沉浸式的大明朝风格 AI 聊天应用，让你体验向皇帝上奏、与皇帝对话的感觉。

[React](https://react.dev/) · [Vite](https://vitejs.dev/) · [Tailwind CSS](https://tailwindcss.com/) · [Dify AI](https://dify.ai/)

</div>

---

## ✨ 功能特色

### 🎭 角色扮演对话
- 与大明皇帝进行沉浸式对话体验
- AI 根据对话内容扮演皇帝角色，以皇帝口吻回应
- 支持多轮对话，保持对话上下文

### 🖼️ 动态皇帝画像
- 根据皇帝心情自动切换头像表情
- 四种心情状态：
  - 🕊️ **圣躬安和** (calm) - 平和状态
  - 😊 **龙颜大悦** (happy) - 高兴状态
  - 😠 **天威震怒** (angry) - 愤怒状态
  - 😔 **圣心忧虑** (sad) - 忧虑状态

### 📜 三栏式布局
- **奏对**（左）：与皇帝的对话区域
- **皇帝画像**（中）：动态显示皇帝状态
- **奏章**（右）：动态更新的朝廷信息

### 🎨 大明朝风格设计
- 传统宫廷配色：金色 (#D4AF37) + 朱红 (#2A0808)
- 书法字体与古典装饰元素
- 精美的光影效果和边框装饰

---

## 🚀 快速开始

### 环境要求

- Node.js >= 18.0.0
- npm 或 yarn 或 pnpm

### 安装步骤

1. **克隆仓库**
```bash
git clone https://github.com/HanWu311/ming-emperor-ai.git
cd ming-emperor-ai
```

2. **安装依赖**
```bash
npm install
```

3. **配置环境变量**

复制 `.env.example` 为 `.env`：
```bash
cp .env.example .env
```

在 `.env` 文件中配置你的 Dify API Key：
```env
VITE_DIFY_API_KEY=你的_Dify_API_Key
```

> 💡 **获取 Dify API Key**：
> - 访问 [Dify AI](https://dify.ai/)
> - 注册账号并创建应用
> - 在应用设置中获取 API Key

4. **启动开发服务器**
```bash
npm run dev
```

应用将在 `http://localhost:8080` 启动。

---

## 📦 项目结构

```
ming-emperor-ai/
├── public/                 # 静态资源
│   ├── calm.png           # 平和头像
│   ├── happy.png          # 高兴头像
│   ├── angry.jpg          # 愤怒头像
│   └── sad.png            # 忧虑头像
├── src/
│   ├── App.jsx            # 主应用组件
│   ├── main.jsx           # 应用入口
│   └── App.css            # 样式文件
├── .env.example           # 环境变量模板
├── index.html             # HTML 模板
├── package.json           # 项目配置
└── vite.config.js         # Vite 配置
```

---

## 🛠️ 技术栈

- **前端框架**：React 19.2.0
- **构建工具**：Vite 7.2.4
- **样式方案**：Tailwind CSS 3.4.17
- **图标库**：Lucide React
- **AI 集成**：Dify AI API

---

## 📝 可用脚本

```bash
# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview

# 运行代码检查
npm run lint
```

---

## 🎯 API 数据格式

应用期望从 Dify API 接收以下 JSON 格式的响应：

```json
{
  "result": {
    "zhu_chat": "皇帝的回复内容",
    "zhu_x": "奏章内容（可选）",
    "instruction": "心情状态 (calm/happy/angry/sad)"
  }
}
```

---

## 🔐 安全说明

- ⚠️ **切勿将 `.env` 文件提交到版本控制**
- ⚠️ **不要在公开代码中暴露 API Key**
- ✅ 使用 `.gitignore` 排除敏感文件
- ✅ 定期轮换 API Key

详细安全指南请查看 [SECURITY.md](SECURITY.md)

---

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

## 📄 许可证

MIT License

---

## 🙏 致谢

- [Dify AI](https://dify.ai/) - 提供 AI 能力支持
- [Vite](https://vitejs.dev/) - 快速的构建工具
- [Tailwind CSS](https://tailwindcss.com/) - 实用优先的 CSS 框架

---

<div align="center">

**由 ❤️ 和 ☕ 制作**

Made with [Claude Code](https://claude.com/claude-code)

</div>
