# Full-Stack Task Manager (React + FastAPI + Docker)

A containerized CRUD application demonstrating a decoupled architecture, built as part of my MCS (Master of Computer Science) portfolio.

## 🛠 Tech Stack
- **Frontend:** React.js (Vite), Axios, CSS3
- **Backend:** Python (FastAPI), Uvicorn, Pydantic
- **Infrastructure:** Docker, Docker Compose

## 🏗 Architecture
The project is split into two main services:
1. **Backend API:** A RESTful API built with FastAPI that handles item creation, retrieval, and deletion.
2. **Frontend UI:** A responsive React interface that consumes the API using asynchronous requests.

## 🚀 Getting Started (Docker)
Ensure you have Docker and Docker Compose installed.

1. Clone the repository:
   ```bash
   git clone <your-repo-link>
   cd my-crud-app