# Reneta Systems - Gestionnaire de Tâches

Application web moderne de gestion de tâches avec interface élégante et fonctionnalités complètes.

![Reneta Systems](https://img.shields.io/badge/Reneta-Systems-blue)
![React](https://img.shields.io/badge/React-19-61dafb)
![Tailwind](https://img.shields.io/badge/Tailwind-v3-38bdf8)
![DaisyUI](https://img.shields.io/badge/DaisyUI-5.5-5a0ef9)

## ✨ Fonctionnalités

- ✅ Ajout, édition et suppression de tâches
- ✅ Marquage des tâches comme complétées
- ✅ Archivage des tâches
- ✅ Filtres (Toutes, Actives, Complétées, Archivées)
- ✅ Dashboard avec statistiques en temps réel
- ✅ 32 thèmes au choix (light/dark modes)
- ✅ Persistance locale (localStorage)
- ✅ Animations et transitions fluides
- ✅ Interface responsive (mobile & desktop)

## 🚀 Démarrage rapide

### Prérequis
- Node.js 18+
- npm ou yarn

### Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Ouvrir dans le navigateur
# L'URL sera affichée dans le terminal (ex: http://localhost:5173)
```

### Build de production

```bash
# Créer le build optimisé
npm run build

# Prévisualiser le build
npm run preview
```

## 🛠️ Technologies utilisées

- **React 19** - Framework UI
- **Vite** - Build tool rapide
- **Tailwind CSS v3** - Framework CSS utility-first
- **DaisyUI** - Bibliothèque de composants
- **Heroicons** - Icônes SVG
- **LocalStorage API** - Persistance des données

## 📁 Structure du projet

```
src/
├── components/         # Composants React
│   ├── TaskForm.jsx   # Formulaire d'ajout/édition
│   ├── TaskItem.jsx   # Carte de tâche
│   ├── TaskList.jsx   # Liste des tâches
│   ├── FilterBar.jsx  # Barre de filtres
│   ├── EmptyState.jsx # État vide
│   └── ThemeSelector.jsx # Sélecteur de thèmes
├── reducers/          # Reducers pour la gestion d'état
├── utils/             # Utilitaires et constantes
├── App.jsx            # Composant principal
├── App.css            # Styles personnalisés
└── main.jsx           # Point d'entrée
```

## 🎨 Personnalisation

### Thèmes disponibles
L'application propose 32 thèmes DaisyUI dont:
- Light, Dark
- Cupcake, Bumblebee, Emerald
- Synthwave, Cyberpunk, Retro
- Et bien d'autres...

### Modifier le logo
Le logo se trouve dans `src/App.jsx` ligne 139-161. C'est un SVG personnalisable.

### Ajouter des animations
Les animations CSS sont définies dans `src/App.css`. Vous pouvez:
1. Créer de nouvelles keyframes
2. Les appliquer aux composants via les classes Tailwind

## 🐛 Résolution de problèmes

### Le CSS ne s'applique pas
Rafraîchir le navigateur avec `Ctrl+F5` pour vider le cache.

### Mode dark non fonctionnel
Vérifiez que les styles forcés sont présents dans `src/App.css` avec `!important`.

### Port déjà utilisé
Vite assignera automatiquement un nouveau port (5174, 5175, etc.).

## 📝 Scripts disponibles

```bash
npm run dev      # Serveur de développement
npm run build    # Build de production
npm run preview  # Prévisualiser le build
npm run lint     # Linter le code
```

## 🤝 Contribution

Ce projet a été développé par **Claude Code** pour **Reneta Systems**.

## 📄 Licence

Ce projet est privé et appartient à Reneta Systems.

## 📧 Contact

Pour toute question concernant ce projet, contactez Reneta Systems.

---

**Développé avec ❤️ par Claude Code**
