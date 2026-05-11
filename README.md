# 个人博客

一个极简高级感的个人博客网站，使用 Next.js 14 构建。

## 技术栈

- **框架**: Next.js 14 (App Router)
- **样式**: Tailwind CSS
- **内容**: MDX
- **部署**: Vercel

## 功能特性

- ✅ 响应式设计
- ✅ 暗色模式
- ✅ MDX 博客文章
- ✅ 代码高亮
- ✅ 全文搜索
- ✅ 评论系统
- ✅ SEO 优化

## 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

访问 http://localhost:3000

## 添加新文章

在 `content/blog/` 目录下创建 `.mdx` 文件：

```mdx
---
title: "文章标题"
date: "2025-05-10"
category: "前端"
tags: ["React", "Next.js"]
excerpt: "文章摘要"
---

文章内容...
```

## 部署

### 一键部署到 Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/personal-blog)

### 手动部署

1. Fork 本仓库
2. 在 Vercel 导入项目
3. 点击 Deploy

## 目录结构

```
personal-blog/
├── app/                 # 页面路由
├── components/          # React 组件
├── content/blog/        # MDX 文章
├── lib/                 # 工具函数
└── public/              # 静态资源
```

## License

MIT
