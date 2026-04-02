# AURA — TODO

## Phase 1 : Infrastructure de Déploiement

- [x] Adapter Drizzle ORM pour PostgreSQL (Supabase)
- [x] Générer migrations PostgreSQL
- [x] Configurer vercel.json pour déploiement frontend
- [x] Configurer variables d'environnement Vercel
- [x] Configurer railway.json pour déploiement backend
- [x] Configurer variables d'environnement Railway
- [x] Générer icônes PWA (192x192, 512x512)
- [x] Créer manifest.json complet
- [x] Implémenter service worker basique
- [x] Ajouter meta tags mobile dans index.html
- [x] Configurer Capacitor.js (capacitor.config.ts)
- [x] Créer documentation de déploiement (README_DEPLOY.md)
- [x] Tester configuration PWA sur Android

## Phase 2 : Pages Frontend et Composants

- [x] Landing Page avec hero animé et sections (pricing, how it works)
- [x] Auth Page avec Manus OAuth
- [x] Dashboard avec Aura 3D et historique des analyses
- [x] Analyze Page avec upload drag & drop et résultats
- [x] Checkout Page avec virement bancaire 2 étapes
- [x] Admin Page avec gestion des paiements
- [x] Profile Page avec personnalisation et badge PNG
- [x] Composant Aura3D avec React Three Fiber et shaders custom
- [x] Procédures tRPC backend pour analyses et données
- [x] Design system AURA appliqué (couleurs, glassmorphism, animations Framer Motion)

## Phase 3 : Intégrations et Finalisations (à faire)

- [ ] Intégrer Groq API pour analyse IA des conversations
- [ ] Implémenter système de paiement (virement bancaire avec Nodemailer)
- [ ] Créer migrations Drizzle et exécuter SQL
- [ ] Tester toutes les pages et workflows
- [ ] Optimiser performances (lazy loading, code splitting)
- [ ] Ajouter tests unitaires (Vitest)
- [ ] Documenter API et procédures tRPC

## Notes

- Stack: React 19, Node.js/Express, PostgreSQL (Supabase), Three.js, TailwindCSS, Framer Motion
- Déploiement: Vercel (frontend) + Railway (backend) + Supabase (DB)
- PWA: Installable sur Android via navigateur
- Capacitor: Prêt pour conversion APK future
- Authentification: Manus OAuth avec JWT httpOnly cookies
- Paiement: Virement bancaire manuel (admin confirme)
