# Smart CRM with AI-based Stock Recommendation System

Smart CRM is a full-stack microservices application that combines customer relationship management with an AI-driven stock recommendation workflow. It includes:

- `frontend`: React + Vite + Tailwind CSS dashboard
- `backend`: Node.js + Express + MongoDB REST API
- `ai-service`: Python + FastAPI scoring and recommendation engine

## Project Structure

```text
.
|-- frontend
|-- backend
|-- ai-service
|-- postman
`-- README.md
```

## Features

- Lead creation, update, deletion, and status tracking
- JWT-based authentication
- Mock stock analysis pipeline with API-ready service boundaries
- AI scoring for leads and stocks
- Final buy/hold/sell recommendation with explanation and confidence score
- Dashboard charts and recommendation workspace
- Sample seed data and Postman-ready endpoints

## Setup

### 1. Backend

```bash
cd backend
copy .env.example .env
npm install
npm run seed
npm run dev
```

### 2. AI Service

```bash
cd ai-service
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload --port 8001
```

### 3. Frontend

```bash
cd frontend
copy .env.example .env
npm install
npm run dev
```

## Environment Variables

### Backend

See `backend/.env.example`.

### Frontend

See `frontend/.env.example`.

### AI Service

See `ai-service/.env.example`.

## Default Ports

- Frontend: `5173`
- Backend: `5000`
- AI service: `8001`

## Demo Credentials

After seeding the database:

- Email: `admin@smartcrm.ai`
- Password: `Password123!`

## API Testing

Import the Postman collection from `postman/SmartCRM.postman_collection.json`.

## Run Order

Start the services in this order so the dependencies are ready:

1. Start MongoDB locally.
2. Start `ai-service` on port `8001`.
3. Start `backend` on port `5000`.
4. Start `frontend` on port `5173`.

## Production Notes

- Replace the mock stock data provider in `backend/src/services/stockService.js` with a real provider.
- Set strong JWT secrets and production MongoDB credentials.
- Add HTTPS and rate limiting before deployment.
