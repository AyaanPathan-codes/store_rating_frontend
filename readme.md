# 🏪 Store Rating Platform

A full-stack Store Rating Platform that allows users to discover stores, submit ratings, and manage store-related activities through role-based dashboards.

The application provides separate functionalities for **System Administrators, Normal Users, and Store Owners**, with authentication and role-based access control.

## 🔗 Project Repositories

| Component | Repository                                                                         | Tech Stack               |
| --------- | ---------------------------------------------------------------------------------- | ------------------------ |
| Frontend  | [store_rating_frontend](https://github.com/AyaanPathan-codes/store_rating_frontend) | React, Vite              |
| Backend   | [store_rating](https://github.com/AyaanPathan-codes/store_rating)                   | Node.js, Express, Prisma |

## ✨ Features

### 🔐 Authentication & Authorization

- User registration and login.
- JWT-based authentication.
- Role-based access control.
- Protected routes.
- Password management.

### 👨‍💻 Admin Dashboard

- View platform statistics.
- Manage users.
- Add new users and assign roles.
- Manage stores.
- Add new stores.
- Filter and sort users and stores.

### 👤 Normal User

- Browse available stores.
- Search stores by name and address.
- View store ratings.
- Submit ratings.
- Update previously submitted ratings.

### 🏬 Store Owner

- Dedicated owner dashboard.
- View store average ratings.
- View users who rated their store.
- Sort rating information.

## 🛠️ Tech Stack

### Frontend

- React 19
- Vite
- React Router
- Axios
- Tailwind CSS 4

### Backend

- Node.js
- Express.js 5
- Prisma ORM 7
- JWT Authentication
- bcrypt
- Zod Validation

### Database

- MySQL / MariaDB-compatible database
- Prisma ORM for database operations

## 📸 Screenshots

### Home Page

![Home Page](./sc/Login.png)

### Admin Dashboard

![Admin Dashboard](./sc/Admin.png)<img alt="Home Page" src="./sc/Admin1.png" width="800">

### User Dashboard

![User Dashboard](./sc/User.png)

### Store Owner Dashboard

![Store Owner Dashboard](./sc/Owner.png)

<img alt="" src="./sc/Owner1.png" width="800">

## 🏗️ Project Architecture

The application follows a separate frontend and backend architecture.

```text
store-rating-platform/
│
├── store_rating_frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── api/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   ├── index.html
│   └── package.json
│
└── store_rating/
    ├── prisma/
    ├── scripts/
    ├── src/
    │   ├── config/
    │   ├── routes/
    │   ├── controllers/
    │   ├── middleware/
    │   └── server.js
    └── package.json
```

## 🗄️ Database Design

The application uses three primary entities:

| Model  | Description                                     |
| ------ | ----------------------------------------------- |
| User   | Stores user information, credentials, and roles |
| Store  | Stores store information and owner details      |
| Rating | Stores ratings submitted by users               |

### User Roles

- `ADMIN` – Manages users, stores, and platform statistics.
- `USER` – Browses stores and submits ratings.
- `OWNER` – Views store ratings and customer feedback.

Each user can submit one rating per store. Existing ratings can be updated.

## 🚀 Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MySQL or MariaDB
- Git

### 1. Clone the repositories

```bash
git clone https://github.com/AyaanPathan-codes/store_rating_frontend.git

git clone https://github.com/AyaanPathan-codes/store_rating.git
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd store_rating
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the backend root directory:

```env
PORT=5000
JWT_SECRET=your_secure_secret
CLIENT_URL=http://localhost:5173
DATABASE_URL="your_database_connection_url"
```

Configure `DATABASE_URL` with your MySQL/MariaDB database credentials.

Generate Prisma Client:

```bash
npm run db:generate
```

Run database migrations:

```bash
npm run db:migrate
```

Seed the database:

```bash
npm run db:seed
```

Start the backend server:

```bash
npm run dev
```

Backend API will run at:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd store_rating_frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend will be available at:

```text
http://localhost:5173
```

## 🔌 API Endpoints

All API endpoints use the `/api` base path.

| Method | Endpoint                   | Access        |
| ------ | -------------------------- | ------------- |
| POST   | `/api/auth/signup`       | Public        |
| POST   | `/api/auth/login`        | Public        |
| GET    | `/api/auth/me`           | Authenticated |
| PUT    | `/api/auth/password`     | Authenticated |
| GET    | `/api/admin/dashboard`   | Admin         |
| GET    | `/api/admin/users`       | Admin         |
| POST   | `/api/admin/users`       | Admin         |
| GET    | `/api/admin/users/:id`   | Admin         |
| GET    | `/api/admin/stores`      | Admin         |
| POST   | `/api/admin/stores`      | Admin         |
| GET    | `/api/stores`            | Normal User   |
| PUT    | `/api/stores/:id/rating` | Normal User   |
| GET    | `/api/owner/dashboard`   | Store Owner   |

## 🧪 Available Backend Scripts

| Command                 | Description                |
| ----------------------- | -------------------------- |
| `npm run dev`         | Start development server   |
| `npm start`           | Start production server    |
| `npm run db:generate` | Generate Prisma Client     |
| `npm run db:migrate`  | Run database migrations    |
| `npm run db:seed`     | Seed initial database data |
| `npm run db:studio`   | Open Prisma Studio         |
| `npm run test:api`    | Run API tests              |

## 🔒 Security

- JWT-based authentication.
- Password hashing using bcrypt.
- Role-based authorization.
- Protected frontend routes.
- Server-side request validation using Zod.
- CORS configuration.

## 🎯 Learning Objectives

This project helped explore and implement:

- Full-stack application development.
- REST API development.
- Authentication and authorization.
- Role-based access control (RBAC).
- Relational database design.
- Prisma ORM and database migrations.
- React Context API.
- Frontend and backend integration.
- API validation and error handling.

## 👨‍💻 Author

**Ayaan Pathan**

- GitHub: [@AyaanPathan-codes](https://github.com/AyaanPathan-codes)

---

⭐ If you find this project useful, consider giving it a star!
