# Worker API 设计

## 目标

用 Cloudflare Worker 替代现在本地 Python 服务里的 API。

## 路由

### `GET /api/items`

返回全部清单项，按创建时间倒序。

返回示例：

```json
[
  {
    "id": "abc123",
    "name": "chen",
    "avatar": "data:image/jpeg;base64,...",
    "text": "身份证",
    "level": "must",
    "carrier": "全员",
    "createdAt": "2026-07-03T08:00:00.000Z",
    "updatedAt": "2026-07-03T08:00:00.000Z"
  }
]
```

### `POST /api/items`

创建新清单项。

请求体：

```json
{
  "name": "chen",
  "avatar": "data:image/jpeg;base64,...",
  "text": "身份证",
  "level": "must",
  "carrier": "全员"
}
```

### `PUT /api/items/:id`

更新一条清单。

### `DELETE /api/items/:id`

删除一条清单。

### `GET /api/pics`

列出 R2 bucket 中的图片。

返回示例：

```json
[
  {
    "name": "photo-1.jpg",
    "path": "photo-1.jpg",
    "url": "/media/photo-1.jpg",
    "downloadUrl": "/media/photo-1.jpg?download=1"
  }
]
```

## 鉴权策略

个人轻量版先不做账号鉴权。

默认假设：

- 这是熟人内部使用的小网页
- 页面地址不会公开大范围传播

如果后面你要更稳一点，可以追加一个简单保护：

- Worker 环境变量里设置 `WRITE_TOKEN`
- 写操作必须带一个固定 token

## 兼容你现有前端

为了减少改动，字段名尽量和你现在保持一致：

- `name`
- `avatar`
- `text`
- `level`
- `carrier`

这样前端只需要把请求地址从本地 `/api/...` 切到 Worker `/api/...`，逻辑基本不需要大改。
