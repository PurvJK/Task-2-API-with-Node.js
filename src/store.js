const { randomUUID } = require('crypto');

const items = [
  {
    id: randomUUID(),
    title: 'Learn Express basics',
    completed: false,
  },
  {
    id: randomUUID(),
    title: 'Test the API in Postman',
    completed: false,
  },
];

function listItems() {
  return items;
}

function findItemById(id) {
  return items.find((item) => item.id === id);
}

function createItem(data) {
  const item = {
    id: randomUUID(),
    title: data.title,
    completed: Boolean(data.completed),
  };

  items.push(item);
  return item;
}

function updateItem(id, data) {
  const item = findItemById(id);

  if (!item) {
    return null;
  }

  if (typeof data.title === 'string') {
    item.title = data.title;
  }

  if (typeof data.completed === 'boolean') {
    item.completed = data.completed;
  }

  return item;
}

function deleteItem(id) {
  const index = items.findIndex((item) => item.id === id);

  if (index === -1) {
    return false;
  }

  items.splice(index, 1);
  return true;
}

module.exports = {
  listItems,
  findItemById,
  createItem,
  updateItem,
  deleteItem,
};
