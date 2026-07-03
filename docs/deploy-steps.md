# 部署步骤

这套现在是无 `R2` 的轻量版本。

保留：

1. 首页
2. 需要带什么
3. 攻略计划正文

不包含：

1. 云端美照分享
2. 云端图片存储
3. 攻略页面原图展示

## 第一步：确认 D1

当前 D1 Database ID：

- `c32b7cd7-18e4-4b45-8d70-2179b9cba1b7`

## 第二步：初始化 D1

执行迁移文件：

- `migrations/001_init.sql`

它会创建 `items` 表。

## 第三步：部署 Worker

部署入口：

- `worker/index.js`

并绑定：

- `DB` -> `travel-record-db`

部署后可提供：

- `GET /api/items`
- `POST /api/items`
- `PUT /api/items/:id`
- `DELETE /api/items/:id`

## 第四步：静态页面

静态资源目录：

- `pages/`

Worker 会直接托管这些页面。

## 第五步：Git 自动部署

连接 GitHub 仓库：

- `https://github.com/chenyan920/travel-record-lite.git`

## 第六步：上线后检查

1. 首页可打开
2. 清单可新增、编辑、删除
3. 攻略计划正文可正常查看
