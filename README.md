# HireHub Backend

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![Multer](https://img.shields.io/badge/Multer-FF6F00?style=for-the-badge)

HireHub Backend is a RESTful API for a job portal built using Node.js, Express.js, MongoDB, and Mongoose.

The project allows students to browse and apply for jobs while employers can create job postings, manage applications, and update application statuses. It was built to learn backend development by implementing real-world features such as authentication, authorization, file uploads, pagination, and REST API design.

**Project Status:** Backend complete. React frontend coming soon.

---

## Features

### Authentication
- User registration
- User login
- JWT authentication
- Password hashing with bcrypt
- Protected routes
- Role-based authorization (Student & Employer)

### Job Management
- Create, update, and delete jobs
- View all jobs
- View individual job details
- Employer dashboard to view posted jobs

### Applications
- Apply for jobs
- Prevent duplicate applications
- View applications submitted by a student
- Employers can view applicants for their jobs
- Update application status

### Search and Pagination
- Search jobs by title
- Filter by location
- Filter by job type
- Filter by experience level
- Pagination with page and limit

### Profile Management
- View and update profile
- Upload resume (PDF)
- Upload profile picture

### Additional Features
- Centralized error handling
- File uploads using Multer
- Static file serving
- Ownership and authorization checks

---

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Multer

---

## Folder Structure

```text
backend/
│
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── uploads/
│   ├── profilePictures/
│   └── resumes/
│
├── app.js
├── package.json
├── .env.example
└── .gitignore
```

---

## Getting Started

Clone the repository:

```bash
git clone https://github.com/Khanak-Guptaa/hirehub-backend.git
```

Move into the project:

```bash
cd hirehub-backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file using `.env.example`.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the development server:

```bash
npm run dev
```

---

## API Endpoints

### Authentication

| Method | Endpoint |
|--------|----------|
| POST | `/api/auth/register` |
| POST | `/api/auth/login` |
| GET | `/api/auth/profile` |
| PATCH | `/api/auth/profile` |
| PATCH | `/api/auth/resume` |
| PATCH | `/api/auth/profile-picture` |

### Jobs

| Method | Endpoint |
|--------|----------|
| GET | `/api/jobs` |
| GET | `/api/jobs/:id` |
| POST | `/api/jobs` |
| PATCH | `/api/jobs/:id` |
| DELETE | `/api/jobs/:id` |
| GET | `/api/jobs/my-jobs` |

### Applications

| Method | Endpoint |
|--------|----------|
| POST | `/api/applications/:jobId` |
| GET | `/api/applications/my-applications` |
| GET | `/api/applications/job/:jobId` |
| PATCH | `/api/applications/:applicationId` |

---

## Concepts Practiced

- MVC Architecture
- RESTful API Design
- JWT Authentication
- Role-Based Authorization
- Express Middleware
- MongoDB Relationships
- ObjectId References
- Nested Populate
- Search and Filtering
- Pagination
- File Uploads with Multer
- Static File Serving
- Error Handling
- Ownership Checks

---

## Future Improvements

- Deploy backend on Render
- Build React frontend
- Add API documentation
- Add automated testing

---

## About

This project was built as part of my backend development learning journey. The goal was to understand how a backend application is structured rather than simply building features. Throughout the project I learned about Express middleware, authentication, authorization, MongoDB relationships, request handling, REST API design, and backend architecture.
