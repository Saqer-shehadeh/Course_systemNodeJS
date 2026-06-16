# Course System API

A robust RESTful API for managing an online course system, built using **Node.js**, **Express**, **Sequelize ORM**, and **MySQL**. It features complete user authentication with email verification, course management, course enrollment, and a review system.

---

## 🚀 Features

- **User Authentication**: Secure user registration and login using JWT tokens and password hashing via `bcrypt`.
- **Email Verification**: OTP verification sent through Gmail (`nodemailer`) upon registration to confirm user emails.
- **Role-Based Access Control (RBAC)**: Distinct permissions for `admin` and `student` roles.
- **Course Management**: Full CRUD operations for courses, including support for soft delete.
- **Enrollment System**: Enroll students in courses, track course enrollments, and retrieve a student's enrolled courses.
- **Review System**: Allows enrolled students to leave reviews and comments on courses, with administration controls to moderate/delete reviews.

---

## 🛠️ Tech Stack & Dependencies

- **Runtime**: Node.js
- **Framework**: Express.js
- **ORM**: Sequelize
- **Database**: MySQL (using `mysql2`)
- **Security**: `bcrypt` (password hashing), `jsonwebtoken` (JWT auth)
- **Utilities**: `nanoid` (OTP generation), `nodemailer` (email notifications), `dotenv` (environment variables config)

---

## 📁 Project Structure

The project implements a clean **Controller-Service-Data** (layered) architecture:

```text
Course_systemNodeJS/
├── database/
│   ├── models/
│   │   ├── course.model.js      # Course Sequelize model
│   │   ├── enrollment.model.js  # Course enrollment junction model
│   │   ├── review.model.js      # Course review model
│   │   └── user.model.js        # User model (student/admin)
│   ├── associations.js          # Defines relations between database models
│   ├── config.js                # Database Sequelize configuration connection instance
│   ├── connection.js            # DB connection sync mechanism (alter: true)
│   └── roles.js                 # System roles definition (admin, student)
├── src/
│   ├── middlewares/
│   │   ├── authMiddleware.js    # JWT verification & RBAC middleware
│   │   └── glopalErrorHAndler.js # Express global error handling middleware
│   ├── modules/
│   │   ├── auth/                # Authentication module files (routes, controller, service, data access)
│   │   ├── course/              # Course management module files
│   │   ├── enrollments/         # Student enrollments module files
│   │   └── review/              # Course reviews module files
│   ├── utils/
│   │   ├── jwt/
│   │   │   └── generetetoken.js # JWT signing helper
│   │   ├── mail/
│   │   │   └── nodemailer.js    # Nodemailer email sender setup
│   │   ├── AppError.js          # Custom Operational Error helper class
│   │   ├── asyncHandler.js      # Middleware wrapper to catch async handler errors
│   │   ├── crypt.js             # Bcrypt hashing & comparing utility
│   │   └── generateDoce.js      # Random character OTP generator
│   └── routes.js                # Application entry routing initialization
├── index.js                     # Main entrypoint
├── package.json                 # Project dependencies & scripts
└── .gitignore
```

---

## ⚙️ Setup & Installation

### 1. Clone the repository
```bash
git clone https://github.com/Saqer-shehadeh/Course_systemNodeJS.git
cd Course_systemNodeJS
```

### 2. Install dependencies
```bash
npm install
```

### 3. Setup environment variables
Create a `.env` file in the root directory and add the following keys:
```env
PORT=5000
DB_NAME=course_system_db
DB_USER=root
DB_PASS=your_db_password
DB_HOST=127.0.0.1
DB_DIALECT=mysql
JWT_SECRET=your_jwt_secret_key
SALT=10
EMAIL_USER=your_gmail_address@gmail.com
EMAIL_PASS=your_gmail_app_password
```

### 4. Run the application
Run the development server using:
```bash
npm run dev
```

---

## 🛢️ Database Schema & Associations

- **User**: Standard users containing columns: `id`, `name`, `email`, `password`, `status` (`active`, `inactive`), `role` (`student`, `admin`), `isConfirmed` (`true`/`false`), `code` (verification OTP code).
- **Course**: Contains columns: `id`, `title`, `description`, `price`, `isDeleted`.
- **Enrollment**: Many-to-Many junction table joining `User` and `Course` (`UserId`, `CourseId`).
- **Review**: Contains columns: `id`, `comment`, `courseid`, `userid`.

### Relations (from [associations.js](file:///c:/Users/saqer/OneDrive/Desktop/CourseSystem/Course_systemNodeJS/database/associations.js)):
* **Users** and **Courses** have a Many-to-Many relationship through the **Enrollment** table.
* **Enrollment** belongs to **User** (`UserId`) and **Course** (`CourseId`).
* **User** has many **Reviews** (`userid`), and **Review** belongs to **User**.
* **Course** has many **Reviews** (`courseid`), and **Review** belongs to **Course**.

---

## 🔌 API Documentation

### 🔑 Authentication Module (`/auth`)

| Method | Endpoint | Access Control | Request Body | Description |
|:---|:---|:---|:---|:---|
| **POST** | `/auth/register` | Public | `{ name, email, password, role? }` | Register a new user. Role defaults to `student`. Sends email OTP. |
| **POST** | `/auth/confirmeEmail` | Public | `{ email, code }` | Verify account via email using OTP code. |
| **POST** | `/auth/login` | Public | `{ email, password }` | Login user. Requires email confirmation first. Returns JWT token. |

---

### 📚 Course Module (`/courses`)

*Requires `Authorization` header with token.*

| Method | Endpoint | Access Control | Request Body | Description |
|:---|:---|:---|:---|:---|
| **POST** | `/courses` | `admin` | `{ title, description?, price }` | Create a new course. |
| **GET** | `/courses` | Public | None | Retrieve list of all non-deleted courses. |
| **GET** | `/courses/:id` | Public | None | Retrieve details of a specific course. |
| **PATCH** | `/courses/:id` | `admin` | `{ title?, description?, price? }` | Edit fields of a course. |
| **DELETE** | `/courses/:id` | `admin` | None | Permanently delete (hard-delete) a course. |
| **PATCH** | `/courses/soft/:id` | `admin` | None | Soft-delete a course (sets `isDeleted = true`). |

---

### 📝 Enrollment Module (`/enrollment`)

*Requires `Authorization` header with token.*

| Method | Endpoint | Access Control | Request Body | Description |
|:---|:---|:---|:---|:---|
| **POST** | `/enrollment/courses/:id/enroll` | `student`, `admin` | None | Enrolls the authenticated user in the course. |
| **GET** | `/enrollment/my-courses` | `student`, `admin` | None | Retrieves all courses the authenticated user is enrolled in. |

---

### 💬 Review Module (`/review`)

*Requires `Authorization` header with token for mutations.*

| Method | Endpoint | Access Control | Request Body | Description |
|:---|:---|:---|:---|:---|
| **POST** | `/review/courses/:id` | `student`, `admin` | `{ comment }` | Submit a comment/review on a course. User must be enrolled. |
| **GET** | `/review/courses/:id` | Public | None | Retrieve all comments/reviews for a course. |
| **DELETE** | `/review/:id` | `admin` | None | Delete a comment/review. |

---

## 🔍 Technical Implementation Notes & Known Issues

During codebase review, the following implementation behaviors and potential bugs were identified:

1. **Authorization Header Format**: The `authenticateJWT` middleware expects the JWT token directly in the `Authorization` header (e.g. `req.headers.authorization`) without the standard `Bearer` prefix.
2. **Review Enrollment Check Bug**: In [review.service.js](file:///c:/Users/saqer/OneDrive/Desktop/CourseSystem/Course_systemNodeJS/src/modules/review/review.service.js#L6), the check for enrollment calls `findEnrollment({ userId, courseId })` as a single object argument. However, `findEnrollment` is defined in [enrollment.data.js](file:///c:/Users/saqer/OneDrive/Desktop/CourseSystem/Course_systemNodeJS/src/modules/enrollments/enrollment.data.js#L4) with positional arguments `(userId, courseId)`. This causes the database query to fail to locate the user's enrollment record correctly.
3. **Database Casing Mismatch in Reviews**: The columns defined in [review.model.js](file:///c:/Users/saqer/OneDrive/Desktop/CourseSystem/Course_systemNodeJS/database/models/review.model.js#L19-L25) are lowercase `courseid` and `userid`. However, database queries inside `review.data.js` look for camelCased `courseId` and `userId`. This may cause review queries or creations to throw Sequelize column errors.
4. **AppError Returns vs Throws**: In `course.service.js`, the `createCourse` function returns an `AppError` instance using `return new AppError(...)` instead of `throw new AppError(...)`. Returning the error object prevents it from triggering the global error middleware, causing the response to succeed containing the error object rather than sending a `400 Bad Request` status code.
5. **Missing Async Handling on Course/Enrollment Controllers**: Some controller route exports (e.g. `deleteCourse` and `softDelete` in `course.router.js`, and the endpoints in `enrollment.router.js`) do not wrap their async controller calls inside `asyncHandler(...)`. Any unhandled promise rejection or error inside these routes can cause the Node.js server process to crash or remain hanging.
