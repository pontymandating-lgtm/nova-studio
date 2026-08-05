# 🚀 Déploiement Nova Studio sur Render — Guide pas à pas (3 min)

## Étape 1 — Connecte le repo
1. Va sur **https://dashboard.render.com**
2. Clique **« New + »** → **« Blueprint »**
3. Choisis le repo **`nova-studio`** (autorise Render sur GitHub si demandé)
4. Render lit le `render.yaml` automatiquement → clique **« Apply Blueprint »**

## Étape 2 — Attends le déploiement
- Le premier build prend ~2-3 min
- Tu verras le statut passer de « In progress » à « Live »

## Étape 3 — Ton site est en ligne ! 🎉
- URL : **https://nova-studio.onrender.com**
- Teste : https://nova-studio.onrender.com/api/health → `{"status":"ok"}`

## Étape 4 — (Optionnel) Nom de domaine personnalisé
Pour une image pro (et le SEO) :
1. Achète `novastudio.fr` (~10€/an chez OVH ou Namecheap)
2. Dashboard Render → ton service → **Settings** → **Custom Domain**
3. Suis les instructions DNS (2 lignes à ajouter chez ton registrar)

## ✅ Checklist après déploiement
- [ ] https://nova-studio.onrender.com s'affiche
- [ ] Le formulaire de contact fonctionne (teste avec un faux message)
- [ ] Le logo s'affiche dans l'onglet du navigateur (favicon)
- [ ] Partage le lien sur WhatsApp → l'image de partage (og-cover) s'affiche
- [ ] Vérifie dans les logs Render : `[CONTACT]` apparaît quand on soumet le formulaire

## 💡 Astuce
Les logs Render (`Logs` dans le dashboard) affichent chaque demande de contact :
`[CONTACT] 2026-08-05 | Nom | email | besoin`
C'est là que tu verras tes premiers leads !
