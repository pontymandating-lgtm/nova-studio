# -*- coding: utf-8 -*-
"""Nova Studio — Site vitrine + API de contact.

Serveur : uvicorn main:app --port 8086
Déploiement : Render (voir render.yaml / Procfile)
"""
import os
from datetime import datetime

from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, EmailStr, Field

# Chemins absolus (robuste quel que soit le répertoire de travail Render)
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
ASSETS_DIR = os.path.join(BASE_DIR, "assets")

app = FastAPI(
    title="Nova Studio API",
    docs_url=None,          # pas de docs publiques en prod
    redoc_url=None,
)

# ── Modèles ──
class ContactMessage(BaseModel):
    nom: str = Field(..., min_length=2, max_length=120)
    email: EmailStr
    telephone: str = ""
    besoin: str = ""
    message: str = Field(..., min_length=5, max_length=4000)


@app.get("/")
async def index():
    return FileResponse(os.path.join(BASE_DIR, "index.html"))


@app.get("/api/health")
async def health():
    return {"status": "ok", "time": datetime.utcnow().isoformat()}


@app.post("/api/contact")
async def contact(data: ContactMessage):
    """Reçoit les demandes de contact. En production, envoie un email
    (SMTP) ou écrit dans un fichier/DB. En démo : journalise et répond OK."""
    try:
        # Journalisation locale (visible dans les logs Render)
        print(f"[CONTACT] {datetime.now().isoformat()} | {data.nom} | {data.email} | {data.besoin}")
        print(f"[CONTACT] Message: {data.message[:200]}")
        # TODO: brancher un envoi email (SMTP) ou un webhook Telegram ici
        return {"ok": True, "message": "Demande enregistrée"}
    except Exception as e:
        raise HTTPException(500, str(e))


app.mount("/assets", StaticFiles(directory=ASSETS_DIR), name="assets")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8086, reload=False)
