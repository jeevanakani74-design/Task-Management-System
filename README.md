# Task Management System API

## Project Description
A RESTful Task Management System built using Node.js, Express.js, MongoDB and Mongoose.

This application allows users to create, view, update and delete tasks.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman
- JavaScript

## Features
- Create a new task
- Get all tasks
- Get a task by ID
- Update a task
- Delete a task
- Search tasks
- Filter tasks by status and priority
- Sort tasks
- Pagination
- Task statistics
- Error handling and validation

## Task Fields
- Title
- Description
- Status
- Priority
- Due Date
- Created At
- Updated At

## Installation

1. Clone the repository.

2. Install dependencies:

   npm install

3. Create a `.env` file:

   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/taskManagementDB

4. Start MongoDB.

5. Run the application:

   npm run dev

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/tasks | Create task |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get task by ID |
| PATCH | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |
| GET | /api/tasks/stats | Get task statistics |

## Testing
All API endpoints can be tested using Postman.

## Developer
Jeevanakani P.