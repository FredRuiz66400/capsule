# Capsule - Smart Sustainable Wardrobe 👔

Une application web et mobile pour gérer votre garde-robe de manière durable et optimiser vos tenues.

## 🏗️ Architecture

```
capsule/
├── app/                    # Next.js App Router (Web)
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Page d'accueil
│   ├── inventory/         # Gestion du dressing
│   ├── scan/              # Scanner de vêtements
│   ├── analytics/         # Statistiques d'utilisation
│   └── outfits/           # Générateur de tenues
├── components/            # Composants React réutilisables
│   ├── ClothingCard.tsx   # Carte d'affichage de vêtement
│   ├── FilterBar.tsx      # Barre de filtres
│   ├── EmptyState.tsx     # États vides
│   ├── LoadingSpinner.tsx # Indicateurs de chargement
│   └── SearchBar.tsx      # Barre de recherche
├── lib/                   # Utilitaires et configuration
│   ├── supabase/          # Configuration Supabase
│   └── utils.ts           # Fonctions utilitaires
├── hooks/                 # Custom React Hooks
│   ├── useClothingItems.ts
│   ├── useClothingActions.ts
│   ├── useUser.ts
│   └── useMediaQuery.ts
├── types/                 # Types TypeScript
│   ├── index.ts           # Types principaux
│   └── database.types.ts  # Types Supabase (auto-générés)
├── shared/                # Code partagé web/mobile
│   ├── constants.ts       # Constantes (couleurs, spacing)
│   ├── types.ts           # Types partagés
│   └── utils.ts           # Utilitaires partagés
├── capsule-mobile/        # Application React Native (Expo)
└── middleware.ts          # Middleware Next.js pour auth

```

## 🚀 Démarrage rapide

### Web (Next.js)

1. **Installer les dépendances**
   ```bash
   npm install
   ```

2. **Configurer les variables d'environnement**
   ```bash
   cp .env.example .env.local
   ```
   Remplissez `.env.local` avec vos clés Supabase :
   ```
   NEXT_PUBLIC_SUPABASE_URL=votre_url_supabase
   NEXT_PUBLIC_SUPABASE_ANON_KEY=votre_cle_anon
   ```

3. **Lancer le serveur de développement**
   ```bash
   npm run dev
   ```
   Ouvrez [http://localhost:3000](http://localhost:3000)

### Mobile (Expo)

1. **Naviguer vers le dossier mobile**
   ```bash
   cd capsule-mobile
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Lancer l'application**
   ```bash
   npm start
   ```

## 🗄️ Configuration Supabase

### 1. Créer un projet Supabase

Rendez-vous sur [supabase.com](https://supabase.com) et créez un nouveau projet.

### 2. Exécuter le schema SQL

Copiez le contenu de `supabase/schema.sql` dans l'éditeur SQL de Supabase.

### 3. Générer les types TypeScript

```bash
npx supabase gen types typescript --project-id your-project-id > types/database.types.ts
```

## 📦 Technologies utilisées

### Web
- **Next.js 15** - Framework React avec App Router
- **React 19** - Library UI
- **TypeScript** - Typage statique
- **Tailwind CSS** - Styling utilitaire
- **Supabase** - Backend as a Service (auth, database, storage)

### Mobile
- **Expo** - Framework React Native
- **Expo Router** - Navigation file-based
- **React Native** - Framework mobile

## 🎨 Design System

Les constantes de design sont définies dans `shared/constants.ts` :

- **Couleurs** : Sage (vert), Beige, Off-white
- **Spacing** : xs (4px) → 3xl (64px)
- **Typography** : Font sizes et weights

## 📱 Fonctionnalités principales

- ✅ **Inventaire** - Gérer tous vos vêtements
- 📸 **Scanner** - Ajouter des items par photo (AI à venir)
- 📊 **Analytics** - Statistiques d'utilisation
- 👗 **Outfits** - Générateur de tenues
- 🔍 **Recherche & Filtres** - Trouver rapidement vos items
- ⭐ **Favoris** - Marquer vos pièces préférées
- 🌱 **Durabilité** - Métriques écologiques

## 🔧 Scripts disponibles

```bash
npm run dev      # Lancer en mode développement
npm run build    # Build pour production
npm run start    # Démarrer le serveur de production
npm run lint     # Vérifier le code
```

## 📝 TODO / Prochaines étapes

- [ ] Implémenter l'authentification Supabase
- [ ] Connecter les hooks aux vraies données
- [ ] Intégrer une API d'IA pour la détection de vêtements
- [ ] Ajouter l'upload d'images vers Supabase Storage
- [ ] Implémenter la génération d'outfits avec IA
- [ ] Ajouter des graphiques pour les analytics
- [ ] PWA pour l'installation mobile web
- [ ] Dark mode
- [ ] Internationalisation (i18n)

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

## 📄 Licence

MIT License - voir le fichier LICENSE pour plus de détails.

---

Fait avec 💚 pour une mode plus durable
