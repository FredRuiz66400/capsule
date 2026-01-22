# 🚀 Guide de Déploiement sur GitHub

## 📋 Checklist Pré-Push

Avant de pusher sur GitHub, vérifiez que :

- [x] ✅ `.gitignore` est à jour
- [x] ✅ `.env.example` existe (mais pas `.env`)
- [x] ✅ `LICENSE` est présent
- [x] ✅ `README.md` est complet
- [x] ✅ Workflows GitHub Actions sont configurés
- [x] ✅ Templates d'issues sont créés
- [x] ✅ Build fonctionne (`npm run build`)

---

## 🔐 Sécurité - IMPORTANT !

### ⚠️ Fichiers à NE JAMAIS committer :

```
.env
.env.local
.env*.local
/node_modules
.DS_Store
```

Ces fichiers sont déjà dans `.gitignore` ✅

### Vérifier qu'aucun secret n'est dans le code :

```bash
# Rechercher des clés potentielles
grep -r "SUPABASE" --include="*.ts" --include="*.tsx" .
grep -r "API_KEY" --include="*.ts" --include="*.tsx" .
```

Si vous trouvez des secrets, utilisez les variables d'environnement !

---

## 🎬 Initialiser Git et Pusher

### 1. Initialiser le repository

```bash
cd /Users/macbook/Desktop/projet_saas/capsule

# Initialiser Git (si pas déjà fait)
git init

# Vérifier le status
git status
```

### 2. Créer le repo sur GitHub

1. Allez sur [github.com](https://github.com)
2. Cliquez sur **New repository**
3. Nommez-le : `capsule-wardrobe`
4. Description : `Smart sustainable wardrobe manager - Web & Mobile app`
5. Choisir **Public** ou **Private**
6. ⚠️ **NE PAS** initialiser avec README (on a déjà le nôtre)
7. Cliquez sur **Create repository**

### 3. Premier commit

```bash
# Ajouter tous les fichiers (sauf ceux dans .gitignore)
git add .

# Créer le premier commit
git commit -m "🎉 Initial commit - Refactored Capsule app with TypeScript, Supabase & full documentation"

# Ajouter le remote (remplacez YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/capsule-wardrobe.git

# Vérifier le remote
git remote -v

# Pousser sur GitHub
git branch -M main
git push -u origin main
```

---

## 🌿 Structure des Branches Recommandée

```bash
# Créer la branche develop
git checkout -b develop
git push -u origin develop

# Pour travailler sur une feature
git checkout -b feature/nom-de-la-feature develop

# Pour un bugfix
git checkout -b fix/nom-du-bug develop
```

---

## 🔄 Workflow Git Recommandé

### Développement quotidien

```bash
# 1. Toujours partir de develop à jour
git checkout develop
git pull origin develop

# 2. Créer une nouvelle branche
git checkout -b feature/ma-feature

# 3. Faire vos modifications et commiter régulièrement
git add .
git commit -m "feat: add clothing scanner with AI"

# 4. Pousser votre branche
git push -u origin feature/ma-feature

# 5. Créer une Pull Request sur GitHub
# Allez sur GitHub → Pull Requests → New Pull Request
```

### Types de commits

```bash
git commit -m "feat: nouvelle fonctionnalité"
git commit -m "fix: correction de bug"
git commit -m "docs: mise à jour documentation"
git commit -m "style: formatage code"
git commit -m "refactor: refactoring sans changement fonctionnel"
git commit -m "test: ajout de tests"
git commit -m "chore: maintenance, dépendances"
```

---

## 🚀 Configuration GitHub Actions

Les workflows sont déjà créés dans `.github/workflows/` :

### CI (Intégration Continue)
- Se déclenche sur push/PR vers `main` et `develop`
- Teste le build sur Node 18 et 20
- Vérifie le linting et TypeScript

### Deploy (Déploiement)
- Se déclenche sur push vers `main`
- Déploie automatiquement sur Vercel

#### Configuration des secrets Vercel

1. Dans votre repo GitHub : **Settings** → **Secrets and variables** → **Actions**
2. Cliquez sur **New repository secret**
3. Ajoutez ces secrets :

```
VERCEL_TOKEN=votre_token_vercel
VERCEL_ORG_ID=votre_org_id
VERCEL_PROJECT_ID=votre_project_id
```

Pour obtenir ces valeurs :
```bash
npm i -g vercel
vercel login
vercel link
cat .vercel/project.json
```

---

## 📊 Badges pour le README

Ajoutez ces badges en haut de votre README.md :

```markdown
![CI Status](https://github.com/YOUR_USERNAME/capsule-wardrobe/workflows/CI/badge.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Next.js](https://img.shields.io/badge/Next.js-15.1-black)
![Supabase](https://img.shields.io/badge/Supabase-Ready-green)
```

---

## 🔒 Protection de la Branche Main

Dans GitHub :

1. **Settings** → **Branches**
2. **Add branch protection rule**
3. Branch name pattern : `main`
4. Cochez :
   - ✅ Require pull request reviews before merging
   - ✅ Require status checks to pass (CI)
   - ✅ Require branches to be up to date

---

## 📦 Publier les Releases

Quand vous êtes prêt pour une release :

```bash
# Créer un tag
git tag -a v1.0.0 -m "Release v1.0.0 - Initial release with full features"

# Pousser le tag
git push origin v1.0.0
```

Sur GitHub :
1. **Releases** → **Draft a new release**
2. Choisir le tag `v1.0.0`
3. Titre : `v1.0.0 - Initial Release`
4. Description : Liste des features
5. **Publish release**

---

## 🎯 Après le Push

### Configurer GitHub Pages (optionnel)

Pour la documentation :

1. **Settings** → **Pages**
2. Source : `Deploy from a branch`
3. Branch : `main` / `docs`

### Activer Discussions (optionnel)

1. **Settings** → **Features**
2. Cocher **Discussions**

### Topics (Tags du Repo)

Ajoutez ces topics à votre repo :

```
nextjs, react, typescript, supabase, wardrobe, fashion, 
sustainable, tailwindcss, expo, react-native
```

---

## ✅ Vérification Finale

Après avoir pushé, vérifiez :

- [ ] Le code est visible sur GitHub
- [ ] `.env` n'est PAS dans le repo
- [ ] Le README s'affiche correctement
- [ ] Les workflows GitHub Actions se lancent
- [ ] Les issues templates fonctionnent
- [ ] La license est affichée

---

## 🆘 En Cas de Problème

### Si vous avez commité un secret par erreur

```bash
# Supprimer le fichier du Git
git rm --cached .env
git commit -m "fix: remove sensitive file"
git push

# IMPORTANT : Régénérer le secret sur Supabase !
```

### Si le push est rejeté

```bash
# Pull d'abord
git pull origin main --rebase

# Puis push
git push origin main
```

---

## 🎉 C'est Fait !

Votre code est maintenant sur GitHub avec :
- ✅ Workflows CI/CD
- ✅ Templates d'issues
- ✅ Protection des secrets
- ✅ Documentation complète
- ✅ License open source

**Lien du repo** : `https://github.com/YOUR_USERNAME/capsule-wardrobe`

---

## 📞 Ressources

- [GitHub Docs](https://docs.github.com)
- [Git Cheatsheet](https://education.github.com/git-cheat-sheet-education.pdf)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [Semantic Versioning](https://semver.org/)
