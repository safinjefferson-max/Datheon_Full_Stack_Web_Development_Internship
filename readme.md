# Task Manager

A full-stack Task Manager application built with React, Node.js, Express, and MySQL.

The application allows users to create, update, delete, and manage tasks while tracking their completion status, category, and due date.

## Features

- Add new tasks
- Select a task category
- Set a due date
- Mark tasks as completed
- Completion status persists after page refresh
- Edit existing tasks
- Delete tasks
- Filter tasks
- View completed and pending tasks
- View task statistics
- Responsive user interface
- MySQL database for persistent data storage

## Technologies Used

### Frontend

- React
- Axios
- CSS

### Backend

- Node.js
- Express.js
- MySQL
- CORS

### Database

- MySQL

## Project Structure

```text
Task Manager/
│
├── frontend/
│   ├── src/
│   │   ├── App.js
│   │   ├── Home.js
│   │   └── ...
│   ├── package.json
│   └── ...
│
├── backend/
│   ├── server.js
│   ├── package.json
│   └── ...
│
├── README.md
└── .gitignore
```

## Database Setup

Create a MySQL database and select it before creating the table.

```sql
CREATE DATABASE taskmanager;
USE taskmanager;
```

Create the tasks table:

```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    task VARCHAR(255),
    category VARCHAR(100),
    duedate DATE NOT NULL,
    completed BOOLEAN NOT NULL DEFAULT FALSE
);
```
**Database Design Note**

The table is intentionally named `users` instead of `tasks`. This was a conscious naming decision during development. Although the table stores task-related records rather than user account information, the name `users` was retained throughout the project to maintain consistency with the existing implementation.

The `completed` column stores whether a task is completed or not.

- `FALSE` = pending
- `TRUE` = completed

## Backend Setup

Open a terminal inside the `backend` folder.

Install the required packages:

```bash
npm install
```

Configure the MySQL database connection in the backend according to your local MySQL setup.

Then start the backend:

```bash
node server.js
```

The backend runs on:

```text
http://localhost:5000
```

## Frontend Setup

Open another terminal inside the `frontend` folder.

Install the required packages:

```bash
npm install
```

Start the React application:

```bash
npm start
```

The frontend will normally run on:

```text
http://localhost:3000
```

## How It Works

The React frontend communicates with the Express backend using Axios.

The backend receives requests from the frontend and performs CRUD operations on the MySQL database.

### CRUD Operations

- **Create** — Add a new task
- **Read** — Retrieve tasks from the database
- **Update** — Edit task details or completion status
- **Delete** — Remove a task

The completed status is stored in the database, so the checkbox state remains available after refreshing the page.

## Running the Project

Start the backend first:

```bash
cd backend
npm install
node server.js
```

Then start the frontend in a separate terminal:

```bash
cd frontend
npm install
npm start
```

Open the frontend in your browser:

```text
http://localhost:3000
```

## Notes

This project is intended to run locally.

Make sure MySQL is running before starting the backend and that the backend database configuration matches your local MySQL setup.