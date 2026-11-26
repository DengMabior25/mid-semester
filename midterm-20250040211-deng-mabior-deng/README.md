
# Coffee Shop Menu Management API

## Student Information

- **Name:** Deng Mabior Deng
- **NIM:** 20250040211
- **Project:** Midterm Project
- **Theme:** Coffee Shop Menu Management API
- **Technology:** Node.js and Express 5

## Project Description

This project is a REST API for managing coffee shop menu items.

The API allows users to view, add, update, delete, and filter menu items by category.

The application uses an in-memory JavaScript array to store data. It does not use a database.

## Technologies

- Node.js
- Express 5
- JavaScript
- Nodemon
- Postman or Thunder Client

## Project Structure

```text
midterm-20250040211-deng-mabior-deng/
│
├── index.js
├── middleware.js
├── package.json
├── package-lock.json
├── README.md
│
├── routes/
│   └── menus.js
│
└── screenshots/
```

## Installation

1. Open the project folder in VS Code.
2. Open the terminal.
3. Install the dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the API:

```text
http://localhost:3000
```

## API Routes

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Welcome message |
| GET | /menus | Get all menu items |
| GET | /menus/:id | Get a menu item by ID |
| POST | /menus | Add a new menu item |
| PUT | /menus/:id | Update a menu item |
| DELETE | /menus/:id | Delete a menu item |
| GET | /menus/category | Get all menu items |
| GET | /menus/category/:name | Filter by category |
| GET | /files/*path | Display wildcard path |
| GET | Any unknown URL | Return 404 error |

## Authentication

The DELETE route requires an authentication header.

Header:

```text
x-auth-token: coffee-secret-token
```

Without a valid token, the API returns HTTP 401 Unauthorized.

## Example POST Request

Endpoint:

```text
POST http://localhost:3000/menus
```

JSON body:

```json
{
    "name": "Caramel Macchiato",
    "category": "Coffee",
    "price": 35000,
    "stock": 10
}
```

## Important Notes

- Menu data is stored in a JavaScript array.
- New menu IDs are generated automatically.
- Invalid input returns HTTP 400.
- An item that does not exist returns HTTP 404.
- DELETE requires authentication.
- Data is reset when the server restarts because there is no database.

## Author

Deng Mabior Deng  
NIM: 20250040211
