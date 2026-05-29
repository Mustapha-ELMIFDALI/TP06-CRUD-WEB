# Rapport de Travaux Pratiques — TP06
## Application Web CRUD de Gestion des Utilisateurs

---

<div align="center">

**Université :** Faculté des Sciences  
**Filière :** Master — Systèmes Distribués et Intelligence Artificielle (SDIA 1)  
**Module :** Technologies Web  
**Année universitaire :** 2025–2026

---

| | |
|:---:|:---:|
| **Réalisé par** | Mustapha ELMIFDALI |
| **Email** | mustaphamifdali2001@gmail.com |
| **Encadrante** | Pr. Oumayma AGHERAI |
| **Date de réalisation** | 26–29 Mai 2026 |

</div>

---

## Table des matières

1. [Introduction](#1-introduction)
2. [Objectifs du TP](#2-objectifs-du-tp)
3. [Architecture de l'application](#3-architecture-de-lapplication)
4. [Base de données](#4-base-de-données)
5. [Backend — API REST Express.js](#5-backend--api-rest-expressjs)
6. [Frontend — Application React.js](#6-frontend--application-reactjs)
7. [Captures d'écran](#7-captures-décran)
8. [Fonctionnalités implémentées](#8-fonctionnalités-implémentées)
9. [Difficultés rencontrées et solutions](#9-difficultés-rencontrées-et-solutions)
10. [Conclusion](#10-conclusion)

---

## 1. Introduction

Ce rapport présente la réalisation du TP06 dans le cadre du module **Technologies Web** du Master SDIA 1. L'objectif principal est le développement d'une application web full-stack permettant la **gestion complète des utilisateurs** via les opérations CRUD (Create, Read, Update, Delete).

L'application adopte une architecture client-serveur découplée :
- Un **backend RESTful** développé avec **Express.js** et **MySQL**
- Un **frontend SPA** (Single Page Application) développé avec **React.js** et **Bootstrap 5**

Cette séparation permet une meilleure maintenabilité, scalabilité et réutilisabilité des composants.

---

## 2. Objectifs du TP

### Objectifs pédagogiques
- Maîtriser le développement d'une API REST avec Express.js
- Implémenter les opérations CRUD sur une base de données MySQL
- Développer une interface utilisateur réactive avec React.js
- Appliquer les concepts de routage côté client (React Router)
- Intégrer un framework CSS (Bootstrap 5) pour un design professionnel
- Gérer les appels HTTP asynchrones avec Axios

### Compétences visées
- Architecture MVC appliquée au développement web
- Conception et implémentation d'une API RESTful
- Développement de composants React réutilisables
- Gestion de l'état applicatif en React (hooks : useState, useEffect, useCallback)
- Validation des données côté client et côté serveur
- Gestion des erreurs et retours utilisateur

---

## 3. Architecture de l'application

### Architecture globale

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENT (Browser)                      │
│  ┌─────────────────────────────────────────────────┐   │
│  │              React.js Application                │   │
│  │  ┌──────────┐  ┌───────────┐  ┌─────────────┐  │   │
│  │  │Dashboard │  │Utilisateurs│  │    Ajouter  │  │   │
│  │  │  Page    │  │   Page    │  │ Utilisateur │  │   │
│  │  └──────────┘  └───────────┘  └─────────────┘  │   │
│  │         React Router (SPA Navigation)            │   │
│  │                  Axios (HTTP Client)              │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────┬───────────────────────────────────┘
                      │  HTTP/REST (port 5000)
                      │  JSON Request/Response
┌─────────────────────▼───────────────────────────────────┐
│                    SERVER (Node.js)                       │
│  ┌─────────────────────────────────────────────────┐   │
│  │             Express.js API REST                  │   │
│  │  GET /api/utilisateurs    (liste + filtres)      │   │
│  │  GET /api/utilisateurs/:id (détail)              │   │
│  │  POST /api/utilisateurs   (création)             │   │
│  │  PUT /api/utilisateurs/:id (modification)        │   │
│  │  DELETE /api/utilisateurs/:id (suppression)      │   │
│  │  GET /api/stats           (statistiques)         │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────┬───────────────────────────────────┘
                      │  mysql2 (Driver Promise)
┌─────────────────────▼───────────────────────────────────┐
│                  MySQL Database                           │
│         Base de données : tp06_crud                      │
│         Table : utilisateurs                             │
└─────────────────────────────────────────────────────────┘
```

### Structure des fichiers

```
TP06-CRUD-WEB/
├── backend/
│   ├── server.js          # Serveur Express + routes API
│   ├── db.js              # Pool de connexions MySQL
│   ├── init.sql           # Script d'initialisation BDD
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/    # Composants réutilisables
│   │   ├── pages/         # Pages de l'application
│   │   ├── services/      # Couche d'accès API (Axios)
│   │   ├── App.jsx        # Routeur principal
│   │   └── index.css      # Styles globaux
│   └── package.json
├── .gitignore
├── README.md
└── RAPPORT.md
```

---

## 4. Base de données

### Modèle de données

La base de données `tp06_crud` contient une table principale `utilisateurs` :

```sql
CREATE TABLE utilisateurs (
  id               INT AUTO_INCREMENT PRIMARY KEY,
  nom              VARCHAR(100) NOT NULL,
  prenom           VARCHAR(100) NOT NULL,
  email            VARCHAR(150) NOT NULL UNIQUE,
  telephone        VARCHAR(20),
  role             ENUM('admin', 'utilisateur', 'moderateur') DEFAULT 'utilisateur',
  statut           ENUM('actif', 'inactif') DEFAULT 'actif',
  date_creation    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  date_modification TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Description des champs

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| `id` | INT | PK, AUTO_INCREMENT | Identifiant unique |
| `nom` | VARCHAR(100) | NOT NULL | Nom de famille |
| `prenom` | VARCHAR(100) | NOT NULL | Prénom |
| `email` | VARCHAR(150) | NOT NULL, UNIQUE | Adresse email |
| `telephone` | VARCHAR(20) | NULL | Numéro de téléphone |
| `role` | ENUM | DEFAULT 'utilisateur' | Rôle dans le système |
| `statut` | ENUM | DEFAULT 'actif' | État du compte |
| `date_creation` | TIMESTAMP | DEFAULT NOW() | Date de création |
| `date_modification` | TIMESTAMP | ON UPDATE NOW() | Dernière modification |

---

## 5. Backend — API REST Express.js

### Configuration du serveur

```javascript
const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());           // Autoriser les requêtes cross-origin
app.use(express.json());   // Parser le body JSON
```

### Pool de connexions MySQL

L'utilisation d'un pool de connexions (`mysql2/promise`) permet de gérer efficacement les connexions concurrentes :

```javascript
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'tp06_crud',
  connectionLimit: 10
});
module.exports = pool.promise();
```

### Endpoints implémentés

#### GET /api/utilisateurs — Liste avec filtres
- Supporte les paramètres `search`, `role`, `statut`
- Construction dynamique de la requête SQL
- Tri par date de création décroissante

#### POST /api/utilisateurs — Création
- Validation : champs obligatoires (nom, prénom, email)
- Vérification d'unicité de l'email
- Retourne l'objet créé avec code 201

#### PUT /api/utilisateurs/:id — Modification
- Vérification de l'existence de l'utilisateur
- Vérification d'unicité email (exclusion de l'utilisateur courant)

#### DELETE /api/utilisateurs/:id — Suppression
- Vérification de l'existence avant suppression

#### GET /api/stats — Statistiques
- Agrégation : total, actifs, inactifs, admins

---

## 6. Frontend — Application React.js

### Composants principaux

#### `App.jsx` — Routeur principal
Configuration du routage avec React Router v6 :
- `/` → Dashboard
- `/utilisateurs` → Liste CRUD
- `/ajouter` → Formulaire de création

#### `Sidebar.jsx` — Navigation
- Navigation latérale fixe avec liens actifs
- Filtres rapides (admins, actifs, inactifs)
- Branding du projet

#### `Dashboard.jsx` — Tableau de bord
- Statistiques en temps réel via `Promise.all`
- Cartes animées au survol
- Tableau des 5 derniers utilisateurs

#### `Utilisateurs.jsx` — Page CRUD principale
Implémente toutes les opérations CRUD avec :
- **Recherche** en temps réel côté client
- **Filtrage** par rôle et statut
- **Pagination** (8 utilisateurs/page)
- **Avatars** colorés générés algorithmiquement

#### `UserModal.jsx` — Formulaire modal
- Réutilisable pour création ET modification
- Validation complète côté client
- Gestion des erreurs API (email dupliqué, etc.)

#### `api.js` — Couche de service
Centralisation des appels HTTP avec Axios :
```javascript
const API = axios.create({ baseURL: 'http://localhost:5000/api' });
export const getUtilisateurs = (params) => API.get('/utilisateurs', { params });
export const createUtilisateur = (data) => API.post('/utilisateurs', data);
// ...
```

### Gestion de l'état

Utilisation des hooks React :
- `useState` — état local des composants
- `useEffect` — chargement des données et effets de bord
- `useCallback` — mémoïsation des fonctions de rechargement

---

## 7. Captures d'écran

> *Note : Les captures ci-dessous décrivent les écrans de l'application.*

### Écran 1 — Tableau de bord
```
┌────────────────────────────────────────────────────────────┐
│ SIDEBAR          │ TOPBAR: Tableau de bord                 │
│                  │─────────────────────────────────────────│
│ ● Dashboard      │  [5 Total] [4 Actifs] [1 Inactif] [1 Admin]  │
│   Utilisateurs   │─────────────────────────────────────────│
│   Ajouter        │  Utilisateurs récents                   │
│                  │  ┌──────────────────────────────────┐   │
│ Filtres          │  │ ME  Mustapha Elmifdali | admin   │   │
│ ● Admins         │  │ OA  Oumayma Agherai   | modérat. │   │
│ ● Actifs         │  │ SE  Sara El Idrissi   | utilisat.│   │
│ ● Inactifs       │  └──────────────────────────────────┘   │
└────────────────────────────────────────────────────────────┘
```

### Écran 2 — Liste des utilisateurs
```
┌────────────────────────────────────────────────────────────┐
│ SIDEBAR          │ [🔍 Rechercher...] [Rôle ▼] [Statut ▼] │
│                  │─────────────────────────────────────────│
│                  │ #│ Utilisateur │ Email │ Rôle │ Actions │
│                  │ 1│ ME Mustapha │ ...   │ Admin│ ✏️ 🗑️  │
│                  │ 2│ OA Oumayma  │ ...   │ Modér│ ✏️ 🗑️  │
│                  │ 3│ SE Sara     │ ...   │ User │ ✏️ 🗑️  │
│                  │─────────────────────────────────────────│
│                  │              [< 1 2 3 >]                │
└────────────────────────────────────────────────────────────┘
```

### Écran 3 — Modal de création/modification
```
┌─────────────────────────────────────────┐
│ ➕ Nouvel utilisateur            [×]    │
│─────────────────────────────────────────│
│ Nom *    [________________]             │
│ Prénom * [________________]             │
│ Email *  [✉ ________________________]  │
│ Tél.     [📱 ________________________]  │
│ Rôle     [Utilisateur      ▼]          │
│ Statut   (●) Actif  ( ) Inactif        │
│─────────────────────────────────────────│
│ Aperçu : [ME] Mustapha Elmifdali        │
│─────────────────────────────────────────│
│         [Annuler]  [✓ Créer]           │
└─────────────────────────────────────────┘
```

### Écran 4 — Modal de suppression
```
┌──────────────────────────────┐
│        🗑️ (rouge)            │
│  Supprimer l'utilisateur     │
│                              │
│  "Mustapha Elmifdali"        │
│                              │
│  Action irréversible !       │
│                              │
│  [Annuler] [🗑️ Supprimer]   │
└──────────────────────────────┘
```

### Écran 5 — Formulaire d'ajout
```
┌────────────────────────────────────────────────────────────┐
│ SIDEBAR          │ [← Retour]  Ajouter un utilisateur      │
│                  │─────────────────────────────────────────│
│                  │  ┌─────────────────────────────────┐   │
│                  │  │ ➕ Informations de l'utilisateur │   │
│                  │  │ Nom *    [___________________]   │   │
│                  │  │ Prénom * [___________________]   │   │
│                  │  │ Email *  [✉ _________________]   │   │
│                  │  │ Téléphone [📱 _______________]   │   │
│                  │  │ Rôle [Utilisateur ▼]             │   │
│                  │  │ Statut (●) Actif ( ) Inactif     │   │
│                  │  │ Aperçu : [??] Prénom Nom         │   │
│                  │  │  [Reset]  [Annuler]  [Créer ✓]  │   │
│                  │  └─────────────────────────────────┘   │
└────────────────────────────────────────────────────────────┘
```

---

## 8. Fonctionnalités implémentées

### Backend (Express.js + MySQL)

| Fonctionnalité | Statut | Description |
|----------------|--------|-------------|
| API REST complète | ✅ | 6 endpoints CRUD + stats |
| Pool connexions MySQL | ✅ | Gestion efficace des connexions |
| Validation serveur | ✅ | Vérification champs obligatoires |
| Unicité email | ✅ | Contrôle base de données |
| Filtrage dynamique | ✅ | Requêtes SQL paramétrées |
| Gestion d'erreurs | ✅ | Codes HTTP appropriés (400, 404, 409, 500) |
| Données de test | ✅ | 5 utilisateurs pré-insérés |

### Frontend (React.js + Bootstrap)

| Fonctionnalité | Statut | Description |
|----------------|--------|-------------|
| Tableau de bord | ✅ | Stats + utilisateurs récents |
| Liste paginée | ✅ | 8 items/page avec navigation |
| Recherche temps réel | ✅ | Filtrage côté client |
| Filtres avancés | ✅ | Par rôle et statut |
| Création utilisateur | ✅ | Formulaire + validation + aperçu |
| Modification (modal) | ✅ | Pré-remplissage + validation |
| Suppression (modal) | ✅ | Confirmation obligatoire |
| Avatars dynamiques | ✅ | Couleurs générées par hachage |
| Notifications toast | ✅ | Succès/erreur avec auto-fermeture |
| Chargement (spinner) | ✅ | États de chargement visuels |
| Design responsive | ✅ | Bootstrap grid system |
| Navigation SPA | ✅ | React Router v6 |

---

## 9. Difficultés rencontrées et solutions

### 1. Gestion des CORS
**Problème :** Les requêtes du frontend (port 5173) vers le backend (port 5000) étaient bloquées par la politique CORS.  
**Solution :** Intégration du middleware `cors` dans Express.js avec configuration permissive pour le développement.

### 2. Validation côté client vs serveur
**Problème :** Assurer la cohérence des validations entre les deux couches.  
**Solution :** Validation en deux niveaux — contrôles basiques côté React (format email, champs requis), contrôles de cohérence en base (unicité email) côté serveur.

### 3. Gestion des états asynchrones
**Problème :** Les appels API asynchrones créaient des conditions de course lors des mises à jour d'état React.  
**Solution :** Utilisation de `useCallback` pour mémoïser la fonction de rechargement et `Promise.all` pour les appels parallèles dans le Dashboard.

### 4. Pagination et filtrage simultanés
**Problème :** La pagination devait se réinitialiser lors de l'application de nouveaux filtres.  
**Solution :** Ajout de `setPage(1)` dans le `useEffect` de filtrage pour remettre à la première page à chaque changement de filtre.

### 5. Unicité de l'email en modification
**Problème :** La vérification d'unicité devait exclure l'utilisateur en cours de modification.  
**Solution :** Requête SQL avec exclusion : `WHERE email = ? AND id != ?`.

---

## 10. Conclusion

Ce TP06 a permis de mettre en pratique les concepts fondamentaux du développement web full-stack moderne :

- **Architecture découplée** : La séparation stricte frontend/backend facilite la maintenance et les évolutions indépendantes.
- **API RESTful** : L'utilisation des méthodes HTTP (GET, POST, PUT, DELETE) et des codes de statut appropriés garantit une API robuste et standard.
- **Composants React** : La décomposition en composants réutilisables (Modal, Toast, Sidebar) démontre les bonnes pratiques du développement React.
- **Design professionnel** : Bootstrap 5 combiné à du CSS personnalisé produit une interface moderne et responsive.

Cette application constitue une base solide qui peut être étendue avec l'authentification JWT, des rôles granulaires, ou encore une interface d'administration avancée.

---

*Rapport rédigé par **Mustapha ELMIFDALI** — Master SDIA 1, Module Technologies Web, Pr. Oumayma AGHERAI — Mai 2026*
