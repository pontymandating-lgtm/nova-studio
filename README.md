# 🌐 Nova Studio — Site vitrine

Site vitrine premium de Nova Studio : solutions digitales sur mesure (sites web, applications mobiles, plateformes métier).

## 🚀 Déploiement (Render — gratuit)

### Option A — Via GitHub (recommandé)
1. Le code est poussé sur GitHub (repo `nova-studio`)
2. Sur [dashboard.render.com](https://dashboard.render.com) → **New** → **Web Service**
3. Connecte le repo `nova-studio`
4. Render détecte `render.yaml` automatiquement **ou** configure manuellement :
   - **Runtime** : Python 3
   - **Build command** : `pip install -r requirements.txt`
   - **Start command** : `uvicorn server:app --host 0.0.0.0 --port $PORT`
5. **Deploy** → le site est en ligne en ~2 min sur `https://nova-studio.onrender.com`

### Option B — Via Blueprint (render.yaml)
1. Dashboard → **New** → **Blueprint**
2. Sélectionne le repo → Render crée tout automatiquement

## 🔑 Après le déploiement

- **Nom de domaine** : le sous-domaine `.onrender.com` est gratuit. Un nom de domaine personnalisé (`novastudio.fr`) coûte ~10-15€/an — recommandé pour la crédibilité.
- **API contact** : le formulaire journalise dans les logs Render (`[CONTACT]`). Pour recevoir les demandes par email, compléter `server.py` (TODO SMTP) ou brancher un webhook Telegram.

## 🧪 Tests locaux
```bash
python -m pip install -r requirements.txt
python server.py
# → http://localhost:8086
```

## 📁 Structure
```
├── index.html          # Page principale (SEO complet)
├── server.py           # API FastAPI (contact + static)
├── assets/
│   ├── style.css       # Design system (sombre premium)
│   ├── app.js          # Interactions (particules, reveal, form)
│   ├── logo.svg        # Logo Nova Studio
│   └── og-cover.png    # Image de partage social
├── robots.txt          # SEO
├── sitemap.xml         # SEO
├── render.yaml         # Déploiement Render
└── Procfile
```

## 🎨 Identité
- **Palette** : fond `#070D16` · teal `#2DD4BF` · bleu `#1355B5` · cuivre `#E8843C`
- **Polices** : Sora (titres) · Inter (texte)
