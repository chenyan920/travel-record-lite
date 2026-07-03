# Cloudflare Pages 个人轻量方案

这个目录是独立的新方案目录。

- 不影响当前 `cpolar-project`
- 不依赖你本地电脑长期开机
- 目标是个人轻量使用
- 当前版本已经调整为“不依赖 R2”

## 当前保留的功能

1. 首页
2. 需要带什么
3. 攻略计划正文

## 当前去掉的功能

1. 云端美照分享
2. 云端图片列表
3. 攻略页原图展示

## 现在的最终架构

### 前端

- `Cloudflare Pages`

### 清单数据

- `Cloudflare Workers + D1`

### 登录状态

- 继续浏览器本地保存
- 不做正式账号系统

## 为什么这样改

因为你现在不方便使用 `R2`。

所以最稳妥的可上线版就是：

- 保留文字内容和清单功能
- 去掉图片云存储能力

## 成本

这一版成本更低：

- Pages：通常 `0`
- Workers：通常 `0`
- D1：通常 `0`

因为没有 `R2`，所以也没有图片对象存储相关费用。

## 当前目录

1. `pages/`
   - 静态页面

2. `worker/`
   - API 逻辑

3. `migrations/`
   - D1 初始化 SQL

4. `docs/`
   - 部署说明

5. `wrangler.toml`
   - Worker 配置

## 现在可上线的部分

已经具备：

- `pages/index.html`
- `pages/packing.html`
- `pages/gonglve.html`
- `worker/index.js`
- `migrations/001_init.sql`
- `wrangler.toml`

## 已写入的信息

当前已经写入：

- D1 Database ID：`c32b7cd7-18e4-4b45-8d70-2179b9cba1b7`

你计划使用的 Git 仓库：

- `git@github.com:chenyan920/travel-record-lite.git`

## 你接下来要做的事

1. 把这套目录推送到 GitHub
2. 在 Cloudflare 创建 Pages 项目
3. 把 Pages 绑定到这个 GitHub 仓库
4. 初始化 D1
5. 部署 Worker

## 说明

当前本地服务不会受任何影响。

这个目录就是单独给云端版准备的。
