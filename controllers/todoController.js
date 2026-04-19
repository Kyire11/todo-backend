const { Todo } = require('../models/sqlite');

const todoController = {
  async getTodos(req, res) {
    try {
      const todos = await Todo.findAll({
        where: { userId: req.user.id },
        order: [['createdAt', 'DESC']]
      });
      res.json(todos);
    } catch (error) {
      console.error('Get todos error:', error);
      res.status(500).json({ message: 'Failed to get todos' });
    }
  },
  
  async createTodo(req, res) {
    try {
      const { content } = req.body;
      if (!content) {
        return res.status(400).json({ message: 'Content is required' });
      }
      
      const todo = await Todo.create({
        userId: req.user.id,
        content
      });
      
      res.json(todo);
    } catch (error) {
      console.error('Create todo error:', error);
      res.status(500).json({ message: 'Failed to create todo' });
    }
  },
  
  async updateTodo(req, res) {
    try {
      const { id } = req.params;
      const { completed } = req.body;
      
      const todo = await Todo.findOne({
        where: { id, userId: req.user.id }
      });
      
      if (!todo) {
        return res.status(404).json({ message: 'Todo not found' });
      }
      
      todo.completed = completed;
      await todo.save();
      
      res.json(todo);
    } catch (error) {
      console.error('Update todo error:', error);
      res.status(500).json({ message: 'Failed to update todo' });
    }
  },
  
  async deleteTodo(req, res) {
    try {
      const { id } = req.params;
      
      const todo = await Todo.findOne({
        where: { id, userId: req.user.id }
      });
      
      if (!todo) {
        return res.status(404).json({ message: 'Todo not found' });
      }
      
      await todo.destroy();
      
      res.json({ success: true });
    } catch (error) {
      console.error('Delete todo error:', error);
      res.status(500).json({ message: 'Failed to delete todo' });
    }
  }
};

module.exports = todoController;