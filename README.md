# 🎫 SupportDesk

### Customer support ticket management, made simple.

SupportDesk is a full-stack ticket management app built as a hands-on learning
project. Create, search, filter, prioritize, and track customer support tickets
through a responsive interface backed by a REST API.

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white">
  <img alt="Node.js" src="https://img.shields.io/badge/Node.js-ESM-339933?logo=nodedotjs&logoColor=white">
  <img alt="MongoDB" src="https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white">
</p>

## ✨ Features

- 📝 Create, view, update, and delete support tickets
- 🚦 Set ticket priorities: **Low**, **Medium**, or **High**
- 📌 Track status: **Open**, **In Progress**, or **Resolved**
- 🔎 Search by ticket title or customer email
- 🧰 Filter tickets by status and priority
- 📊 View dashboard ticket statistics
- ✅ Validate input on the frontend and backend with Zod
- 🛡️ Handle API errors centrally
- 📱 Use the app on desktop or mobile with a responsive interface

## 🧰 Tech Stack

| Area | Technologies |
| --- | --- |
| Frontend | React, TypeScript, Vite, Tailwind CSS, Axios, Zod |
| Backend | Node.js, Express, TypeScript, Zod |
| Database | MongoDB, Mongoose |

## 🏗️ How It Fits Together

```mermaid
flowchart LR
    U[👤 User] --> F[⚛️ React frontend]
    F -->|Axios / REST| R[🚏 Express routes]
    R --> V[✅ Validation middleware]
    V --> C[🎮 Controllers]
    C --> S[⚙️ Services]
    S --> M[📦 Mongoose models]
    M --> D[(🍃 MongoDB)]
```

## 🚀 Getting Started

### Prerequisites

- Node.js and npm (use a Node.js version supported by the installed Vite version)
- MongoDB Community Server or a MongoDB Atlas connection

### 1. Get the project

```bash
git clone <your-repository-url>
cd <project-folder>
```

### 2. Configure and run the backend

In a terminal at the project root:

```bash
cd backend
npm ci
```

Create `backend/.env` using `backend/.env.example`:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/support_ticket_db
CLIENT_URL=http://localhost:5173
```

Start the API:

```bash
npm run dev
```

### 3. Configure and run the frontend

Open a second terminal at the project root:

```bash
cd frontend
npm ci
```

Create `frontend/.env` using `frontend/.env.example`:

```env
VITE_API_URL=http://localhost:3000/api
```

Start the app:

```bash
npm run dev
```

Open the local URL printed by Vite (by default, <http://localhost:5173>).

## 🔌 API

All ticket endpoints are under `/api/tickets`.

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Check API health |
| `GET` | `/api/tickets` | List tickets; accepts `search`, `status`, and `priority` query filters |
| `GET` | `/api/tickets/stats` | Get dashboard statistics |
| `GET` | `/api/tickets/:id` | Get one ticket |
| `POST` | `/api/tickets` | Create a ticket |
| `PATCH` | `/api/tickets/:id` | Update a ticket |
| `DELETE` | `/api/tickets/:id` | Delete a ticket |

## 🧠 What This Project Practices

- React components, hooks, and controlled forms
- TypeScript types and interfaces
- REST API design and Express middleware
- MongoDB CRUD operations with Mongoose
- Shared runtime validation patterns with Zod
- Layered backend structure and error handling
- Connecting a frontend to a backend API

## 🛣️ Possible Next Steps

- Authentication and authorization
- Ticket assignment and comments
- Pagination
- Email notifications
- Automated tests
- Docker setup and cloud deployment

## 📌 Project Status

This is a local-development learning project. Add appropriate security,
testing, monitoring, and operational safeguards before using it in production.

## 👋 Author

**Manish Singh**
