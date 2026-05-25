# OneID 控制台 - 项目交接文档

> 用途：在另一个 AI 工具（Claude / Cursor / Copilot 等）继续开发本项目。
> 把本文件全文 + 项目代码一起喂给新工具，再加上下面的"续聊提示词"，就能无缝接续。

---

## 🎯 续聊提示词（粘贴这一段到新对话第一句）

```
我在做一个腾讯云 OneID 应用平台的控制台首页（Next.js 15 + Tailwind + shadcn-ui + framer-motion）。
项目根目录：/Users/denghuizhou/Desktop/figma-console
本地开发服务跑在 localhost:3130（pnpm dev）。

设计风格已确定：
- 纯白底页面（#FFFFFF），克制极简、扁平无阴影
- 卡片：白底 + #F0F3F4 浅描边 + 8px 圆角 + 32px 内边距，无投影
- 字号系统：12px/20lh 二级文字（颜色 #7B818F）/ 14px 正文 / 16px 卡片标题 / 24-32px 数字
- PingFang SC 中文字体，字间距 -0.022em
- 数字关闭了等宽（已删除 globals.css 里的 font-feature-settings: tnum）
- 二级灰色统一用 hsl(220 8% 53%) = #7B818F
- 嵌套区域底色统一 #F7F8FB（如已开通区不用 / RecommendCard 子卡 / QuickEntry icon 盒）
- 强调蓝色用 lab(54.1736% 13.3369 -74.6839)
- 进度条统一 4px 高 + 直角端
- 入场动画用 framer-motion + FadeIn 包装器（顶栏下落 / 内容上浮 / 卡片错峰出现）

请阅读 HANDOFF.md 了解完整状态，然后等我的下一个指令。
```

---

## 📦 项目结构

```
figma-console/
├── src/
│   ├── app/
│   │   ├── globals.css       # 全局样式，主题 token，shimmer-text 等
│   │   ├── layout.tsx
│   │   └── page.tsx          # 首页装配（Hero + 已开通 + 卡片网格）
│   ├── components/
│   │   ├── TopBar.tsx        # 顶栏（OneID logo + 导航 + 头像）滚动隐藏
│   │   ├── Hero.tsx          # "Welcome！VickyWu 吴微可" + 副标 pills
│   │   ├── InstalledAppsRow.tsx  # Hero 下方 8 个 56×56 已开通 app
│   │   ├── AppGridCard.tsx   # 自建应用 (3) 卡片
│   │   ├── AppOverviewCard.tsx  # 应用概览 - 主指标突出版式 (G)
│   │   ├── RecommendCard.tsx # 应用推荐
│   │   ├── ProfileCard.tsx   # 用户卡（头像 + 名字 + 标签 + 详情行）
│   │   ├── RoleCard.tsx      # 角色管理（企业总人数 + 角色）
│   │   ├── QuickEntryCard.tsx # 快捷入口
│   │   ├── AppIcon.tsx       # 通用 app icon（tile/muted variant）
│   │   ├── FadeIn.tsx        # framer-motion 入场动画包装器
│   │   ├── ShimmerIcon.tsx   # 彩色渐变 stroke icon（保留未用）
│   │   └── ui/               # shadcn 组件: card, badge, button, avatar, progress
│   └── lib/utils.ts          # cn() 工具
├── public/
│   ├── oneid-logo.svg        # OneID 中文 logo (150×18)
│   ├── avatars/vicky.png     # ProfileCard + 顶栏头像
│   └── icons/                # 各 app logo
└── package.json
```

---

## 🎨 设计 tokens（globals.css）

```css
--ink: #1d1d1f
--muted-foreground: hsl(220 8% 53%)   /* #7B818F 二级文字 */
--hairline: #E5E5E5                   /* 极淡边线 */
.page-bg: #FFFFFF                     /* 页面底 */
卡片描边: #F0F3F4
嵌套底色: #F7F8FB
强调蓝: lab(54.1736% 13.3369 -74.6839)
卡片 hover 嵌套底: #EEF0F4
```

字号系统（项目约定）：
- 二级文字：`text-[12px] leading-[20px] text-muted-foreground`
- 正文：`text-sm` (14px)
- 卡片标题：`CardTitle` 16px / 24lh / semibold
- Hero 主标题：`text-[32px] leading-[48px]`
- 数字大号：24px / 30px

---

## 🚀 启动开发

```bash
cd /Users/denghuizhou/Desktop/figma-console
pnpm install          # 还原依赖（node_modules 没打进压缩包）
pnpm dev              # 跑在 3130 端口（package.json 已配置）
```

如果 3130 被占用，临时换端口：
```bash
pnpm dev --port 3131
```

---

## ✅ 已完成的关键设计决策

### 1. Layout
- **顶栏**：56px 高，毛玻璃 `bg-white/85 + backdrop-blur-md`，滚动向下隐藏（弹性 cubic-bezier）
- **Hero**：248px 高，左对齐"Welcome！VickyWu 吴微可"+ pills 副标
- **已开通区**：Hero 下方独立区，8 个 56×56 app icon（tile + 投影），左对齐 + 48px 横距
- **主区域**：左 2 / 右 1 比例，gap 20px，padding-top 24px
- **卡片入场**：FadeIn 错峰，顶栏下落 + Hero/已开通/卡片依次上浮（duration 0.5-0.6s）

### 2. 卡片
- 全部白底 + `#F0F3F4` 描边 + 8px 圆角 + **32px padding**
- `rounded-sm` 在 tailwind.config 里 = 8px
- 无阴影无投影，扁平极简
- CardHeader 和 CardContent 都 px-8/pt-8/pb-8

### 3. 应用概览版式（G - 突出主指标）
- 两张子卡（横向 grid，**gap-12 = 48px**）
- 子卡无 padding 无描边，直接贴 CardContent 边
- 顶栏：40px logo + 应用名 + badge（即将到期 / 使用中）+ 右 chevron
- 标签 "授权许可数" → 30px 大数字 `287/300` → 4px 主进度条
- 下方两个辅助 mini（活跃用户 / 存储空间），无分隔线

### 4. 配色
- 二级文字色全部统一 `#7B818F` (hsl 220 8% 53%)
- Badge outline 文字色用 `text-muted-foreground`
- Badge secondary 改成 inline-flex（HTML 合规修复，原 div 嵌 p 有 hydration error）

---

## 🔧 已修复的坑（避免再踩）

1. **Badge `<div>` 嵌套在 `<p>` 里报 hydration error**
   修：让 Badge 用 `<span>`（badge.tsx）

2. **数字等宽（tnum）全局生效**
   修：删 globals.css 里 `font-feature-settings: "tnum" on, "lnum" on`
   现在 `tabular-nums` Tailwind 类才有效（按需开启）

3. **Tailwind ambiguous class warn (`ease-[cubic-bezier(...)]`)**
   修：把 cubic-bezier 移到 inline `style={{ transitionTimingFunction }}`

4. **Server Component 不能传 lucide icon 给 Client Component**
   修：消费 ShimmerIcon 的页面要加 `"use client"`（如 Hero.tsx）

---

## 📦 当前页面状态（截止 2026-05-21 20:39）

- 顶栏：OneID 中文 logo + 导航 + 头像
- Hero："Welcome！VickyWu 吴微可" 32/48px + 副标 "您有 [📱 2 个应用 ↗] 即将到期，[👥 3 位新加入成员 ↗] 待审批"，pills 用浅灰底
- 已开通应用 (23)：8 个 56×56 tile（CodeBuddy / 腾讯会议 / 腾讯文档 / 腾讯 IOA / WorkBuddy / 腾讯乐享 / 腾讯问卷 / 健康组中平台）
- 自建应用 (3)：8 个 40×40 横排，最后一个是"创建应用 +"
- 应用概览：G 版式，两个子卡（Workbuddy 即将到期 / 腾讯乐享 使用中）
- 应用推荐：6 张子卡 + outline badges
- 用户卡：56×56 头像 + "VickyWu(吴微可)" + 企业信息管理员（outline）+ 账号中心 ›
- 角色管理：2 列（企业总人数 1247 + 角色 23 ›）
- 快捷入口：4 列功能图标

---

## 🎬 入场动画时序

```
0ms     顶栏 -20px ↓ + 淡入 (500ms)
100ms   Hero +16px ↑ + 淡入 (600ms)
200ms   已开通区 ↑ 淡入
300ms   自建应用卡 ↑
350ms   用户卡 ↑
450ms   应用概览 ↑
500ms   角色管理 ↑
600ms   应用推荐 ↑
650ms   快捷入口 ↑
```

缓动：`cubic-bezier(0.16, 1, 0.3, 1)` ease-out-expo

---

## 🚧 已知保留组件（未使用但保留）

- `ShimmerIcon.tsx`：彩色渐变 stroke icon（之前实验过黑底 pill + 彩色 icon，撤销了但组件保留）
- `globals.css` 里的 `.shimmer-text`：彩虹扫光文字效果（实验过删掉了，class 保留）
- 旧的 `sogou.png` 在 public/icons：搜狗 logo 替换成 WorkBuddy 后未删

---

## 💡 后续可能要做的事情

- [ ] 顶栏在长页面上的滚动遮挡问题（当前是固定，已有滚动隐藏逻辑）
- [ ] InstalledAppsRow 的"全部应用 →"入口（当前只展示 8 个）
- [ ] 移动端响应式细化（目前 lg 断点以下未深度测试）
- [ ] 暗色主题（globals.css 已有 .dark { ... } token，但未实测）
