#!/bin/bash

# 🔍 Script de vérification avant push GitHub
# Execute ce script avant de pousser sur GitHub

echo "🔍 Vérification avant push GitHub..."
echo ""

# Couleurs
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

errors=0

# 1. Vérifier qu'aucun fichier .env n'est présent
echo "1️⃣  Vérification des fichiers sensibles..."
if ls .env* 2>/dev/null | grep -v ".env.example" >/dev/null; then
    echo -e "${RED}❌ ERREUR: Fichiers .env détectés !${NC}"
    ls .env* | grep -v ".env.example"
    echo "   → Supprimez ces fichiers ou ajoutez-les au .gitignore"
    errors=$((errors + 1))
else
    echo -e "${GREEN}✓ Aucun fichier .env sensible détecté${NC}"
fi
echo ""

# 2. Vérifier que node_modules n'est pas tracké
echo "2️⃣  Vérification de node_modules..."
if git ls-files | grep -q "node_modules"; then
    echo -e "${RED}❌ ERREUR: node_modules est tracké par Git !${NC}"
    echo "   → Vérifiez votre .gitignore"
    errors=$((errors + 1))
else
    echo -e "${GREEN}✓ node_modules n'est pas tracké${NC}"
fi
echo ""

# 3. Vérifier le build
echo "3️⃣  Test du build Next.js..."
if npm run build > /dev/null 2>&1; then
    echo -e "${GREEN}✓ Build réussi${NC}"
else
    echo -e "${RED}❌ ERREUR: Le build échoue !${NC}"
    echo "   → Corrigez les erreurs avec: npm run build"
    errors=$((errors + 1))
fi
echo ""

# 4. Vérifier le linting
echo "4️⃣  Vérification du linting..."
if npm run lint > /dev/null 2>&1; then
    echo -e "${GREEN}✓ Linting OK${NC}"
else
    echo -e "${YELLOW}⚠️  Warnings de linting détectés${NC}"
    echo "   → Vérifiez avec: npm run lint"
fi
echo ""

# 5. Rechercher des secrets potentiels dans le code
echo "5️⃣  Recherche de secrets dans le code..."
secrets_found=0

if grep -r "supabase\.co/.*anon" --include="*.ts" --include="*.tsx" --include="*.js" --include="*.jsx" . 2>/dev/null | grep -v "node_modules" | grep -v ".next"; then
    echo -e "${RED}❌ Clés Supabase détectées dans le code !${NC}"
    secrets_found=1
fi

if grep -r "sk_.*" --include="*.ts" --include="*.tsx" . 2>/dev/null | grep -v "node_modules" | grep -v ".next"; then
    echo -e "${RED}❌ Clés API potentielles détectées !${NC}"
    secrets_found=1
fi

if [ $secrets_found -eq 0 ]; then
    echo -e "${GREEN}✓ Aucun secret détecté dans le code${NC}"
else
    echo -e "${RED}   → Utilisez les variables d'environnement !${NC}"
    errors=$((errors + 1))
fi
echo ""

# 6. Vérifier que .env.example existe
echo "6️⃣  Vérification de .env.example..."
if [ -f ".env.example" ]; then
    echo -e "${GREEN}✓ .env.example présent${NC}"
else
    echo -e "${YELLOW}⚠️  .env.example manquant${NC}"
    echo "   → Créez un .env.example pour les contributeurs"
fi
echo ""

# 7. Vérifier la taille des fichiers
echo "7️⃣  Vérification de la taille du repo..."
repo_size=$(du -sh . 2>/dev/null | cut -f1)
echo "   Taille actuelle: $repo_size"
if [ $(du -s . | cut -f1) -gt 100000 ]; then
    echo -e "${YELLOW}⚠️  Le repo est assez volumineux (>100MB)${NC}"
    echo "   → Vérifiez qu'il n'y a pas de gros fichiers inutiles"
else
    echo -e "${GREEN}✓ Taille du repo OK${NC}"
fi
echo ""

# Résumé
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
if [ $errors -eq 0 ]; then
    echo -e "${GREEN}✅ SUCCÈS: Prêt pour GitHub !${NC}"
    echo ""
    echo "Commandes pour pusher:"
    echo "  git add ."
    echo "  git commit -m \"🎉 Initial commit\""
    echo "  git push -u origin main"
else
    echo -e "${RED}❌ $errors erreur(s) détectée(s)${NC}"
    echo "   → Corrigez les erreurs avant de pusher"
    exit 1
fi
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
