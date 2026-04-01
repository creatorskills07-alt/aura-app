# Guide de Test PWA AURA

## Objectif

Valider que l'application AURA fonctionne correctement comme Progressive Web App (PWA) sur navigateur web et Android, avec support offline et installation.

## Prérequis

- Navigateur moderne : Chrome 51+, Firefox 44+, Safari 15.1+, Edge 79+
- Appareil Android avec Chrome/Firefox (pour tester l'installation PWA)
- Accès à l'application déployée (Vercel)
- DevTools du navigateur

## Test 1 : Vérifier la Configuration PWA

### 1.1 Manifest.json valide

**Procédure** :
1. Ouvrir DevTools (F12)
2. Aller à **Application → Manifest**
3. Vérifier que le manifest charge sans erreurs

**Critères de succès** :
- ✅ Manifest affiche les champs : name, short_name, start_url, display, theme_color
- ✅ Icônes 192x192 et 512x512 affichées
- ✅ Aucune erreur rouge

### 1.2 Service Worker enregistré

**Procédure** :
1. Ouvrir DevTools (F12)
2. Aller à **Application → Service Workers**
3. Vérifier l'enregistrement

**Critères de succès** :
- ✅ Service Worker listé avec statut "activated and running"
- ✅ Scope : /
- ✅ Aucune erreur d'enregistrement

### 1.3 Meta tags présents

**Procédure** :
1. Ouvrir DevTools (F12)
2. Aller à **Elements** et chercher les meta tags
3. Vérifier les tags PWA

**Critères de succès** :
- ✅ `<meta name="theme-color" content="#080B14">`
- ✅ `<meta name="apple-mobile-web-app-capable" content="yes">`
- ✅ `<link rel="manifest" href="/manifest.json">`
- ✅ `<link rel="apple-touch-icon" href="...">`

## Test 2 : Fonctionnalité Offline

### 2.1 Mise en cache des assets

**Procédure** :
1. Ouvrir DevTools (F12)
2. Aller à **Application → Cache Storage**
3. Charger l'application
4. Vérifier les caches créés

**Critères de succès** :
- ✅ Cache `aura-v1` créé avec les assets
- ✅ Cache `aura-runtime-v1` créé pour les pages
- ✅ Cache `aura-api-v1` créé pour les requêtes API

### 2.2 Mode offline

**Procédure** :
1. Charger l'application complètement
2. Ouvrir DevTools (F12)
3. Aller à **Network**
4. Cocher "Offline"
5. Rafraîchir la page (Ctrl+R)

**Critères de succès** :
- ✅ Page charge depuis le cache
- ✅ Contenu statique visible
- ✅ Pas d'erreur 503 pour les assets cachés
- ✅ Message "Offline" pour les requêtes API non cachées (optionnel)

### 2.3 Reconnexion réseau

**Procédure** :
1. Avec le mode offline activé, attendre 5 secondes
2. Décocher "Offline" dans DevTools
3. Attendre la reconnexion

**Critères de succès** :
- ✅ Requêtes API reprennent automatiquement
- ✅ Données se synchronisent
- ✅ Pas d'erreur de connexion

## Test 3 : Installation PWA

### 3.1 Sur Chrome Desktop

**Procédure** :
1. Ouvrir l'application dans Chrome
2. Attendre 3-5 secondes
3. Vérifier l'icône d'installation (⊕ en haut à droite)
4. Cliquer sur "Installer"
5. Confirmer l'installation

**Critères de succès** :
- ✅ Icône d'installation visible
- ✅ Dialogue d'installation s'affiche
- ✅ Application installée dans le menu Démarrage
- ✅ Application ouvre en mode standalone (sans barre d'adresse)

### 3.2 Sur Android Chrome

**Procédure** :
1. Ouvrir l'application dans Chrome Android
2. Attendre 3-5 secondes
3. Appuyer sur le menu (⋯)
4. Sélectionner "Installer l'application"
5. Confirmer

**Critères de succès** :
- ✅ Option "Installer l'application" visible
- ✅ Dialogue de confirmation s'affiche
- ✅ Application installée sur l'écran d'accueil
- ✅ Icône AURA visible
- ✅ Application ouvre en mode fullscreen

### 3.3 Sur Android Firefox

**Procédure** :
1. Ouvrir l'application dans Firefox Android
2. Attendre 3-5 secondes
3. Appuyer sur le menu (⋮)
4. Sélectionner "Installer"
5. Confirmer

**Critères de succès** :
- ✅ Option "Installer" visible
- ✅ Application installée sur l'écran d'accueil
- ✅ Application ouvre correctement

## Test 4 : Performance et Caching

### 4.1 Temps de chargement initial

**Procédure** :
1. Ouvrir DevTools (F12)
2. Aller à **Network**
3. Charger l'application
4. Vérifier les temps de chargement

**Critères de succès** :
- ✅ First Contentful Paint (FCP) < 2s
- ✅ Largest Contentful Paint (LCP) < 3s
- ✅ Cumulative Layout Shift (CLS) < 0.1

### 4.2 Chargement en cache

**Procédure** :
1. Charger l'application une première fois
2. Rafraîchir la page (Ctrl+R)
3. Vérifier les temps de chargement

**Critères de succès** :
- ✅ FCP < 1s (depuis cache)
- ✅ LCP < 1.5s (depuis cache)
- ✅ Requêtes réseau minimales

### 4.3 Lighthouse PWA Score

**Procédure** :
1. Ouvrir DevTools (F12)
2. Aller à **Lighthouse**
3. Sélectionner "Progressive Web App"
4. Cliquer "Analyze page load"

**Critères de succès** :
- ✅ Score PWA ≥ 90
- ✅ Tous les critères PWA cochés
- ✅ Pas d'avertissements critiques

## Test 5 : Fonctionnalités Spécifiques

### 5.1 Authentification

**Procédure** :
1. Charger l'application
2. Cliquer sur "Se connecter"
3. Compléter l'authentification OAuth
4. Vérifier que l'utilisateur est connecté

**Critères de succès** :
- ✅ Authentification fonctionne
- ✅ Session persistante après rechargement
- ✅ Déconnexion fonctionne

### 5.2 Upload de fichiers

**Procédure** :
1. Aller à la page d'analyse
2. Uploader une image/screenshot
3. Vérifier l'upload

**Critères de succès** :
- ✅ Upload fonctionne
- ✅ Fichier stocké sur S3
- ✅ URL retournée correctement

### 5.3 Requêtes API

**Procédure** :
1. Ouvrir DevTools (F12)
2. Aller à **Network → XHR**
3. Effectuer une action qui appelle l'API
4. Vérifier la requête

**Critères de succès** :
- ✅ Requête `/api/trpc/*` en 200 OK
- ✅ Réponse JSON valide
- ✅ Temps de réponse < 2s

## Test 6 : Compatibilité Multi-Navigateur

### 6.1 Chrome/Edge

**Procédure** : Répéter les tests 1-5 sur Chrome et Edge

**Critères de succès** :
- ✅ Tous les tests réussissent
- ✅ Installation PWA fonctionne

### 6.2 Firefox

**Procédure** : Répéter les tests 1-5 sur Firefox

**Critères de succès** :
- ✅ Tous les tests réussissent
- ✅ Installation PWA fonctionne (Firefox 108+)

### 6.3 Safari (iOS 15.1+)

**Procédure** : Répéter les tests 1-5 sur Safari iOS

**Critères de succès** :
- ✅ Application charge correctement
- ✅ Service Worker fonctionne
- ✅ Installation possible via "Ajouter à l'écran d'accueil"

## Test 7 : Responsive Design

### 7.1 Mobile (375px - 480px)

**Procédure** :
1. Ouvrir DevTools (F12)
2. Activer le mode responsive (Ctrl+Shift+M)
3. Sélectionner "iPhone 12" ou similaire
4. Naviguer dans l'application

**Critères de succès** :
- ✅ Layout s'adapte correctement
- ✅ Pas de débordement horizontal
- ✅ Texte lisible
- ✅ Boutons tactiles (min 48x48px)

### 7.2 Tablette (768px - 1024px)

**Procédure** :
1. Sélectionner "iPad" dans le mode responsive
2. Naviguer dans l'application

**Critères de succès** :
- ✅ Layout optimisé pour tablette
- ✅ Utilisation efficace de l'espace

### 7.3 Desktop (1920px+)

**Procédure** :
1. Ouvrir l'application sur desktop
2. Redimensionner la fenêtre

**Critères de succès** :
- ✅ Layout s'adapte
- ✅ Pas de contenu cassé

## Test 8 : Sécurité

### 8.1 HTTPS

**Procédure** :
1. Vérifier l'URL (doit commencer par https://)
2. Cliquer sur le cadenas dans la barre d'adresse

**Critères de succès** :
- ✅ Certificat valide
- ✅ Pas d'avertissements de sécurité

### 8.2 Content Security Policy

**Procédure** :
1. Ouvrir DevTools (F12)
2. Aller à **Console**
3. Chercher les avertissements CSP

**Critères de succès** :
- ✅ Pas d'erreurs CSP
- ✅ Ressources chargées correctement

## Rapport de Test

Après avoir complété tous les tests, créer un rapport :

| Test | Statut | Notes |
|------|--------|-------|
| Manifest valide | ✅/❌ | |
| Service Worker | ✅/❌ | |
| Mode offline | ✅/❌ | |
| Installation PWA | ✅/❌ | |
| Performance | ✅/❌ | |
| Authentification | ✅/❌ | |
| Responsive | ✅/❌ | |
| Sécurité | ✅/❌ | |

## Troubleshooting

### Service Worker ne s'enregistre pas

```javascript
// Vérifier dans la console
navigator.serviceWorker.getRegistrations().then(regs => {
  console.log('Registrations:', regs);
});
```

### Cache ne se crée pas

1. Vérifier que le site utilise HTTPS
2. Vérifier que `service-worker.js` existe
3. Vérifier les erreurs dans la console

### Installation PWA non disponible

1. Vérifier que `manifest.json` est valide
2. Vérifier que `start_url` est correct
3. Vérifier que les icônes sont accessibles

## Ressources

- [Web.dev PWA Checklist](https://web.dev/pwa-checklist/)
- [MDN Service Workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)

---

**Dernière mise à jour** : 1er avril 2026
