# Multi-Agent SDLC Assistant

AI-powered Software Development Lifecycle (SDLC) automation platform built using LangGraph, FastAPI, React.js, Ollama, PostgreSQL, and Docker. The platform orchestrates multiple AI agents to automate requirement analysis, architecture design, implementation planning, QA validation, and software delivery workflows through stateful workflow execution and human approvals.

## Features

* Business Analyst Agent
* Architect Agent
* Developer Agent
* QA Agent
* Reviewer Agent
* Human-in-the-Loop Approval Workflow
* Stateful LangGraph Orchestration
* Workflow Checkpointing and Memory Persistence
* PostgreSQL Data Persistence
* Dockerized Full-Stack Deployment

## Tech Stack

### Frontend

* React.js
* Material UI
* Axios
* React Router

### Backend

* FastAPI
* Python
* LangGraph
* LangChain
* Ollama

### Database

* PostgreSQL
* SQLAlchemy

### DevOps

* Docker
* Docker Compose
* GitHub

## Workflow

1. Business Analyst Agent generates business requirements.
2. Human approval validates requirements.
3. Architect Agent creates technical architecture.
4. Human approval validates architecture.
5. Developer Agent generates implementation plans.
6. QA Agent generates testing strategies.
7. Reviewer Agent validates final deliverables.

## Architecture

```text
React.js Frontend
        │
        ▼
FastAPI Backend
        │
        ▼
LangGraph Workflow Engine
        │
        ▼
Business Analyst Agent
        │
        ▼
BA Approval
        │
        ▼
Architect Agent
        │
        ▼
Architect Approval
        │
        ▼
Developer Agent
        │
        ▼
QA Agent
        │
        ▼
Reviewer Agent
        │
        ▼
PostgreSQL + LangGraph Checkpointer + Ollama
```

## Running with Docker

### Clone Repository

```bash
git clone https://github.com/ShreyashMhashilkar/Multi-Agent-SDLC-Assistant.git

cd multi-agent-sdlc-assistant
```

### Pull Ollama Model

```bash
ollama pull llama3
```

### Start Application

```bash
docker compose up --build
```

### Access Application

Frontend:

http://localhost:5173

Backend API:

http://localhost:8000/docs

## Author

Shreyash Mhashilkar

