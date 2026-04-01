# Guide de Déploiement AURA

## Vue d'ensemble

AURA est conçu pour un déploiement production sur trois services cloud distincts : **Vercel** pour le frontend React, **Railway** pour le backend Node.js, et **Supabase** pour la base de données PostgreSQL. Cette architecture garantit une scalabilité optimale, des coûts réduits, et une maintenance simplifiée.

Le projet est également configuré comme une **Progressive Web App (PWA)** installable sur Android via navigateur, avec une compatibilité Capacitor.js pour une conversion future en APK Android sans refactorisation majeure.

## Architecture Globale

```
┌─────────────────────────────────────────────────────────────────┐
│                      Utilisateurs                               │
│              (Web + PWA Android + APK Android)                  │
└────────────────────────┬────────────────────────────────────────┘
                         │
        ┌────────────────┼────────────────┐
        │                │                │
        ▼                ▼                ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│   Vercel     │  │   Railway    │  │   Supabase   │
│  (Frontend)  │  │  (Backend)   │  │   (Database) │
│  React 19    │  │  Node.js     │  │ PostgreSQL   │
│  Vite        │  │  Express     │  │              │
│  PWA         │  │  tRPC        │  │              │
└──────────────┘  └──────────────┘  └──────────────┘
```

## Prérequis

Avant de commencer, assurez-vous d'avoir :

- Un compte **Vercel** (https://vercel.com)
- Un compte **Railway** (https://railway.app)
- Un compte **Supabase** (https://supabase.com)
- Git installé localement
- Node.js 18+ et pnpm installés

## Phase 1 : Configuration Supabase (PostgreSQL)

### 1.1 Créer un projet Supabase

1. Accédez à https://supabase.com et connectez-vous
2. Cliquez sur "New Project"
3. Remplissez les informations :
   - **Project name** : aura-production
   - **Database password** : Générez un mot de passe fort
   - **Region** : Sélectionnez la région la plus proche
4. Attendez la création (environ 2-3 minutes)

### 1.2 Récupérer la connection string

1. Allez dans **Settings → Database**
2. Copiez l'URI de connexion PostgreSQL (format : `postgresql://...`)
3. Conservez cette valeur pour la configuration Vercel et Railway

### 1.3 Exécuter les migrations

Les migrations Drizzle créent les tables requises. Vous avez deux options :

**Option A : Via Vercel (recommandé)**

Les migrations s'exécutent automatiquement lors du déploiement via un hook de build.

**Option B : Localement**

```bash
# Configurer la variable d'environnement
export DATABASE_URL="postgresql://user:password@db.project.supabase.co:5432/postgres"

# Générer et appliquer les migrations
pnpm drizzle-kit generate
pnpm drizzle-kit migrate
```

## Phase 2 : Configuration Vercel (Frontend)

### 2.1 Connecter le repository

```bash
# Installer Vercel CLI
npm i -g vercel

# Se connecter
vercel login

# Lier le projet
vercel link
```

### 2.2 Ajouter les variables d'environnement

Via le dashboard Vercel ou en ligne de commande :

```bash
vercel env add VITE_APP_ID
vercel env add VITE_OAUTH_PORTAL_URL
vercel env add VITE_FRONTEND_FORGE_API_URL
vercel env add VITE_FRONTEND_FORGE_API_KEY
vercel env add VITE_ANALYTICS_ENDPOINT
vercel env add VITE_ANALYTICS_WEBSITE_ID
```

**Note** : Les variables `VITE_*` sont injectées automatiquement par Manus. Vérifiez-les dans le dashboard Manus.

### 2.3 Configurer les variables de production

Via le dashboard Vercel → Settings → Environment Variables :

| Variable | Valeur |
|----------|--------|
| `DATABASE_URL` | PostgreSQL URI de Supabase |
| `JWT_SECRET` | Clé secrète JWT (générez une valeur aléatoire) |
| `OAUTH_SERVER_URL` | https://api.manus.im |
| `GROQ_API_KEY` | Votre clé API Groq |
| `AI_MODEL` | llama-3.3-70b-versatile |
| `AI_PROVIDER` | groq |

### 2.4 Déployer

```bash
vercel deploy --prod
```

Ou via le dashboard Vercel en poussant sur la branche `main` (si configuré avec GitHub).

## Phase 3 : Configuration Railway (Backend)

### 3.1 Créer un projet Railway

1. Accédez à https://railway.app et connectez-vous
2. Cliquez sur "New Project"
3. Sélectionnez "Deploy from GitHub"
4. Autorisez Railway à accéder à votre repository GitHub
5. Sélectionnez le repository AURA

### 3.2 Configurer les variables d'environnement

Dans le dashboard Railway → Variables :

```
DATABASE_URL=postgresql://user:password@db.project.supabase.co:5432/postgres
JWT_SECRET=your-jwt-secret-key
OAUTH_SERVER_URL=https://api.manus.im
OWNER_OPEN_ID=your-owner-open-id
OWNER_NAME=Your Name
BUILT_IN_FORGE_API_URL=https://forge.manus.im
BUILT_IN_FORGE_API_KEY=your-forge-api-key
GROQ_API_KEY=your-groq-api-key
AI_MODEL=llama-3.3-70b-versatile
AI_PROVIDER=groq
```

### 3.3 Configurer le déploiement

Railway détecte automatiquement `railway.json` et configure le déploiement :

- **Build command** : `pnpm build`
- **Start command** : `pnpm start`
- **Port** : 3000 (configuré dans le code)

### 3.4 Déployer

Railway déploie automatiquement à chaque push sur la branche `main`. Vous pouvez aussi déclencher un déploiement manuel via le dashboard.

## Phase 4 : Configuration PWA et Installation Mobile

### 4.1 Vérifier la configuration PWA

L'application est automatiquement configurée comme PWA :

- ✅ `manifest.json` : Métadonnées PWA
- ✅ `service-worker.js` : Mise en cache et mode offline
- ✅ Meta tags : Thème, icônes, couleurs
- ✅ Icônes : 192x192 et 512x512 pixels

### 4.2 Installer sur Android (navigateur)

1. Ouvrir l'application sur Chrome/Firefox Android
2. Cliquer sur le menu (⋯) → "Installer l'application"
3. Confirmer l'installation
4. L'application apparaît comme une app native sur l'écran d'accueil

### 4.3 Conversion en APK Android (optionnel)

Pour distribuer sur le Play Store, consultez [CAPACITOR_SETUP.md](./CAPACITOR_SETUP.md).

## Phase 5 : Configuration des Services Externes

### 5.1 Groq API (IA)

1. Créer un compte gratuit : https://console.groq.com
2. Générer une clé API
3. Ajouter à Vercel et Railway : `GROQ_API_KEY`

### 5.2 Email (Nodemailer)

Pour les notifications par email :

1. Activer l'authentification à deux facteurs sur Gmail
2. Générer un mot de passe d'application : https://myaccount.google.com/apppasswords
3. Configurer les variables :
   - `EMAIL_USER` : votre-email@gmail.com
   - `EMAIL_PASS` : mot-de-passe-application

### 5.3 Paiement (Virement Bancaire)

Configurer les coordonnées bancaires pour les virements :

- `BANK_IBAN` : Votre IBAN
- `BANK_BIC` : Votre BIC
- `BANK_BENEFICIARY` : Nom du bénéficiaire

## Phase 6 : Vérification Post-Déploiement

### 6.1 Tester le frontend

```bash
# Ouvrir l'URL Vercel
open https://aura-app.vercel.app
```

Vérifier :
- [ ] Page d'accueil charge correctement
- [ ] Authentification fonctionne
- [ ] Service Worker enregistré (DevTools → Application → Service Workers)
- [ ] PWA installable (menu Chrome → "Installer l'application")

### 6.2 Tester le backend

```bash
# Vérifier les logs Railway
railway logs

# Tester une requête API
curl https://aura-app.vercel.app/api/trpc/auth.me
```

### 6.3 Tester la base de données

```bash
# Vérifier la connexion Supabase
psql postgresql://user:password@db.project.supabase.co:5432/postgres -c "SELECT * FROM users;"
```

## Phase 7 : Monitoring et Maintenance

### 7.1 Logs

**Vercel** : Dashboard → Deployments → Logs
**Railway** : Dashboard → Logs
**Supabase** : Dashboard → Logs

### 7.2 Alertes

Configurer les alertes pour :
- Erreurs de déploiement
- Pics de consommation de ressources
- Erreurs de base de données

### 7.3 Mises à Jour

Pour déployer une nouvelle version :

```bash
# Développer et tester localement
pnpm dev

# Commiter et pousser
git add .
git commit -m "Nouvelle fonctionnalité"
git push origin main

# Vercel et Railway déploient automatiquement
```

## Troubleshooting

### "Database connection refused"

**Cause** : La connection string est incorrecte ou le firewall bloque l'accès.

**Solution** :
1. Vérifier la connection string dans Supabase Settings
2. Ajouter l'IP de Railway à la whitelist Supabase (Settings → Network)

### "Service Worker not registering"

**Cause** : HTTPS non configuré ou service-worker.js non trouvé.

**Solution** :
1. Vérifier que le site utilise HTTPS
2. Vérifier que `service-worker.js` est dans `client/public/`

### "PWA not installable"

**Cause** : `manifest.json` manquant ou invalide.

**Solution** :
1. Vérifier que `manifest.json` existe dans `client/public/`
2. Valider le manifest : https://web.dev/manifest-checklist/

### "Erreurs de compilation Vercel"

**Cause** : Variables d'environnement manquantes ou dépendances non installées.

**Solution** :
```bash
# Vérifier localement
pnpm install
pnpm build

# Vérifier les logs Vercel
vercel logs --follow
```

## Checklist de Déploiement

- [ ] Supabase PostgreSQL créé et connection string obtenue
- [ ] Migrations Drizzle exécutées
- [ ] Vercel configuré avec variables d'environnement
- [ ] Railway configuré avec variables d'environnement
- [ ] Groq API key configurée
- [ ] Email SMTP configuré
- [ ] Paiement IBAN/BIC configuré
- [ ] Frontend déployé et testé
- [ ] Backend déployé et testé
- [ ] PWA testée sur Android
- [ ] Monitoring configuré
- [ ] Documentation mise à jour

## Support et Ressources

- **Vercel** : https://vercel.com/docs
- **Railway** : https://docs.railway.app
- **Supabase** : https://supabase.com/docs
- **PWA** : https://web.dev/progressive-web-apps/
- **Capacitor** : https://capacitorjs.com/docs

## Prochaines Étapes

1. Implémenter les fonctionnalités AURA (pages, composants, API)
2. Configurer les analyses Groq pour l'IA
3. Mettre en place le système de paiement
4. Lancer les tests utilisateurs
5. Optimiser les performances
6. Préparer la conversion APK Android (si nécessaire)

---

**Dernière mise à jour** : 1er avril 2026
**Auteur** : Manus AI
