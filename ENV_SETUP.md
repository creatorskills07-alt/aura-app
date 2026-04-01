# Configuration des Variables d'Environnement AURA

## Variables Injectées Automatiquement par Manus

Ces variables sont gérées par Manus et injectées automatiquement dans l'environnement :

| Variable | Description |
|----------|-------------|
| `BUILT_IN_FORGE_API_KEY` | Clé API pour les services Manus (LLM, storage, etc.) |
| `BUILT_IN_FORGE_API_URL` | URL de base pour les APIs Manus |
| `JWT_SECRET` | Clé secrète pour signer les JWT |
| `OAUTH_SERVER_URL` | URL du serveur OAuth Manus |
| `OWNER_NAME` | Nom du propriétaire du projet |
| `OWNER_OPEN_ID` | OpenID du propriétaire (pour identifier les admins) |
| `VITE_ANALYTICS_ENDPOINT` | Endpoint pour l'analytics |
| `VITE_ANALYTICS_WEBSITE_ID` | ID du site pour l'analytics |
| `VITE_APP_ID` | ID de l'application OAuth |
| `VITE_APP_LOGO` | URL du logo de l'application |
| `VITE_APP_TITLE` | Titre de l'application |
| `VITE_FRONTEND_FORGE_API_KEY` | Clé API frontend pour Manus |
| `VITE_FRONTEND_FORGE_API_URL` | URL API frontend pour Manus |
| `VITE_OAUTH_PORTAL_URL` | URL du portail OAuth Manus |

## Variables à Configurer sur Vercel

### Base de Données PostgreSQL (Supabase)

```
DATABASE_URL=postgresql://[user]:[password]@db.[project_id].supabase.co:5432/postgres
```

**Où obtenir :**
1. Créer un compte Supabase: https://supabase.com
2. Créer un nouveau projet PostgreSQL
3. Copier la connection string dans Settings → Database

### IA — Groq API

```
GROQ_API_KEY=[your-groq-api-key]
AI_MODEL=llama-3.3-70b-versatile
AI_PROVIDER=groq
```

**Où obtenir :**
1. Créer un compte Groq: https://console.groq.com
2. Générer une clé API gratuite
3. Copier la clé dans les variables Vercel

### Paiement — Virement Bancaire

```
PAYMENT_METHOD=bank_transfer
BANK_IBAN=[votre-IBAN]
BANK_BIC=[votre-BIC]
BANK_BENEFICIARY=[nom-beneficiaire]
```

### Email — Nodemailer (Gmail SMTP)

```
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=[votre-email@gmail.com]
EMAIL_PASS=[mot-de-passe-application]
```

**Où obtenir :**
1. Activer l'authentification à deux facteurs sur Gmail
2. Générer un mot de passe d'application: https://myaccount.google.com/apppasswords
3. Utiliser ce mot de passe dans `EMAIL_PASS`

## Variables à Configurer sur Railway

Les mêmes variables que Vercel, sauf :

- `DATABASE_URL` : Peut être fourni par Railway si vous utilisez leur add-on PostgreSQL
- Pas besoin de variables frontend (VITE_*) sur Railway

## Déploiement Vercel

### 1. Connecter le repository

```bash
vercel link
```

### 2. Ajouter les variables d'environnement

Via le dashboard Vercel ou en ligne de commande :

```bash
vercel env add DATABASE_URL
vercel env add GROQ_API_KEY
vercel env add AI_MODEL
vercel env add AI_PROVIDER
vercel env add PAYMENT_METHOD
vercel env add BANK_IBAN
vercel env add BANK_BIC
vercel env add BANK_BENEFICIARY
vercel env add EMAIL_HOST
vercel env add EMAIL_PORT
vercel env add EMAIL_USER
vercel env add EMAIL_PASS
```

### 3. Déployer

```bash
vercel deploy --prod
```

## Déploiement Railway

### 1. Connecter le repository

```bash
railway link
```

### 2. Ajouter les variables d'environnement

Via le dashboard Railway ou en ligne de commande :

```bash
railway variables set DATABASE_URL=postgresql://...
railway variables set GROQ_API_KEY=...
# ... etc
```

### 3. Déployer

```bash
railway up
```

## Checklist de Configuration

- [ ] Supabase PostgreSQL créé et DATABASE_URL configuré
- [ ] Groq API key obtenue et configurée
- [ ] Paiement IBAN/BIC configuré
- [ ] Email SMTP configuré
- [ ] Variables Vercel ajoutées
- [ ] Variables Railway ajoutées
- [ ] Déploiement Vercel testé
- [ ] Déploiement Railway testé
- [ ] Base de données migrée (drizzle migrations)
