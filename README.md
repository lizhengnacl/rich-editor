# 在线富文本编辑器

一个面向个人用户的极简风格在线富文本编辑器，主要用于笔记记录。

## 功能特性

- ✅ 完整的富文本编辑功能（加粗、斜体、下划线、删除线、标题、列表、任务列表、代码块、引用、图片、链接等）
- ✅ 本地存储（数据安全可控，使用 LocalStorage）
- ✅ 文件夹分类管理
- ✅ 标签系统（支持彩色标签）
- ✅ 搜索功能（支持标题和内容搜索）
- ✅ 导出为 HTML 和 Markdown
- ✅ 响应式设计（支持桌面端和移动端）
- ✅ 自动保存（500ms 防抖）

## 技术栈

- **框架**: React 18+
- **UI 组件库**: HeroUI
- **富文本编辑器**: TipTap
- **状态管理**: Zustand
- **构建工具**: Rsbuild
- **样式**: Tailwind CSS
- **图标**: Lucide React

## 快速开始

### 安装依赖

```bash
# 使用 pnpm 安装依赖
pnpm install
```

### 开发模式

```bash
# 启动开发服务器 (端口: 3010)
pnpm dev
```

### 生产构建

```bash
# 构建生产版本
pnpm build

# 预览生产构建
pnpm preview
```

## 项目结构

```
rich-text-editor/
├── src/
│   ├── components/
│   │   ├── Sidebar.tsx          # 左侧导航栏
│   │   ├── NoteList.tsx         # 笔记列表
│   │   ├── Editor.tsx           # 主编辑器
│   │   └── EditorToolbar.tsx    # 编辑器工具栏
│   ├── hooks/
│   │   └── useStore.ts          # Zustand 状态管理
│   ├── types/
│   │   └── index.ts             # TypeScript 类型定义
│   ├── App.tsx                  # 应用根组件
│   ├── index.tsx                # 应用入口
│   └── index.css                # 全局样式
├── index.html
├── package.json
├── rsbuild.config.ts
├── tailwind.config.js
├── postcss.config.js
└── tsconfig.json
```

## 使用说明

### 创建笔记

点击左侧导航栏的「新建」按钮即可创建新笔记。

### 编辑笔记

1. 在笔记列表中选择一条笔记
2. 使用顶部工具栏进行格式设置
3. 内容会自动保存

### 管理文件夹

- 点击文件夹区域的「+」按钮创建新文件夹
- 点击文件夹筛选该文件夹下的笔记
- 悬停文件夹显示编辑和删除按钮

### 管理标签

- 点击标签区域的「+」按钮创建新标签
- 点击标签筛选带有该标签的笔记
- 在编辑器中点击「标签」按钮为当前笔记添加/移除标签

### 搜索笔记

在左侧导航栏的搜索框中输入关键词即可搜索笔记。

### 导出笔记

1. 在编辑器中点击「导出」按钮
2. 选择导出格式（HTML 或 Markdown）
3. 文件将自动下载

## 快捷键

| 快捷键 | 功能 |
|--------|------|
| Ctrl/Cmd + B | 加粗 |
| Ctrl/Cmd + I | 斜体 |
| Ctrl/Cmd + U | 下划线 |
| Ctrl/Cmd + K | 插入链接 |
| Ctrl/Cmd + Z | 撤销 |
| Ctrl/Cmd + Shift + Z | 重做 |

## 数据存储

所有数据都存储在浏览器的 LocalStorage 中，数据安全可控，不会上传到任何服务器。

## 浏览器支持

- Chrome (推荐)
- Firefox
- Safari
- Edge

## 许可证

MIT
