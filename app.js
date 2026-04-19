const express = require('express');
const cors = require('cors');
const config = require('./config');

// 导入SQLite模型（自动连接数据库）
require('./models/sqlite');

// 导入路由
const authRoutes = require('./routes/auth');
const todoRoutes = require('./routes/todos');

// 初始化Express应用
const app = express();

// 配置中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 健康检查接口
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// 注册路由
app.use('/api/auth', authRoutes);
app.use('/api/todos', todoRoutes);

// 404处理
app.use((req, res) => {
  res.status(404).json({ message: 'Not found' });
});

// 全局错误处理
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ message: 'Internal server error' });
});

// 启动服务器
app.listen(config.port, () => {
  console.log(`Server is running on port ${config.port}`);
});

module.exports = app;