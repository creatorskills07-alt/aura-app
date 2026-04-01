# Configuration Capacitor pour APK Android

## Vue d'ensemble

Capacitor permet de convertir l'application web AURA en APK Android natif **sans refactorisation majeure**. Le code React reste identique, Capacitor crée simplement un wrapper natif.

## Architecture

```
┌─────────────────────────────────────────┐
│      Code React/TypeScript (inchangé)   │
│  client/src, server, drizzle, etc.      │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│   Capacitor (couche d'abstraction)      │
│   - Accès caméra, fichiers, etc.        │
│   - Gestion des permissions             │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│   Android Runtime (APK)                 │
│   - Exécution native sur téléphone      │
└─────────────────────────────────────────┘
```

## Étapes de Conversion APK

### 1. Installation des dépendances Capacitor

```bash
npm install @capacitor/core @capacitor/cli
npm install @capacitor/android
npm install @capacitor/app
npm install @capacitor/camera  # Optionnel: pour upload de screenshots
npm install @capacitor/filesystem  # Optionnel: pour stockage local
npm install @capacitor/share  # Optionnel: pour partager les résultats
```

### 2. Initialiser Capacitor

```bash
npx cap init
```

Répondre aux questions :
- **App name:** AURA
- **App Package ID:** com.aura.app
- **Web assets directory:** dist

### 3. Ajouter la plateforme Android

```bash
npx cap add android
```

Cela crée le répertoire `android/` avec la structure Android Studio.

### 4. Synchroniser les assets

```bash
npm run build  # Compiler React en dist/
npx cap sync   # Copier les assets vers le projet Android
```

### 5. Ouvrir dans Android Studio

```bash
npx cap open android
```

Cela ouvre le projet Android dans Android Studio.

### 6. Compiler et déployer

Dans Android Studio :
1. Sélectionner un émulateur ou un appareil physique
2. Cliquer sur "Run" (Shift + F10)
3. L'APK se compile et s'installe sur l'appareil

### 7. Générer l'APK de release

Pour distribuer sur le Play Store :

```bash
# Dans Android Studio
Build → Generate Signed Bundle / APK
```

Ou via la ligne de commande :

```bash
cd android
./gradlew bundleRelease  # Pour Google Play
./gradlew assembleRelease  # Pour APK direct
```

## Configuration Capacitor

Le fichier `capacitor.config.ts` contient :

| Paramètre | Description |
|-----------|-------------|
| `appId` | ID unique de l'application (com.aura.app) |
| `appName` | Nom affiché dans le Play Store |
| `webDir` | Répertoire des assets web compilés (dist) |
| `server.androidScheme` | Schéma HTTPS pour les requêtes |
| `plugins` | Configuration des plugins Capacitor |

## Accès aux Fonctionnalités Natives

### Exemple : Accès à la caméra

```typescript
import { Camera, CameraResultType } from '@capacitor/camera';

async function takeScreenshot() {
  const image = await Camera.getPhoto({
    quality: 90,
    allowEditing: false,
    resultType: CameraResultType.Uri,
  });
  
  return image.webPath;
}
```

### Exemple : Partager un résultat

```typescript
import { Share } from '@capacitor/share';

async function shareAura() {
  await Share.share({
    title: 'Mon Aura',
    text: 'Découvrez mon profil émotionnel sur AURA',
    url: 'https://aura-app.com/profile/123',
    dialogTitle: 'Partager mon Aura',
  });
}
```

### Exemple : Stockage local

```typescript
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';

async function saveAnalysis(data: string) {
  await Filesystem.writeFile({
    path: 'analyses/latest.json',
    data: data,
    directory: Directory.Documents,
    encoding: Encoding.UTF8,
  });
}
```

## Permissions Android

Les permissions requises sont déclarées dans `android/app/src/main/AndroidManifest.xml` :

```xml
<!-- Caméra -->
<uses-permission android:name="android.permission.CAMERA" />

<!-- Stockage -->
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />

<!-- Internet -->
<uses-permission android:name="android.permission.INTERNET" />
```

Capacitor gère automatiquement les permissions runtime sur Android 6.0+.

## Déploiement Play Store

### 1. Créer un compte Google Play Developer

Visiter : https://play.google.com/console

### 2. Créer une nouvelle application

- Remplir les informations de base
- Télécharger les screenshots et descriptions
- Configurer la tarification (gratuit ou payant)

### 3. Générer un APK signé

```bash
cd android
./gradlew bundleRelease
```

Le fichier `.aab` (Android App Bundle) se crée dans `android/app/release/`.

### 4. Télécharger sur Play Store

Via la console Play Store :
1. Aller à "Release" → "Production"
2. Cliquer "Create new release"
3. Télécharger le `.aab`
4. Remplir les notes de version
5. Soumettre pour révision

**Délai de révision :** 2-4 heures généralement.

## Workflow de Mise à Jour

Après des modifications du code React :

```bash
npm run build          # Compiler React
npx cap sync           # Synchroniser les assets
npx cap open android   # Ouvrir dans Android Studio
# Compiler et tester
```

## Checklist de Conversion

- [ ] Dépendances Capacitor installées
- [ ] `capacitor.config.ts` configuré
- [ ] Projet Android créé (`npx cap add android`)
- [ ] Assets compilés et synchronisés
- [ ] Permissions Android déclarées
- [ ] Testé sur émulateur
- [ ] Testé sur appareil physique
- [ ] APK signé généré
- [ ] Compte Google Play créé
- [ ] Application soumise au Play Store

## Troubleshooting

### "Cannot find module '@capacitor/core'"

```bash
npm install @capacitor/core @capacitor/cli
```

### Écran blanc au lancement

Vérifier que `webDir` pointe vers le répertoire `dist/` compilé.

### Permissions refusées

Vérifier que les permissions sont déclarées dans `AndroidManifest.xml` et que l'utilisateur les a acceptées.

### Erreurs de compilation Android

```bash
cd android
./gradlew clean
./gradlew build
```

## Ressources

- [Documentation Capacitor](https://capacitorjs.com/docs)
- [Guide Android Studio](https://developer.android.com/studio)
- [Console Google Play](https://play.google.com/console)
- [Capacitor Plugins](https://capacitorjs.com/docs/plugins)
