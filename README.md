# Hotel Estimation ML — Smart Hotel Management Platform

A full-stack hotel management system with **Dynamic ML Pricing**, online reservations, Flouci payment integration, and an admin analytics dashboard.

## Project Structure

```text
├── backend/       # Spring Boot 3 (Java 17) REST API, JWT Security, JPA, Flouci
├── frontend/      # Angular 16 SPA (Client & Admin portals)
├── ml-service/    # Python FastAPI + scikit-learn (RandomForestRegressor)
├── database/      # MySQL schema & seed dump (hotel_db)
└── docs/          # Project validation presentation
```

## Quick Start

### 1. Database (MySQL)
Import the SQL files from `database/` into a MySQL database named `hotel_db`.

### 2. ML Pricing Service (`http://localhost:8000`)
```powershell
cd ml-service
pip install -r requirements.txt
python train_model.py
uvicorn app:app --host 0.0.0.0 --port 8000
```

### 3. Backend (`http://localhost:8081`)
```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

### 4. Frontend (`http://localhost:4200`)
```powershell
cd frontend
npm install
npm start
```
