# CLAUDE.md — Project Context for Claude Code

## 关于我（用户）
- 名字：deng（denghuizhou）
- 职业：腾讯 UI 设计 / 产品工作人员
- 系统：macOS + zsh
- 技术栈：Next.js + TypeScript + Tailwind CSS + shadcn/ui + framer-motion
- 设计偏好：极简、精密仪器感、物理/科学启发视觉、oklch 色 token、PingFang SC 字体
- 字号规范：仅两档（正文 text-xs 12px / 标题 text-sm 14px）
- 反馈风格：简洁直接（"牛逼"=满意，"继续"=方向正确，"可以"=批准）
- 工作流：截图验证 > 代码推算；撤回频繁，需保留回退能力；常提精确数值参数

---

## 活跃项目

### 1. figma-console（OneID 应用平台控制台）
- **路径**：`~/Desktop/figma-console`
- **端口**：3130
- **启动**：`cd ~/Desktop/figma-console && pnpm dev --port 3130`
- **技术栈**：Next.js 14 + TypeScript + Tailwind 3 + shadcn/ui (New York / slate) + lucide-react + @radix-ui/react-slot
- **Figma 源**：File `f31ZdSjTlAir2UOPQ4H5La` Console Design，frame `255:9478`（1440×1641）
- **当前进度**：
  - ✅ shadcn 全面接入（card / button / badge / progress / avatar 官方源码）
  - ✅ Hero 区头图用整张 PNG 背景图（`public/figma/header-bg.png`）
  - ✅ 布局重构为 3行×2列 grid（`lg:grid-cols-[3fr_2fr]`）
  - ✅ TopBar mindoo 风格通栏 + smart hide-on-scroll 弹性动效
  - ✅ 像素级微调完成（task #5）
  - 🔄 应用概览卡片微调进行中（badge 位置、gap-3 统一）
- **关键约定**：
  - 全局 UI 扁平卡片（无投影无描边）
  - 全局 Dialog 毛玻璃效果（`bg-background/25 backdrop-blur-[3px] backdrop-saturate-150`）
  - 字体 PingFang SC，字号仅两档
  - 配色：oklch token，青色系主色

### 2. shadcn-ui Motion Lab（3100 端口）
- **路径**：`~/Desktop/shadcn-ui`（推测）
- **端口**：3100
- **主要内容**：Motion Lab 插画系列动效卡片（米字旋转卡、光锥插图卡）
- **状态**：持续精细化调参中，频繁截图验证几何对齐

### 3. teal monorepo 分支备份（3110 端口）
- **端口**：3110
- **状态**：分支备份，暂未活跃

### 4. IBM Carbon Design System 风格控制台（3120 端口）
- **端口**：3120
- **状态**：IBM Carbon 风格复刻，暂未活跃

---

## 工具配置

### Figma MCP
- 使用 **figma-developer-mcp**（Figma 桌面版无 Dev Mode MCP Server 选项）
- MCP 配置（`~/.workbuddy/mcp.json`）：`npx -y figma-developer-mcp --figma-api-key=<TOKEN> --stdio`
- ⚠️ **坑**：`download_figma_images` 的 localPath 指向沙箱路径，必须手动 `cp` 到真实项目目录
- Token 获取：https://www.figma.com/settings → Security → Personal access tokens

### Hermes Agent
- 已安装 Nous Research 的 Hermes Agent（AI agent 框架）

---

## 自定义 Skill
- `dengshao-shadcn-page-builder`：快速搭建 shadcn/ui 页面
- `dengshao-replicate-marketing-animation`：复刻营销动画（Canvas/WebGL/Rive/Lottie）

---

## 当前会话新增参考

### antimetal.com/fix 动画分析（2026-05-21）
- **Hero 动画 "Don't stress it."** 技术栈：
  - 文字层：framer-motion DOM 逐字动画
  - WebGL 特效层：**PixiJS v8**（WebGL2），769×385px Canvas
  - 功能图标：dotLottie（WASM + Canvas2D），112×112px，44帧@60fps
- **Lottie JSON 已保存**：`/Users/denghuizhou/WorkBuddy/2026-05-21-10-15-48/prevent-lottie.json`
- **PixiJS v8 库 chunk**：`/_next/static/chunks/e7b8b2516995796a.js`
- **PixiJS 应用 chunk**：`/_next/static/chunks/77da0b7324f3f4f4.js`（114KB）

---

## 工作原则
1. 截图验证优先于代码推算
2. 扁平卡片设计（无投影无描边）
3. 官方 shadcn 组件源码实现偏好
4. 保留 ghost 代码以便回退
5. 给出多个方案 → 用户选一个 → 删除其余
6. 每次页面变卡都主动请求优化
