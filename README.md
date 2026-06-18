# Task 2: Simple REST API with Node.js + Express

This project is a small REST API built with Node.js and Express. It keeps data in memory, which makes it easy to demo and test in Postman.

## Features

- Get all items
- Get one item by ID
- Create an item
- Update an item
- Delete an item

## API Endpoints

### `GET /`
Returns a small status payload and endpoint list.

### `GET /api/items`
Returns all items.

### `GET /api/items/:id`
Returns a single item by ID.

### `POST /api/items`
Creates a new item.

### `PATCH /api/items/:id`
Updates an existing item.

### `DELETE /api/items/:id`
Deletes an item.



## Testing with Postman

<img src="images/1.png" width="500">

### 1. GET All Items

<img src="images/2.png" width="500">

### 2. POST Create Item


```json
{
   "title": "Task-2 : create APIs",
   "completed": true
}
```
<img src="images/4.png" width="500">

### 3. GET One Item

1. Select the `GET One Item` request.
2. Paste the `id` from the created item into the `itemId` variable.

<img src="images/3.png" width="500">

### 4. PATCH Update Item

```json
{
   "title": "Updated item title",
   "completed": true
}
```
<img src="images/6.png" width="500">


### 5. DELETE Item

1. Select the `DELETE Item` request.
2. Paste the same `id` into the `itemId` variable.
3. Click `Send`.
4. The API should return `204 No Content`.

<img src="images/5.png" width="500">

If you prefer to test manually, use `http://localhost:7000/api/items` as the base URL.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the server:

   ```bash
   npm run dev
   ```

   or

   ```bash
   npm start
   ```

3. Open the API at:

   ```
   http://localhost:7000
   ```
