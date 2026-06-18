const express = require('express');
const {
  listItems,
  findItemById,
  createItem,
  updateItem,
  deleteItem,
} = require('./store');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Task 2 API is running',
    endpoints: [
      'GET /api/items',
      'GET /api/items/:id',
      'POST /api/items',
      'PATCH /api/items/:id',
      'DELETE /api/items/:id',
    ],
  });
});

app.get('/api/items', (req, res) => {
  res.json(listItems());
});

app.get('/api/items/:id', (req, res) => {
  const item = findItemById(req.params.id);

  if (!item) {
    return res.status(404).json({ message: 'Item not found' });
  }

  return res.json(item);
});

app.post('/api/items', (req, res) => {
  const { title, completed } = req.body;

  if (typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ message: 'title is required' });
  }

  const item = createItem({
    title: title.trim(),
    completed,
  });

  return res.status(201).json(item);
});

app.patch('/api/items/:id', (req, res) => {
  const item = updateItem(req.params.id, req.body);

  if (!item) {
    return res.status(404).json({ message: 'Item not found' });
  }

  return res.json(item);
});

app.delete('/api/items/:id', (req, res) => {
  const deleted = deleteItem(req.params.id);

  if (!deleted) {
    return res.status(404).json({ message: 'Item not found' });
  }

  return res.status(204).send();
});

module.exports = app;
