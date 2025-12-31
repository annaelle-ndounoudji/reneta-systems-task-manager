# Reneta Systems - Task Manager Project Context

## Instructions rapides pour Claude Code

Lorsque vous travaillez sur ce projet, gardez en tête:

### Stack technique
- React 19 + Vite
- Tailwind CSS v3 (PAS v4 - incompatible avec DaisyUI)
- DaisyUI pour les composants
- LocalStorage pour la persistance

### Principes de design
1. **Branding Reneta Systems** - Logo avec R+S, couleurs primaire/secondaire
2. **Animations subtiles** - Utiliser les keyframes dans App.css
3. **Mode dark compatible** - Toujours tester les deux modes
4. **Bordures forcées** - Utiliser `!important` pour checkboxes et inputs

### Structure des composants
- **App.jsx** : Layout principal, gestion d'état avec useReducer
- **TaskForm** : Input large avec icônes
- **TaskItem** : Carte avec hover effects, boutons visibles au survol
- **Stats Dashboard** : 4 cartes métriques avec animations

### Commandes fréquentes
```bash
npm run dev       # Port sera automatiquement assigné
npm run build     # Build de production
git add . && git commit -m "message"
```

### Résolution de problèmes

#### CSS ne s'applique pas
- Rafraîchir avec Ctrl+F5
- Vérifier que Tailwind v3 est installé (pas v4)

#### Mode dark cassé
- Ajouter `!important` dans App.css
- Utiliser variables HSL: `hsl(var(--bc) / 0.5)`

#### Serveur ne démarre pas
- Vérifier les ports occupés avec `/tasks`
- Tuer les shells avec KillShell

### Conventions de code
- Classes Tailwind directement dans JSX
- Composants fonctionnels avec hooks
- Commentaires en français pour la logique métier
- Commits descriptifs avec émojis appropriés

### Fichiers à ne jamais modifier
- `node_modules/`
- `package-lock.json` (sauf mise à jour dépendances)
- `.git/`

### Fichiers importants
- `src/App.css` - Animations et styles personnalisés
- `tailwind.config.js` - Configuration Tailwind + DaisyUI
- `src/App.jsx` - Point central de l'application
