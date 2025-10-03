const express = require('express');
const { Todo } = require('./models');
const router = express.Router();

router.get('/todos', async (req, res) => {
  const todos = await Todo.findAll();
  res.json(todos);
});

router.post('/todos', async (req, res) => {
  const todo = await Todo.create({ title: req.body.title });
  res.json(todo);
});

router.patch('/todos/:id/toggle', async (req, res) => {
  const todo = await Todo.findByPk(req.params.id);
  if (todo) {
    todo.completed = !todo.completed;
    await todo.save();
    res.json(todo);
  } else {
    res.status(404).send('Not Found');
  }
});

router.delete('/todos/:id', async (req, res) => {
  const deleted = await Todo.destroy({ where: { id: req.params.id } });
  res.json({ deleted });
});

module.exports = router;