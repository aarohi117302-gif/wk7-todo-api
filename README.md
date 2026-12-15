# Week 7 - Collaborative To-Do List API

A RESTful API for managing tasks in a collaborative To-Do List application. This project is built using **Node.js, Express.js, MongoDB, and Mongoose**. It supports creating, retrieving, updating, filtering, and deleting tasks through HTTP requests.

## Technologies Used

- **Node.js** – JavaScript runtime environment.
- **Express.js** – Backend framework for building REST API endpoints.
- **MongoDB** – Database for persistent task storage.
- **Mongoose** – Object Data Modeling (ODM) library for MongoDB.
- **Dotenv** – Environment variable management.
- **Nodemon** – Automatically restarts the server during development.

## Project Structure

```text
wk7todoapi/
├── config/
│   └── db.js
├── middleware/
│   └── errorHandler.js
├── models/
│   └── Task.js
├── routes/
│   └── tasks.js
├── .env
├── .env.example
├── .gitignore
├── api.http
├── app.js
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd wk7todoapi
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB connection string with your own database URI.

### 4. Start the Server

For normal execution:

```bash
npm start
```

For development with automatic restarting:

```bash
npm run dev
```

The server will run at:

```text
http://localhost:5000
```

## API Endpoints

All endpoints use the base URL:

`http://localhost:5000/api/tasks`

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a new task |
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/:id` | Retrieve a task by ID |
| PATCH | `/api/tasks/:id` | Update an existing task |
| DELETE | `/api/tasks/:id` | Delete a task |

### Task Filtering

Tasks can be filtered by completion status:

```text
GET /api/tasks?completed=true
GET /api/tasks?completed=false
```

## Example Request Body

The following JSON payload can be used to create a new task or update an existing task.

```json
{
  "title": "Finish Week 7 Assignment",
  "description": "Complete the REST API project",
  "isCompleted": false,
  "dueDate": "2026-12-20"
}
```

## Task Data Model

Each task contains the following attributes:

| Attribute | Data Type | Description |
|---|---|---|
| id | ObjectId | Unique task identifier |
| title | String | Required task title (maximum 100 characters) |
| description | String | Optional task description |
| isCompleted | Boolean | Task completion status (default: false) |
| dueDate | Date | Optional task deadline |
| createdAt | Date | Task creation timestamp |
| updatedAt | Date | Last modification timestamp |

## Error Handling and HTTP Status Codes

The API uses appropriate HTTP status codes to communicate request results.

- **200 OK** – Request completed successfully.
- **201 Created** – New task created successfully.
- **204 No Content** – Task deleted successfully without a response body.
- **400 Bad Request** – Invalid request or missing required information.
- **404 Not Found** – Requested task does not exist.
- **500 Internal Server Error** – Unexpected server or database error.

## API Testing

The API can be tested using:

- Postman
- VS Code REST Client extension using the `api.http` file.

All five CRUD operations should be tested to verify that the endpoints work correctly and that task data is stored persistently in MongoDB.

## Security

- Environment variables are stored in `.env`.
- The `.env` file is excluded from Git using `.gitignore`.
- A `.env.example` file provides the required environment variable structure without exposing credentials.
- Global error-handling middleware manages unexpected application errors.

## Author

**Aarohi Bhattarai**

Week 7 Practical Assignment

Collaborative To-Do List REST API
