# 🚀 Quick Start Guide - Capsule App

## ⚡ Mise en route rapide (5 minutes)

### 1️⃣ Installer les dépendances
```bash
npm install
```

### 2️⃣ Créer votre projet Supabase

1. Allez sur [supabase.com](https://supabase.com)
2. Créez un nouveau projet
3. Notez votre **URL** et **anon key**

### 3️⃣ Exécuter le schema SQL

1. Dans le dashboard Supabase, allez dans **SQL Editor**
2. Copiez-collez le contenu de `supabase/schema.sql`
3. Cliquez sur **Run**

### 4️⃣ Configurer les variables d'environnement

```bash
# Copier le template
cp .env.example .env.local

# Éditer avec vos clés
nano .env.local
```

Remplacez avec vos vraies valeurs :
```env
NEXT_PUBLIC_SUPABASE_URL=https://votre-projet.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=votre_cle_anon_ici
```

### 5️⃣ Lancer l'application

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) 🎉

---

## 📱 Pour le mobile (optionnel)

```bash
cd capsule-mobile
npm install
npm start
```

Scannez le QR code avec Expo Go sur votre téléphone.

---

## 🧪 Tester rapidement

### Sans Supabase (mock data)
L'app fonctionne déjà avec des données mockées ! Vous pouvez :
- ✅ Naviguer entre les pages
- ✅ Tester les filtres et recherche
- ✅ Voir les animations
- ✅ Tester le scanner (simulation)

### Avec Supabase
Une fois configuré, remplacez dans `app/inventory/page.tsx` :
```tsx
// Remplacer cette ligne
const items = MOCK_ITEMS

// Par celle-ci (décommenter)
const { items, loading, error } = useClothingItems({ filters })
```

---

## 🔧 Commandes utiles

```bash
# Développement
npm run dev          # Démarre en mode dev
npm run build        # Build de production
npm run start        # Démarre le build
npm run lint         # Vérifie le code

# Supabase
# Après modification du schema SQL
npx supabase gen types typescript \
  --project-id VOTRE_PROJECT_ID \
  > types/database.types.ts
```

---

## 📁 Structure rapide

```
capsule/
├── app/            → Pages Next.js
├── components/     → Composants UI
├── hooks/          → Custom hooks
├── lib/            → Config Supabase
├── types/          → Types TypeScript
├── shared/         → Code partagé web/mobile
└── supabase/       → Schema SQL
```

---

## 🐛 Problèmes courants

### Le build échoue
```bash
# Nettoyer et réinstaller
rm -rf .next node_modules
npm install
npm run build
```

### Erreur Supabase
- Vérifiez que `.env.local` existe
- Vérifiez vos clés Supabase
- Vérifiez que le schema SQL est exécuté

### TypeScript errors
```bash
# Régénérer les types
npm run build
```

---

## 📖 Documentation complète

- **Architecture** : Voir `STRUCTURE.md`
- **Refactoring** : Voir `REFACTORING.md`
- **Guide complet** : Voir `README.md`

---

## 🎯 Prochaines étapes

1. ✅ Setup Supabase
2. 📝 Créer un compte test
3. ➕ Ajouter des vêtements
4. 🎨 Personnaliser les couleurs
5. 🚀 Déployer sur Vercel

---

## 💡 Astuces

### Déploiement Vercel (1 clic)
```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer
vercel
```

N'oubliez pas d'ajouter vos variables d'environnement dans Vercel !

### Debug mode
```tsx
// Dans n'importe quel composant
console.log('Debug:', { items, filters })
```

### Hot reload
Next.js recharge automatiquement. Pas besoin de redémarrer !

---

**Temps total : 5 minutes** ⏱️

Bon développement ! 🚀
