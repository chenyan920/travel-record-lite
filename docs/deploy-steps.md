# 部署步骤

这套现在是“无 R2 可上线版”。

保留：

1. 首页
2. 需要带什么
3. 攻略计划正文

不包含：

1. 云端美照分享
2. 云端图片存储
3. 攻略页原图展示

## 当前仓库

你准备使用的 Git 仓库是：

- `git@github.com:chenyan920/travel-record-lite.git`

## 第一步：确认 D1

你已经有 D1 Database ID：

- `c32b7cd7-18e4-4b45-8d70-2179b9cba1b7`

当前 `wrangler.toml` 已经写入。

## 第二步：初始化 D1

执行迁移文件：

- `migrations/001_init.sql`

它会创建 `items` 表。

## 第三步：部署 Worker

部署：

- `worker/index.js`

并绑定：

- `DB` -> `travel-record-db`

这一步部署后，应该可提供：

- `GET /api/items`
- `POST /api/items`
- `PUT /api/items/:id`
- `DELETE /api/items/:id`

## 第四步：部署 Pages

把：

- `pages/`

作为静态站点部署到 Cloudflare Pages。

## 第五步：Pages 连接 GitHub

在 Pages 中连接：

- `git@github.com:chenyan920/travel-record-lite.git`

如果 Cloudflare 后台只支持 HTTPS 仓库地址，你就填 GitHub 页面上的 HTTPS 地址版本。

## 第六步：上线后检查

至少检查这三项：

1. 首页可打开
2. 清单可新增、编辑、删除
3. 攻略计划正文可正常查看

## 当前已知取舍

这版为了避开 R2：

- 移除了首页“美照分享”入口
- `photos.html` 仅保留停用说明
- Worker 不再包含 `/api/pics`
- 攻略计划只保留文字，不显示原图

## 你下一步要做什么

你现在只需要继续做两件事：

1. 建好或推送这个 GitHub 仓库内容
2. 在 Cloudflare 创建 Pages 并绑定这个仓库

如果你愿意，我下一步可以继续帮你：

1. 把这个新目录整理成适合直接推到 GitHub 的结构
2. 帮你补一份更具体的 Cloudflare Pages 点击步骤
