# Face Illustration Generator

AI驱动的人脸插画生成器，基于Cloudflare Pages + Replicate API

## 🚀 部署步骤

### 1. 准备Replicate API密钥

访问 [Replicate](https://replicate.com) 注册并获取API Token

### 2. 部署到Cloudflare Pages

```bash
# 安装Wrangler CLI
npm install -g wrangler

# 登录Cloudflare
wrangler login

# 部署项目
wrangler pages deploy face-illustration --project-name=face-illustration
```

### 3. 配置环境变量

在Cloudflare Dashboard中设置：
- 进入 Pages > face-illustration > Settings > Environment variables
- 添加变量：`REPLICATE_API_TOKEN` = 你的API密钥

## 📁 项目结构

```
face-illustration/
├── index.html              # 前端页面
├── app.js                  # 前端逻辑
└── functions/
    └── _middleware.js      # API处理
```

## 🎨 功能特性

- ✅ 拖拽/点击上传照片
- ✅ 4种插画风格（动漫/卡通/素描/水彩）
- ✅ AI实时生成
- ✅ 一键下载结果
- ✅ 无需数据库，全内存处理

## 🔧 本地开发

```bash
wrangler pages dev face-illustration
```

访问 http://localhost:8788
