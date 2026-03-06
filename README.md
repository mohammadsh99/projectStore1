# Project Store

A full-stack product management app with a React frontend and a Node.js/Express backend connected to MongoDB.

## Features

- View all products
- Create a new product
- Update an existing product
- Delete a product
- Responsive UI built with Chakra UI
- Global state management with Zustand

## Tech Stack

- Frontend: React 19, Vite, Chakra UI, React Router, Zustand
- Backend: Node.js, Express 5, Mongoose
- Database: MongoDB

## Project Structure

```text
projectStore1/
  backend/
    server.js
    config/db.js
    models/product.model.js
    routes/product.route.js
    routes/controllers/product.controller.js
  frontend/
    src/
  package.json
```

## Prerequisites

- Node.js (LTS recommended)
- npm
- MongoDB connection string

## Environment Variables

Create a `.env` file in the project root:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

## Installation

Install backend dependencies from the project root:

```bash
npm install
```

Install frontend dependencies:

```bash
npm install --prefix frontend
```

## Run the Project

Run backend (from project root):

```bash
npm run dev
```

Run frontend in another terminal:

```bash
npm run dev --prefix frontend
```

Frontend runs on Vite dev server (typically `http://localhost:5173`) and proxies `/api` requests to backend `http://localhost:5000`.

## API Base Route

- `/api/products`

## Notes

- This repository preserves the project code and structure as-is.
