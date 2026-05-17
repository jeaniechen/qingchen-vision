# 排版设计工具 API 设计 v2.0

**版本**: v2.0 | **状态**: 规划中 | **最后更新**: 2026-05-17

**关联文档**:
- PRD: `requirements/prd/design-tool-prd.md`
- 用户故事: `requirements/user-stories/design-tool-user-stories-v2.0.md`

---

## 1. 通用规范

### 1.1 鉴权

- 除 `/api/auth/wechat-login` 外，所有接口需携带 `Authorization: Bearer <token>`
- Token 由登录接口返回，有效期 7 天
- 过期返回 `401 Unauthorized`

### 1.2 响应格式

```json
{
  "code": 0,
  "message": "success",
  "data": { }
}
```

### 1.3 错误码

| code | 说明 |
|------|------|
| 0 | 成功 |
| 401 | 未登录或 token 过期 |
| 403 | 无权限 |
| 404 | 资源不存在 |
| 409 | 冲突（乐观锁版本号不匹配） |
| 500 | 服务器错误 |

---

## 2. 用户模块

### 2.1 微信登录

```
POST /api/auth/wechat-login
```

**请求体**:
```json
{
  "code": "微信 wx.login() 返回的 code"
}
```

**响应**:
```json
{
  "code": 0,
  "data": {
    "token": "eyJhbGciOi...",
    "user": {
      "id": 1,
      "nickname": "堂妹",
      "avatar_url": "https://..."
    }
  }
}
```

**后端逻辑**:
1. `code` → 微信 API `code2session` → 获取 `openid` + `unionid`
2. 查 `users` 表，不存在则创建
3. 生成 JWT token（payload: `{ userId }`，7 天过期）
4. 更新 `last_login_at`
5. 返回 token + 用户信息

### 2.2 获取当前用户

```
GET /api/auth/me
```

**响应**:
```json
{
  "code": 0,
  "data": {
    "id": 1,
    "nickname": "堂妹",
    "avatar_url": "https://...",
    "project_count": 12,
    "template_count": 5,
    "created_at": "2026-05-01T10:00:00Z"
  }
}
```

### 2.3 更新个人信息

```
PUT /api/auth/me
```

**请求体**:
```json
{
  "nickname": "新昵称"
}
```

---

## 3. 项目模块

### 3.1 项目列表

```
GET /api/projects?page=1&page_size=20
```

**响应**:
```json
{
  "code": 0,
  "data": {
    "total": 50,
    "list": [
      {
        "id": 1,
        "name": "春节促销封面",
        "canvas_config": { "width": 1080, "height": 1920, "preset": "xhs-cover" },
        "thumbnail_url": "https://oss/...",
        "updated_at": "2026-05-17T14:00:00Z"
      }
    ]
  }
}
```

### 3.2 创建项目

```
POST /api/projects
```

**请求体**:
```json
{
  "name": "未命名项目",
  "canvas_config": {
    "width": 1080,
    "height": 1920,
    "preset": "xhs-cover",
    "backgroundColor": "#ffffff",
    "showGrid": true,
    "gridSize": 16,
    "zoom": 1
  }
}
```

**响应**:
```json
{
  "code": 0,
  "data": {
    "id": 1,
    "name": "未命名项目",
    "canvas_config": { "..." },
    "elements": [],
    "palette": ["#FF5E3A", "#0066FF", "#34C759", "#FF9500", "#AF52DE", "#FF2D55", "#5AC8FA", "#FFD60A", "#8E8E93"],
    "created_at": "2026-05-17T14:00:00Z"
  }
}
```

### 3.3 项目详情

```
GET /api/projects/:id
```

**响应**: 完整 project 对象（含 elements / palette）

### 3.4 更新项目（自动保存）

```
PUT /api/projects/:id
```

**请求体**:
```json
{
  "name": "春节促销封面 v2",
  "canvas_config": { "..." },
  "elements": [ "..." ],
  "palette": ["#FF5E3A", "..."],
  "version": 3
}
```

**乐观锁**: 请求体 `version` 必须与数据库当前 `version` 一致，否则返回 409。

### 3.5 删除项目（软删除）

```
DELETE /api/projects/:id
```

**响应**: `204 No Content`

### 3.6 复制项目

```
POST /api/projects/:id/duplicate
```

**响应**: 新 project 对象（name 自动加"副本"后缀）

---

## 4. 模板模块

### 4.1 模板列表

```
GET /api/templates?category=cover&page=1&page_size=20&official=1
```

**参数**:

| 参数 | 必填 | 说明 |
|------|------|------|
| category | 否 | cover / post / poster / card / invitation |
| page | 是 | 页码 |
| page_size | 是 | 每页条数 |
| official | 否 | 1=官方 / 0=用户 / 不传=全部 |
| keyword | 否 | 搜索关键词 |

**响应**:
```json
{
  "code": 0,
  "data": {
    "total": 100,
    "list": [
      {
        "id": 1,
        "name": "简约小红书封面",
        "category": "cover",
        "cover_url": "https://oss/...",
        "usage_count": 230,
        "is_official": true
      }
    ]
  }
}
```

### 4.2 模板详情

```
GET /api/templates/:id
```

**响应**: 含完整 `project_data`（elements / canvas_config），前端据此创建项目。

### 4.3 保存项目为模板

```
POST /api/templates
```

**请求体**:
```json
{
  "project_id": 1,
  "name": "我的封面模板",
  "category": "cover",
  "is_public": true
}
```

**后端逻辑**: 从 projects 表读取数据 → 写入 templates 表 → 生成封面缩略图

### 4.4 编辑模板

```
PUT /api/templates/:id
```

**请求体**:
```json
{
  "name": "新名称",
  "category": "poster"
}
```

### 4.5 删除模板

```
DELETE /api/templates/:id
```

### 4.6 使用模板创建项目

```
POST /api/templates/:id/use
```

**响应**: 新 project 对象（从模板的 `project_data` 复制）

---

## 5. AI 模块

### 5.1 配色建议

```
POST /api/ai/color-suggest
```

**请求体**:
```json
{
  "image_url": "https://oss/xxx.jpg"
}
```

**后端逻辑**:
1. 下载图片 → 转 base64
2. 调用大模型 API（如智谱 GLM-4V）:
   ```
   prompt: "分析这张图片的配色方案，给出3套配色建议。
   每套包含主色(1个)、辅色(2个)、点缀色(1个)，以HEX格式返回。"
   ```
3. 解析返回结果

**响应**:
```json
{
  "code": 0,
  "data": {
    "schemes": [
      {
        "name": "暖色活力",
        "primary": "#FF5E3A",
        "secondary": ["#FF9500", "#FFD60A"],
        "accent": "#0066FF",
        "description": "适合年轻品牌的活泼配色"
      }
    ]
  }
}
```

### 5.2 风格识别

```
POST /api/ai/style-identify
```

**请求体**:
```json
{
  "image_url": "https://oss/xxx.jpg"
}
```

**响应**:
```json
{
  "code": 0,
  "data": {
    "style": "日系简约",
    "confidence": 0.85,
    "tags": ["留白", "低饱和", "无衬线", "居中排版"],
    "suggestions": [
      "建议使用无衬线字体（如 PingFang SC）",
      "配色建议降低饱和度 20%"
    ]
  }
}
```

### 5.3 排版优化建议

```
POST /api/ai/layout-optimize
```

**请求体**:
```json
{
  "project_screenshot_url": "https://oss/xxx.jpg"
}
```

**响应**:
```json
{
  "code": 0,
  "data": {
    "score": 72,
    "issues": [
      {
        "type": "spacing",
        "severity": "medium",
        "description": "标题与正文间距过小",
        "current": "8px",
        "suggestion": "24px",
        "element": "标题文字"
      },
      {
        "type": "alignment",
        "severity": "low",
        "description": "正文左对齐，建议与标题居中对齐保持一致",
        "suggestion": "居中对齐"
      }
    ]
  }
}
```

---

## 6. 文件模块

### 6.1 上传图片

```
POST /api/files/upload
Content-Type: multipart/form-data
```

**参数**: `file` (图片文件，最大 10MB)

**后端逻辑**:
1. 校验类型和大小
2. sharp 压缩 → 生成缩略图
3. 上传到 OSS
4. 写入 files 表

**响应**:
```json
{
  "code": 0,
  "data": {
    "id": 1,
    "url": "https://oss/xxx.jpg",
    "width": 1080,
    "height": 1920
  }
}
```

---

## 7. 导出模块

### 7.1 提交导出任务

```
POST /api/export
```

**请求体**:
```json
{
  "project_id": 1,
  "format": "png",
  "scale": 2,
  "with_grid": false,
  "jpg_quality": null
}
```

**响应**:
```json
{
  "code": 0,
  "data": {
    "id": 1,
    "status": "pending"
  }
}
```

**后端逻辑**:
1. 写入 export_records (status=pending)
2. 推入 Redis 队列
3. Worker 消费：读取 project 数据 → node-canvas 渲染 → sharp 导出 → 上传 OSS → 更新 status=done

### 7.2 查询导出状态

```
GET /api/export/:id
```

**响应**:
```json
{
  "code": 0,
  "data": {
    "id": 1,
    "status": "done",
    "file_url": "https://oss/xxx.png",
    "file_size": 2048000
  }
}
```

### 7.3 导出历史

```
GET /api/export/history?project_id=1
```

---

## 8. Node.js 项目结构

```
server/
├── src/
│   ├── index.ts                 # 入口：Express 启动
│   ├── app.ts                   # Express 配置（中间件/路由挂载）
│   ├── routes/
│   │   ├── auth.ts              # /api/auth/*
│   │   ├── projects.ts          # /api/projects/*
│   │   ├── templates.ts         # /api/templates/*
│   │   ├── ai.ts                # /api/ai/*
│   │   ├── files.ts             # /api/files/*
│   │   └── export.ts            # /api/export/*
│   ├── services/
│   │   ├── auth.service.ts      # 微信登录 + JWT
│   │   ├── project.service.ts   # 项目 CRUD
│   │   ├── template.service.ts  # 模板 CRUD
│   │   ├── ai.service.ts        # AI 代理（调大模型 API）
│   │   ├── file.service.ts      # 文件上传 + OSS
│   │   └── export.service.ts    # 导出渲染
│   ├── middleware/
│   │   ├── auth.ts              # JWT 验证中间件
│   │   ├── error-handler.ts     # 全局错误处理
│   │   └── logger.ts            # 请求日志
│   ├── utils/
│   │   ├── jwt.ts               # JWT 签发/验证
│   │   ├── oss.ts               # OSS 上传
│   │   └── wechat.ts            # 微信 API 封装
│   └── types/
│       └── index.ts             # 公共类型定义
├── prisma/
│   ├── schema.prisma            # 数据库 Schema
│   └── migrations/              # 迁移文件
├── package.json
└── tsconfig.json
```
