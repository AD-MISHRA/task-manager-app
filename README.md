# Task Manager Application

A full‑stack **Task Management Application** built using:

- **Backend:** Java 21, Spring Boot, JPA (Hibernate)
- **Frontend:** React + Vite (SPA)
- **Database:** H2 (in‑memory)
- **Testing:** Playwright (E2E example)
- **Architecture:** Production‑style layered design

---

## 📦 Project Structure

```
task-manager-app/
│
├── backend/        → Spring Boot REST API
├── frontend/       → React SPA
├── e2e/            → Playwright end‑to‑end tests
└── README.md
```

---

## 🚀 Features

### Backend
- RESTful Task APIs
- Hibernate ORM persistence
- Validation-ready entity structure
- Layered architecture:
  - Controller
  - Service
  - Repository
- H2 database (easy setup)

### Frontend
- Single Page Application (SPA)
- Task List View
- Create Task Form
- Delete Tasks
- React Router navigation
- API integration using Axios

### Testing
- Example Playwright E2E test demonstrating full user flow

---

## 🧱 Data Model

Task entity:

| Field | Type | Description |
|------|------|-------------|
| id | Integer | Primary key |
| title | String | Required (max 100) |
| description | String | Optional |
| completed | Boolean | Default false |
| dueDate | DateTime | Optional |

---

## ⚙️ Backend Setup

### Prerequisites
- Java 21
- Gradle

### Run Backend

```bash
cd backend
./gradlew bootRun
```

Backend starts at:

```
http://localhost:8080
```

### API Endpoints

| Method | Endpoint | Description |
|-------|---------|-------------|
| GET | /api/tasks | Get all tasks |
| POST | /api/tasks | Create task |
| PUT | /api/tasks/{id} | Update task |
| DELETE | /api/tasks/{id} | Delete task |

---

## 💻 Frontend Setup

### Prerequisites
- Node.js 18+

### Install & Run

```bash
cd frontend
npm install
npm start
```

Frontend runs at:

```
http://localhost:5173
```

---

## 🧪 Run End‑to‑End Tests

```bash
cd e2e
npx playwright test
```

---

## 🐳 (Optional) Production Improvements

Recommended enhancements:

- PostgreSQL instead of H2
- Docker + Docker Compose
- Global exception handling
- DTO validation annotations
- Pagination & sorting
- Swagger/OpenAPI docs
- CI/CD pipeline
- Centralized logging & monitoring

---

## 🧠 Design Decisions

- Clean layered architecture for maintainability
- REST best practices with clear separation of concerns
- React SPA for fast UI interactions
- ORM abstraction using Hibernate

---

## ✅ How to Demonstrate During Interview

Explain:

1. Entity → Repository → Service → Controller flow
2. API integration between React and Spring Boot
3. Separation of concerns
4. How scalability can be added (Docker, DB scaling, caching)

---

## 👨‍💻 Author

Prepared as a backend + frontend assessment demonstrating
production‑style Java backend engineering practices.