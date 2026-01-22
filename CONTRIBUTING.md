# Contributing to Capsule

Merci de votre intérêt pour contribuer à Capsule ! 🎉

## 🚀 Comment contribuer

### 1. Fork et Clone

```bash
# Forker le repo sur GitHub, puis :
git clone https://github.com/VOTRE_USERNAME/capsule.git
cd capsule
npm install
```

### 2. Créer une branche

```bash
git checkout -b feature/ma-nouvelle-feature
# ou
git checkout -b fix/mon-bug-fix
```

### 3. Faire vos modifications

- Suivez les conventions de code existantes
- Ajoutez des commentaires si nécessaire
- Testez vos modifications

### 4. Commit et Push

```bash
git add .
git commit -m "feat: description de ma feature"
git push origin feature/ma-nouvelle-feature
```

### 5. Créer une Pull Request

Ouvrez une PR sur GitHub avec une description claire de vos changements.

---

## 📝 Conventions de Commit

Nous utilisons [Conventional Commits](https://www.conventionalcommits.org/) :

- `feat:` Nouvelle fonctionnalité
- `fix:` Correction de bug
- `docs:` Documentation seulement
- `style:` Formatage, point-virgules manquants, etc.
- `refactor:` Refactoring de code
- `test:` Ajout de tests
- `chore:` Maintenance, dépendances, etc.

Exemples :
```
feat: add AI image recognition for clothing scanner
fix: resolve issue with filter bar not clearing
docs: update README with deployment instructions
```

---

## 🎨 Standards de Code

### TypeScript
- Toujours typer vos fonctions et variables
- Utiliser les types définis dans `/types`
- Éviter `any` sauf exception justifiée

### React
- Utiliser des functional components
- Préférer les hooks customs pour la logique réutilisable
- Nommer les composants en PascalCase

### Styling
- Utiliser Tailwind CSS
- Utiliser la fonction `cn()` pour les classes conditionnelles
- Suivre le design system dans `/shared/constants.ts`

---

## 🗂️ Structure des Fichiers

Placez vos fichiers aux bons endroits :

- **Composants** → `/components`
- **Hooks** → `/hooks`
- **Pages** → `/app`
- **Types** → `/types`
- **Utilitaires** → `/lib`
- **Constants** → `/shared`

---

## 🧪 Tests

Avant de soumettre une PR :

```bash
# Vérifier que le build fonctionne
npm run build

# Vérifier le linting
npm run lint

# Tester l'app localement
npm run dev
```

---

## 📋 Checklist PR

Avant de soumettre votre PR, vérifiez que :

- [ ] Le code compile sans erreur (`npm run build`)
- [ ] Le linting passe (`npm run lint`)
- [ ] Les types TypeScript sont corrects
- [ ] La documentation est à jour si nécessaire
- [ ] Les commentaires sont clairs et utiles
- [ ] Pas de `console.log` oubliés
- [ ] Les variables d'environnement sensibles ne sont pas committées

---

## 🐛 Signaler un Bug

Ouvrez une [issue](https://github.com/VOTRE_USERNAME/capsule/issues) avec :

1. **Description** du bug
2. **Steps to reproduce** (étapes pour reproduire)
3. **Expected behavior** (comportement attendu)
4. **Actual behavior** (comportement actuel)
5. **Screenshots** (si applicable)
6. **Environment** (OS, browser, etc.)

---

## 💡 Proposer une Feature

Ouvrez une [issue](https://github.com/VOTRE_USERNAME/capsule/issues) avec :

1. **Description** de la feature
2. **Use case** (cas d'usage)
3. **Mockups** (si possible)
4. **Implementation ideas** (idées d'implémentation)

---

## 🤝 Code de Conduite

- Soyez respectueux et inclusif
- Acceptez les critiques constructives
- Focalisez sur ce qui est meilleur pour la communauté
- Montrez de l'empathie envers les autres contributeurs

---

## 📞 Questions ?

- Ouvrez une issue sur GitHub
- Consultez la [documentation](README.md)
- Lisez les [guides](STRUCTURE.md)

---

Merci de contribuer à rendre Capsule meilleur ! 💚
