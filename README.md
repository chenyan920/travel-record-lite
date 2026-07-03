# Cloudflare Pages 个人轻量方案

这个目录是独立的云端部署版本。

- 不影响当前 `cpolar-project`
- 不依赖本地电脑长期开机
- 适合个人轻量使用
- 当前版本不包含 `R2`

## 当前保留的功能

1. 首页
2. 需要带什么
3. 攻略计划正文

## 当前移除的功能

1. 云端美照分享
2. 云端图片存储
3. 攻略页面图片展示

## 架构

- 静态页面：`Cloudflare Workers` 静态资源
- 清单数据：`Cloudflare Workers + D1`
- 登录状态：浏览器本地 `localStorage`

## 成本

- Pages/Workers：通常可免费
- D1：个人轻量使用通常可免费

## 目录

1. `pages/`
   静态页面
2. `worker/`
   API 与静态资源入口
3. `migrations/`
   D1 初始化 SQL
4. `docs/`
   部署说明
5. `wrangler.toml`
   Cloudflare Worker 配置

## 已写入的信息

- D1 Database ID: `c32b7cd7-18e4-4b45-8d70-2179b9cba1b7`
- GitHub 仓库: `https://github.com/chenyan920/travel-record-lite.git`
