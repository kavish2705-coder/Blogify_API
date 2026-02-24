# Blogify API

A modular Express.js API for blog post management following clean architecture principles.

## Project Structure

```
blogify-api/
├── src/
│   ├── index.js
│   ├── routes/
│   │   ├── index.js
│   │   └── posts.routes.js
│   ├── controllers/
│   │   └── posts.controller.js
│   ├── middleware/
│   │   ├── errorHandler.js
│   │   └── validatePost.js
│   └── utils/
│       └── response.js
├── package.json
└── README.md
```

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Production

```bash
npm start
```

The server will run on `http://localhost:3000`

## API Endpoints

- `GET /api/v1/posts` - Get all posts
- `GET /api/v1/posts/:id` - Get post by ID
- `POST /api/v1/posts` - Create a new post
- `PUT /api/v1/posts/:id` - Update a post
- `DELETE /api/v1/posts/:id` - Delete a post

## Architecture Overview

- **index.js** - Application setup and server initialization
- **routes/** - Endpoint definitions and request routing
- **controllers/** - Business logic and response handling
- **middleware/** - Custom middleware (validation, error handling)
- **utils/** - Utility functions and helpers
