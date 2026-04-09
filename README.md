# TaskFlow - MERN Task Manager

TaskFlow is a full-stack MERN task management web application built for portfolio, CV, and interview use. It demonstrates authentication, protected routes, role-based authorization, CRUD operations, filtering, dashboard analytics, admin controls, and a responsive modern UI.

## Project Overview

TaskFlow helps users organize work, study, and personal tasks in one place. Each user can create and manage tasks with status, priority, category, due date, and tags. The app also includes an admin panel for managing users and system-wide tasks.

This project is designed to be:

- Beginner-friendly to read and explain
- Modular enough for real-world project structure
- Strong enough to showcase MERN fundamentals on GitHub or a resume

## Features

### Authentication and Authorization

- User registration
- User login
- JWT-based authentication
- Persistent login using `localStorage`
- Get current logged-in user on refresh
- Protected user routes
- Protected admin routes
- Role support: `user`, `admin`

### User Features

- View personal dashboard
- View and update profile information
- Change password
- View role and avatar placeholder

### Task Management

- Create task
- View all personal tasks
- View task details
- Update task
- Delete task
- Mark task as completed or reopen it
- Search by title or description
- Filter by status, priority, and category
- Sort by created date, due date, or priority
- Overdue task highlighting

### Dashboard

- Total task count
- Completed task count
- Pending task count
- In progress task count
- Overdue task count
- Completion percentage
- Recent tasks list
- Status distribution chart
- Priority distribution chart

### Admin Features

- View all users
- Delete users
- View all tasks in the system
- Delete any task
- View system stats

## Tech Stack

### Frontend

- React.js with Vite
- React Router DOM
- Context API
- Axios
- Tailwind CSS
- react-hot-toast
- react-icons
- recharts

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- dotenv

## Folder Structure

```text
TaskFlow/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seed/
│   ├── utils/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

## Database Models

### User

- `name`
- `email`
- `password`
- `role`
- `avatar`
- `timestamps`

### Task

- `title`
- `description`
- `status`
- `priority`
- `category`
- `dueDate`
- `tags`
- `user`
- `timestamps`

## Environment Variables

### Backend: `backend/.env`

Copy `backend/.env.example` to `backend/.env` and update the values.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskflow
JWT_SECRET=replace_with_a_strong_secret
ADMIN_NAME=TaskFlow Admin
ADMIN_EMAIL=admin@taskflow.com
ADMIN_PASSWORD=admin123
```

### Frontend: `frontend/.env`

Copy `frontend/.env.example` to `frontend/.env`.

```env
VITE_API_URL=http://localhost:5000/api
```

## Setup Instructions

### 1. Clone the project

```bash
git clone <your-repository-url>
cd TaskFlow
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Install frontend dependencies

```bash
cd ../frontend
npm install
```

### 4. Configure environment variables

- Create `backend/.env` from `backend/.env.example`
- Create `frontend/.env` from `frontend/.env.example`

### 5. Start MongoDB

Make sure MongoDB is running locally, or use a MongoDB Atlas connection string in `MONGO_URI`.

### 6. Run the backend

From the `backend` folder:

```bash
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

### 7. Run the frontend

From the `frontend` folder:

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

## Admin Setup Instructions

TaskFlow includes a seed script to create an admin account.

### Seed the admin user

From the `backend` folder:

```bash
npm run seed:admin
```

### Default admin credentials

If you keep the example values:

```text
Email: admin@taskflow.com
Password: admin123
```

You can change them through the backend `.env` file before running the seed script:

- `ADMIN_NAME`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`

### Seed behavior

- If the admin user does not exist, the script creates it
- If the admin user already exists, the script ensures the role is `admin`
- If `ADMIN_PASSWORD` is provided, it can also reset the existing admin password

### Manual fallback

If you do not want to use the seed script, you can manually change a user's `role` field in MongoDB from `user` to `admin`.

## Available Scripts

### Backend

```bash
npm run dev
npm start
npm run seed:admin
```

### Frontend

```bash
npm run dev
npm run build
npm run preview
```

## API Endpoints

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Users

- `PUT /api/users/profile`
- `PUT /api/users/change-password`

### Tasks

- `GET /api/tasks`
- `POST /api/tasks`
- `GET /api/tasks/:id`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`

Supported task query params:

- `search`
- `status`
- `priority`
- `category`
- `sortBy`
- `order`

Examples:

- `/api/tasks?search=react`
- `/api/tasks?status=Completed`
- `/api/tasks?priority=High`
- `/api/tasks?category=Work`
- `/api/tasks?sortBy=dueDate&order=asc`

### Admin

- `GET /api/admin/users`
- `DELETE /api/admin/users/:id`
- `GET /api/admin/tasks`
- `DELETE /api/admin/tasks/:id`
- `GET /api/admin/stats`

## How the App Works

### User flow

1. Register or log in
2. JWT token is saved in `localStorage`
3. Frontend loads current user from `/api/auth/me`
4. User accesses protected routes
5. User manages tasks and profile

### Admin flow

1. Admin logs in
2. Admin-only routes are protected on the frontend and backend
3. Admin can monitor stats, users, and all tasks

## Validation and Error Handling

### Backend

- Required field validation
- Email validation
- Password length validation
- Duplicate email protection
- Ownership checks for tasks
- Role checks for admin routes
- Centralized error handling middleware

### Frontend

- Required input checks
- Password confirmation validation
- Inline form error messages
- Toast notifications
- Loading states
- Empty states
- Delete confirmations

## Screenshots

Add screenshots here after running the project:

- Home page screenshot
- Login page screenshot
- User dashboard screenshot
- Task list screenshot
- Profile page screenshot
- Admin dashboard screenshot

## Build Notes

The frontend has been verified with:

```bash
npm run build
```

Vite may show a chunk-size warning because of dashboard and chart-related dependencies, but the app still builds successfully.

## Future Improvements

- Add pagination for admin tables
- Add task status drag-and-drop board
- Add dark mode
- Add profile image upload
- Add refresh token or httpOnly cookie auth
- Add unit and integration tests
- Add deployment instructions for Render, Railway, or Vercel
- Add activity logs and audit trail for admin actions

## Why This Project Is Good for a CV

- Demonstrates full-stack MERN fundamentals
- Shows authentication and authorization clearly
- Includes CRUD with filtering and search
- Uses charts and dashboard analytics
- Includes admin features and protected route logic
- Has a clean folder structure and reusable components

## License

This project is open for personal learning, portfolio use, and customization.
