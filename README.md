# BimaSaksham 2047

An AI-assisted life-insurance education and policy-understanding prototype.

## Stack
- Frontend: React + Vite
- Backend: FastAPI
- Database: SQLite + SQLAlchemy
- AI integration foundation: OpenAI Python SDK

## Run locally

### Backend (PowerShell)
```powershell
cd backend
py -3.12 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
Copy-Item .env.example .env
uvicorn app.main:app --reload
```

If Python 3.12 is unavailable, use an installed supported Python version and replace `py -3.12`.

### Frontend (second terminal)
```powershell
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173  
Backend docs: http://127.0.0.1:8000/docs  
Health: http://127.0.0.1:8000/api/health

## API key safety
Put `OPENAI_API_KEY` and `OPENAI_MODEL` in `backend/.env`. Never put secrets in frontend files or commit `.env`.

## Current milestone
- Initial dashboard UI
- FastAPI health endpoint
- SQLite database initialization
- AI configuration status endpoint (does not make a paid model request yet)

## Disclaimer
This is an educational prototype, not an insurance sales, suitability, underwriting, or claims-decision system.
