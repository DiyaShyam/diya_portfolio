# Portfolio backend (FastAPI + SQLAlchemy)

Stores contact-form messages in a database and emails them to you.

## Run it on your laptop
```
cd backend
python -m venv .venv
.venv\Scripts\activate          # Windows   (Mac/Linux: source .venv/bin/activate)
pip install -r requirements.txt
copy .env.example .env          # Mac/Linux: cp .env.example .env   then edit .env
uvicorn main:app --reload
```
API runs at http://localhost:8000  (interactive docs: http://localhost:8000/docs)

Then, in a second terminal, run the website (`npm run dev`) and send a message from the form.

## Endpoints
- `GET  /api/health`    - check it is running
- `POST /api/contact`   - save a message (name, email, message)
- `GET  /api/messages`  - list messages; needs header `X-Admin-Token: <ADMIN_TOKEN from .env>`

## Deploy
Host this folder on Render, Railway or Fly.io (start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`).
Set the same variables as in `.env.example` on the host, with `ALLOWED_ORIGINS` = your Vercel site address
and a PostgreSQL `DATABASE_URL`. Then in Vercel add `VITE_API_URL` = your backend address.
