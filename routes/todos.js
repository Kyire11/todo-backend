const express = require('express');
const todoController = require('../controllers/todoController');
const auth = require('../middleware/auth');

const router = express.Router();

// 应用JWT鉴权中间件
router.use(auth);

router.get('/', todoController.getTodos);
router.post('/', todoController.createTodo);
router.put('/:id', todoController.updateTodo);
router.delete('/:id', todoController.deleteTodo);

module.exports = router;