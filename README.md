# 待办打卡小程序后端

这是一个基于Node.js Express和MongoDB的待办打卡小程序后端API，支持微信一键登录、增删待办、标记完成、删除任务和用户数据隔离等功能。

## 技术栈

- **后端框架**: Node.js Express
- **数据库**: MongoDB Atlas
- **认证**: JWT + 微信openid
- **部署**: Render

## 项目结构

```
backend/
├── app.js          # Express应用主文件
├── routes/         # 路由文件
│   ├── auth.js     # 认证路由
│   └── todos.js    # 待办路由
├── controllers/    # 控制器
│   ├── authController.js    # 认证控制器
│   └── todoController.js    # 待办控制器
├── models/         # 数据模型
│   ├── db.js       # 数据库连接
│   ├── User.js     # 用户模型
│   └── Todo.js     # 待办模型
├── middleware/     # 中间件
│   └── auth.js     # JWT鉴权中间件
├── config/         # 配置文件
│   └── index.js    # 配置管理
├── .env            # 环境变量
├── package.json    # 项目依赖
└── README.md       # 项目说明
```

## 安装步骤

1. **克隆项目**
   ```bash
   git clone <repository-url>
   cd backend
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **配置环境变量**
   复制`.env`文件并修改配置：
   ```bash
   cp .env.example .env
   ```
   填写以下配置：
   - `MONGODB_URI`: MongoDB Atlas连接字符串
   - `WECHAT_APPID`: 微信小程序AppID
   - `WECHAT_SECRET`: 微信小程序AppSecret
   - `JWT_SECRET`: JWT签名密钥

4. **启动项目**
   - 开发模式：
     ```bash
     npm run dev
     ```
   - 生产模式：
     ```bash
     npm start
     ```

## API接口

### 认证接口

| 接口路径 | 方法 | 功能 | 请求参数 | 成功响应 |
|---------|------|------|---------|---------|
| `/api/auth/login` | POST | 微信登录 | `{ "code": "微信登录code" }` | `{ "token": "JWT token", "user": { "openid": "...", "nickName": "...", "avatarUrl": "..." } }` |
| `/api/auth/refresh` | POST | 刷新token | `{ "token": "旧JWT token" }` | `{ "token": "新JWT token" }` |

### 待办管理接口

所有待办接口都需要在请求头中携带`Authorization: Bearer <token>`

| 接口路径 | 方法 | 功能 | 请求参数 | 成功响应 |
|---------|------|------|---------|---------|
| `/api/todos` | GET | 获取待办列表 | 无 | `[{ "_id": "...", "content": "...", "completed": false, "createdAt": "...", "updatedAt": "..." }]` |
| `/api/todos` | POST | 创建待办 | `{ "content": "待办内容" }` | `{ "_id": "...", "content": "...", "completed": false, "createdAt": "...", "updatedAt": "..." }` |
| `/api/todos/:id` | PUT | 更新待办状态 | `{ "completed": true }` | `{ "_id": "...", "content": "...", "completed": true, "updatedAt": "..." }` |
| `/api/todos/:id` | DELETE | 删除待办 | 无 | `{ "success": true }` |

## 部署到Render

1. **创建Render账户**
   访问 [Render](https://render.com/) 并创建账户

2. **创建Web Service**
   - 选择 `New` → `Web Service`
   - 连接你的GitHub仓库
   - 配置构建命令：`npm install`
   - 配置启动命令：`npm start`
   - 添加环境变量（与`.env`文件相同）

3. **部署**
   点击 `Create Web Service` 开始部署

4. **获取部署URL**
   部署完成后，你将获得一个HTTPS URL，可用于小程序调用

## 注意事项

- 确保MongoDB Atlas数据库已正确配置并允许外部连接
- 微信小程序需要在后台配置服务器域名，将Render部署的URL添加到白名单
- 生产环境中应使用强密码和密钥，并定期更新
- 建议使用PM2等进程管理工具来管理生产环境的Node.js进程

## 许可证

MIT