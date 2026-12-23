# GYMPRO — Gym Management System

A full-stack web application for managing gym operations through a centralized, secure, and organized platform.

GYMPRO is designed to simplify gym administration by bringing essential management activities into one system, including user management, memberships, trainers, classes, attendance, and financial records.

## Project Overview

The system consists of two independent applications:

- **Backend:** A Go-based REST API responsible for business logic, authentication, authorization, and database operations.
- **Frontend:** A React-based application providing the user interface, application state management, and interaction with backend services.
- **Database:** PostgreSQL for structured and reliable data persistence.

## Key Features

- User authentication and access control.
- Gym member management.
- Membership plan management.
- Trainer management.
- Class and schedule management.
- Attendance management.
- Monthly fee and payment records.
- Dashboard and administrative operations.
- Centralized data management through backend APIs.

## Technology Stack

| Layer | Technologies |
|---|---|
| Backend | Go, Gin |
| Database | PostgreSQL |
| Authentication | JWT |
| Frontend | React, JavaScript |
| State Management | Zustand |
| HTTP Client | Axios |
| UI | Tailwind CSS, shadcn/ui |
| Version Control | Git, GitHub |

## Architecture

GYMPRO follows a separated frontend and backend architecture with a layered backend structure.

**Backend Layers**

- `handler/` — HTTP request handling.
- `service/` — Application business logic.
- `repo/` — Database operations.
- `models/` — Database entities.
- `dtos/` — Request and response structures.
- `helpers/` — Reusable utilities.
- `infra/` — Database and application configuration.

**Frontend Layers**

- `types/` — Application data structures.
- `store/` — Global state management.
- `pages/` — Application screens.
- `components/` — Reusable UI components.
- `services/` — Backend API communication.
- `routes/` — Application navigation.

## Repository Structure

```text
GYm-managment/
├── backend/
│   ├── dtos/
│   ├── handler/
│   ├── helpers/
│   ├── infra/
│   ├── models/
│   ├── repo/
│   ├── service/
│   ├── main.go
│   └── go.mod
│
├── front-end/
│   ├── src/
│   │   ├── types/
│   │   ├── store/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── services/
│   │   └── routes/
│   └── package.json
│
└── README.md
```

## Getting Started

### Prerequisites

- Go
- Node.js and npm
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Hamse-abdi202/GYm-managment.git

cd GYm-managment
```

### 2. Backend Setup

```bash
cd backend

go mod download
```

Configure your PostgreSQL connection and authentication secrets in the backend `.env` file.

Start the backend:

```bash
go run .
```

### 3. Frontend Setup

Open a new terminal:

```bash
cd front-end

npm install

npm run dev
```

Open the development URL provided by Vite.

## Security

The application incorporates security practices such as:

- JWT-based authentication.
- Role-based access control.
- Secure password handling.
- Request validation.
- Environment-based configuration.
- Protected backend resources.

## Development Principles

- Clean and maintainable code.
- Separation of concerns.
- Reusable components and services.
- Consistent API communication.
- Structured database operations.
- Scalable application architecture.

## Future Improvements

- Advanced reporting and analytics.
- Automated membership renewal.
- Payment gateway integration.
- Notification management.
- Production deployment and containerization.


*GYMPRO — Simplifying Gym Operations Through Technology.*
