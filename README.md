# Annuaire Utilisateurs

Une application web moderne et responsive conçue avec React et Vite pour visualiser et explorer des données utilisateurs. Ce projet démontre l'intégration d'API RESTful avec une interface utilisateur premium, offrant une expérience fluide et soignée.

## Fonctionnalités

*   **Récupération Dynamique de Données** : Affiche les données utilisateurs en temps réel depuis une API distante via Axios.
*   **Mise en Page Responsive** : Une grille élégante de cartes utilisateurs adaptée à toutes les tailles d'écran (Mobile, Tablette, Bureau).
*   **Détails Interactifs** : Cliquez sur un utilisateur pour révéler des informations de profil complètes (Entreprise, Adresse, Contact) dans une interface modale soignée.
*   **UI/UX Premium** : Stylisé avec **Tailwind CSS 4** et **DaisyUI 5**, utilisant le thème professionnel 'Corporate' pour une esthétique propre et orientée business.
*   **Performance Optimisée** : Construit sur Vite pour des builds de développement et de production ultra-rapides.

## Stack Technique

*   **Frontend** : React 19
*   **Outil de Build** : Vite
*   **Style** : Tailwind CSS 4, DaisyUI 5
*   **Client HTTP** : Axios

## Pour Commencer

### Prérequis

*   Node.js (Dernière version LTS recommandée)
*   npm ou yarn

### Installation

1.  Cloner le dépôt :
    ```bash
    git clone https://github.com/melvin-phyllis/API-Checkpoint.git
    ```
2.  Naviguer dans le dossier du projet :
    ```bash
    cd API-Checkpoint
    ```
3.  Installer les dépendances :
    ```bash
    npm install
    ```

### Lancer l'Application

Démarrer le serveur de développement :

```bash
npm run dev
```

Ouvrez votre navigateur et naviguez vers `http://localhost:5173` (ou le port indiqué dans votre terminal).

## Structure du Projet

*   `src/components` : Contient les composants UI réutilisables comme `UserList` (grille principale) et `OpenModal` (vue détaillée).
*   `src/controllers` : Gère la logique API et la récupération des données.
*   `src/css` : Styles globaux et configuration Tailwind/DaisyUI.

---
*Conçu avec précision et souci du détail.*
