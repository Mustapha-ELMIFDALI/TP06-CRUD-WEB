# TP06 — Application CRUD de Gestion des Utilisateurs

<div align="center">

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react)
![Express](https://img.shields.io/badge/Express.js-4.x-000000?style=flat&logo=express)
![MySQL](https://img.shields.io/badge/MySQL-8.x-4479A1?style=flat&logo=mysql)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=flat&logo=bootstrap)
![Node](https://img.shields.io/badge/Node.js-18+-339933?style=flat&logo=node.js)

**Module :** Technologies Web | **Master :** SDIA 1 (2026)  
**Auteur :** Mustapha Elmifdali | **Encadrante :** Pr. Oumayma AGHERAI

</div>

---

## Présentation

Application web full-stack de gestion des utilisateurs avec les opérations CRUD complètes (Create, Read, Update, Delete). Développée dans le cadre du TP06 du module Technologies Web du programme Master SDIA 1.

### Fonctionnalités

- **Tableau de bord** — statistiques en temps réel (total, actifs, inactifs, admins)
- **Liste des utilisateurs** — tableau paginé avec recherche et filtres avancés
- **Création** — formulaire de création avec validation et aperçu en temps réel
- **Modification** — édition en modal avec pré-remplissage des données
- **Suppression** — confirmation avant suppression définitive
- **Filtrage** — par rôle, statut et recherche textuelle
- **Pagination** — navigation fluide entre les pages
- **Notifications** — toasts de confirmation/erreur
- **Design responsive** — compatible mobile et desktop

---

## Architecture du projet

```
TP06-CRUD-WEB/
├── backend/                    # API REST Express.js
│   ├── server.js               # Point d'entrée & routes API
│   ├── db.js                   # Connexion MySQL (pool)
│   ├── init.sql                # Script SQL d'initialisation
│   └── package.json
│
├── frontend/                   # Application React.js
│   ├── src/
│   │   ├── components/
│   │   │   ├── Sidebar.jsx     # Navigation latérale
│   │   │   ├── Topbar.jsx      # Barre supérieure
│   │   │   ├── UserModal.jsx   # Modal création/édition
│   │   │   ├── DeleteModal.jsx # Modal confirmation suppression
│   │   │   └── Toast.jsx       # Notifications
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx   # Tableau de bord
│   │   │   ├── Utilisateurs.jsx# Liste & CRUD
│   │   │   └── AjouterUtilisateur.jsx
│   │   ├── services/
│   │   │   └── api.js          # Appels HTTP Axios
│   │   ├── App.jsx             # Routage principal
│   │   ├── main.jsx            # Point d'entrée React
│   │   └── index.css           # Styles globaux
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## Stack technique

| Couche | Technologie | Version | Rôle |
|--------|-------------|---------|------|
| Frontend | React.js | 18 | Interface utilisateur SPA |
| Frontend | Bootstrap | 5.3 | Framework CSS responsive |
| Frontend | Bootstrap Icons | 1.x | Icônes vectorielles |
| Frontend | React Router | 6 | Routage côté client |
| Frontend | Axios | 1.x | Client HTTP |
| Frontend | Vite | 5 | Bundler & serveur dev |
| Backend | Express.js | 4.18 | API REST |
| Backend | mysql2 | 3.x | Driver MySQL (Promise) |
| Backend | CORS | 2.x | Gestion des origines croisées |
| Base de données | MySQL | 8.x | Stockage persistant |
| Runtime | Node.js | 18+ | Environnement JavaScript |

---

## API REST — Endpoints

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| `GET` | `/api/utilisateurs` | Liste tous les utilisateurs (avec filtres optionnels) |
| `GET` | `/api/utilisateurs/:id` | Récupère un utilisateur par ID |
| `POST` | `/api/utilisateurs` | Crée un nouvel utilisateur |
| `PUT` | `/api/utilisateurs/:id` | Met à jour un utilisateur existant |
| `DELETE` | `/api/utilisateurs/:id` | Supprime un utilisateur |
| `GET` | `/api/stats` | Statistiques globales |

### Paramètres de filtrage (GET /api/utilisateurs)
```
?search=mustapha      → Recherche dans nom, prénom, email
?role=admin           → Filtre par rôle (admin/moderateur/utilisateur)
?statut=actif         → Filtre par statut (actif/inactif)
```

### Exemple de réponse
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "nom": "Elmifdali",
      "prenom": "Mustapha",
      "email": "mustaphamifdali2001@gmail.com",
      "telephone": "0612345678",
      "role": "admin",
      "statut": "actif",
      "date_creation": "2026-05-26T10:00:00.000Z",
      "date_modification": "2026-05-26T10:00:00.000Z"
    }
  ],
  "total": 1
}
```

---

## Prérequis

- **Node.js** >= 18.x
- **MySQL** >= 8.x (sans mot de passe pour root en local)
- **npm** >= 9.x

---

## Installation et démarrage

### 1. Cloner le dépôt
```bash
git clone https://github.com/Mustapha-ELMIFDALI/TP06-CRUD-WEB.git
cd TP06-CRUD-WEB
```

### 2. Initialiser la base de données
```sql
-- Dans MySQL Workbench ou terminal MySQL :
source backend/init.sql;
```
Ou via ligne de commande :
```bash
mysql -u root < backend/init.sql
```

### 3. Installer les dépendances backend
```bash
cd backend
npm install
```

### 4. Installer les dépendances frontend
```bash
cd ../frontend
npm install
```

### 5. Démarrer le backend
```bash
cd backend
npm run dev       # avec nodemon (développement)
# ou
npm start         # production
```
Le serveur démarre sur **http://localhost:5000**

### 6. Démarrer le frontend
```bash
cd frontend
npm run dev
```
L'application est disponible sur **http://localhost:5173**

---

## Base de données

### Schéma de la table `utilisateurs`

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

---

## Pages de l'application

### Tableau de bord (`/`)
- Cartes statistiques animées (total, actifs, inactifs, admins)
- Tableau des 5 derniers utilisateurs inscrits
- Informations sur le projet et la stack technique

### Liste des utilisateurs (`/utilisateurs`)
- Tableau paginé (8 utilisateurs/page)
- Barre de recherche en temps réel
- Filtres par rôle et statut
- Actions : modifier (modal) et supprimer (modal de confirmation)
- Avatars colorés générés automatiquement

### Ajouter un utilisateur (`/ajouter`)
- Formulaire complet avec validation côté client
- Aperçu en temps réel de la fiche utilisateur
- Redirection automatique après création

---

## Auteur & Encadrement

| | |
|---|---|
| **Étudiant** | Mustapha Elmifdali |
| **Email** | mustaphamifdali2001@gmail.com |
| **Encadrante** | Pr. Oumayma AGHERAI |
| **Module** | Technologies Web |
| **Filière** | Master SDIA 1 |
| **Année** | 2025–2026 |
| **Université** | Faculté des Sciences |

---

## Licence

Projet académique — TP06 Technologies Web, Master SDIA 1 (2026).
