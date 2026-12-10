"""Portfolio backend: receives contact-form messages, stores them in MongoDB, and emails you."""
import os
import smtplib
import time
from collections import defaultdict
from datetime import datetime, timezone
from email.message import EmailMessage

from bson import ObjectId
from dotenv import load_dotenv
from fastapi import BackgroundTasks, FastAPI, Header, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field
from pymongo import MongoClient, DESCENDING
from pymongo.errors import PyMongoError

load_dotenv()

MONGODB_URI = os.getenv("MONGODB_URI", "").strip()
MONGODB_DATABASE = os.getenv("MONGODB_DATABASE", "diya_portfolio").strip()
if not MONGODB_URI:
    raise RuntimeError("MONGODB_URI is missing. Add it to your backend .env file.")

ORIGINS = [
    origin.strip()
    for origin in os.getenv(
        "ALLOWED_ORIGINS",
        "http://localhost:5173,http://localhost:8443",
    ).split(",")
    if origin.strip()
]
ADMIN_TOKEN = os.getenv("ADMIN_TOKEN", "")

mongo_client = MongoClient(MONGODB_URI, serverSelectionTimeoutMS=10000)
database = mongo_client[MONGODB_DATABASE]
messages_collection = database["contact_messages"]

# Fail early if the URI, credentials, or Atlas network access are incorrect.
mongo_client.admin.command("ping")


class ContactIn(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    email: EmailStr
    message: str = Field(min_length=5, max_length=5000)
    website: str = ""  # Honeypot: real visitors should leave this empty.


def send_email(name: str, email: str, text: str) -> None:
    user = os.getenv("SMTP_USER")
    password = os.getenv("SMTP_PASSWORD")
    if not (user and password):
        return  # Email is optional; the message is still saved.

    msg = EmailMessage()
    msg["Subject"] = f"Portfolio message from {name}"
    msg["From"] = user
    msg["To"] = os.getenv("NOTIFY_TO", user)
    msg["Reply-To"] = email
    msg.set_content(f"From: {name} <{email}>\n\n{text}")

    try:
        with smtplib.SMTP_SSL("smtp.gmail.com", 465, timeout=15) as server:
            server.login(user, password)
            server.send_message(msg)
    except Exception as exc:
        # Never fail the contact API just because email delivery failed.
        print("Email failed:", exc)


app = FastAPI(title="Portfolio API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=ORIGINS,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)

# Simple in-memory per-IP rate limit, matching the original backend.
hits: dict[str, list[float]] = defaultdict(list)


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.post("/api/contact", status_code=201)
def contact(data: ContactIn, request: Request, tasks: BackgroundTasks):
    ip = request.client.host if request.client else "unknown"
    now = time.time()

    hits[ip] = [timestamp for timestamp in hits[ip] if now - timestamp < 3600]
    if len(hits[ip]) >= 5:
        raise HTTPException(
            status_code=429,
            detail="Too many messages. Please try again later.",
        )

    if data.website.strip():
        # Pretend success so bots do not learn that the honeypot caught them.
        return {"ok": True}

    name = data.name.strip()
    email = str(data.email)
    message = data.message.strip()

    document = {
        "name": name,
        "email": email,
        "message": message,
        "created_at": datetime.now(timezone.utc),
    }

    try:
        messages_collection.insert_one(document)
    except PyMongoError:
        raise HTTPException(
            status_code=503,
            detail="Your message could not be saved right now. Please try again later.",
        )

    hits[ip].append(now)
    tasks.add_task(send_email, name, email, message)
    return {"ok": True}


@app.get("/api/messages")
def messages(x_admin_token: str = Header(default="")):
    if not ADMIN_TOKEN or x_admin_token != ADMIN_TOKEN:
        raise HTTPException(status_code=401, detail="Unauthorized")

    try:
        rows = messages_collection.find().sort("created_at", DESCENDING)
        return [
            {
                "id": str(row["_id"]) if isinstance(row.get("_id"), ObjectId) else row.get("_id"),
                "name": row["name"],
                "email": row["email"],
                "message": row["message"],
                "created_at": row["created_at"],
            }
            for row in rows
        ]
    except PyMongoError:
        raise HTTPException(
            status_code=503,
            detail="Messages could not be retrieved right now.",
        )
