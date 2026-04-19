const axios = require('axios');
const jwt = require('jsonwebtoken');
const { User } = require('../models/sqlite');
const config = require('../config');

const authController = {
  async login(req, res) {
    try {
      const { code } = req.body;
      if (!code) {
        return res.status(400).json({ message: 'Code is required' });
      }
      
      // 调用微信API获取openid
      const response = await axios.get(config.wechat.loginUrl, {
        params: {
          appid: config.wechat.appId,
          secret: config.wechat.appSecret,
          js_code: code,
          grant_type: 'authorization_code'
        }
      });
      
      const { openid } = response.data;
      if (!openid) {
        return res.status(401).json({ message: 'Failed to get openid' });
      }
      
      // 查询或创建用户
      let user = await User.findOne({ openid });
      if (!user) {
        user = await User.create({ openid });
      }
      
      // 生成JWT token
      const token = jwt.sign(
        { id: user.id, openid: user.openid },
        config.jwt.secret,
        { expiresIn: config.jwt.expiresIn }
      );
      
      res.json({
        token,
        user: {
          openid: user.openid,
          nickName: user.nickName,
          avatarUrl: user.avatarUrl
        }
      });
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({ message: 'Login failed' });
    }
  },
  
  async refresh(req, res) {
    try {
      const { token } = req.body;
      if (!token) {
        return res.status(400).json({ message: 'Token is required' });
      }
      
      // 验证旧token
      const decoded = jwt.verify(token, config.jwt.secret);
      
      // 生成新token
      const newToken = jwt.sign(
        { id: decoded.id, openid: decoded.openid },
        config.jwt.secret,
        { expiresIn: config.jwt.expiresIn }
      );
      
      res.json({ token: newToken });
    } catch (error) {
      console.error('Refresh token error:', error);
      res.status(401).json({ message: 'Invalid token' });
    }
  }
};

module.exports = authController;