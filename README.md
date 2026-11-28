# 🦁 ZooManager

**Application de gestion zoologique et de suivi environnemental**

ZooManager est une application web destinée à faciliter la gestion des animaux d'un zoo, le suivi de leurs comportements, la gestion de leurs habitats et la surveillance des conditions environnementales.

---

## 📸 Aperçu du projet

### Tableau de bord

![Interface ZooManager](docs/captures/dashboard.png)

### Modèle conceptuel des données (MCD)

![MCD ZooManager](docs/captures/MCD.png)

### Modèle logique des données (MLD)

![MLD ZooManager - Partie 1](docs/captures/mld.png)

![MLD ZooManager - Partie 2](docs/captures/mld-detail.png)

### Dictionnaire de données

![Dictionnaire de données - Partie 1](docs/captures/dictionnaire-1.png)

![Dictionnaire de données - Partie 2](docs/captures/dictionnaire-2.png)

![Dictionnaire de données - Partie 3](docs/captures/dictionnaire-3.png)

---

## 🎯 Présentation générale

ZooManager permet de centraliser les informations relatives aux animaux et à leur environnement.

L'application s'organise autour de huit modules :

| Module | Description |
|---|---|
| Espèces | Gestion des espèces animales |
| Animaux | Gestion des animaux du zoo |
| Facteurs environnementaux | Gestion des facteurs influençant les habitats |
| Comportements | Gestion du référentiel des comportements |
| Observations | Suivi des comportements des animaux |
| Habitats | Gestion des espaces de vie |
| Mesures environnementales | Enregistrement des mesures des habitats |
| Affectations | Historique des affectations des animaux aux habitats |

---

## 🗄️ Base de données

La base de données relationnelle comprend huit tables principales :

1. ESPECE
2. ANIMAL
3. FACTEUR_ENVIRONNEMENTAL
4. COMPORTEMENT
5. OBSERVATION_COMPORTEMENT
6. HABITAT
7. MESURE_ENVIRONNEMENTALE
8. AFFECTATION_HABITAT

La conception repose sur des clés primaires, des clés étrangères et des relations entre les différentes entités.

La table AFFECTATION_HABITAT permet notamment de conserver l'historique des affectations successives des animaux aux habitats.

### Documentation

- [Dictionnaire de données](docs/dictionnaire-donnees.md)
- [Modèles et captures](docs/captures/)

---

## 🛠️ Technologies utilisées

### Frontend
- React
- TypeScript
- Vite
- React Router
- Axios
- Lucide React

### Backend
- Node.js
- Express
- TypeScript
- API REST

### Base de données et environnement
- MySQL 8.4
- Docker
- Docker Compose
- Redis (prévu pour le cache)

### Outils
- Git
- GitHub
- Terminal macOS

---

## 🏗️ Architecture du projet

```text
ZooManager/
├── frontend/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── hooks/
│       └── types/
├── backend/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middlewares/
│       ├── models/
│       ├── routes/
│       └── services/
├── database/
│   └── schema.sql
├── docs/
│   ├── captures/
│   └── dictionnaire-donnees.md
├── backups/
├── docker-compose.yml
├── .env.example
└── README.md
```

---

## 🚀 Installation

### 1. Cloner le dépôt

```bash
git clone https://github.com/ddoghmane/ZooManager.git
cd ZooManager
```

### 2. Configurer les variables d'environnement

```bash
cp .env.example .env
```

Compléter les variables nécessaires dans le fichier `.env`.

Ne jamais publier ce fichier sur GitHub.

### 3. Démarrer Docker

```bash
docker compose up -d
```

### 4. Installer et lancer le backend

```bash
cd backend
npm install
npm run dev
```

### 5. Installer et lancer le frontend

Dans un deuxième terminal :

```bash
cd ~/Desktop/ZooManager/frontend
npm install
npm run dev
```

Application frontend : http://localhost:5173

API backend : http://localhost:3000

---

## 🔌 API REST

| Ressource | Route |
|---|---|
| Espèces | `/api/especes` |
| Animaux | `/api/animaux` |
| Facteurs | `/api/facteurs` |
| Comportements | `/api/comportements` |
| Observations | `/api/observations` |
| Habitats | `/api/habitats` |
| Mesures | `/api/mesures` |
| Affectations | `/api/affectations` |

Les opérations CRUD permettent de créer, consulter, modifier et supprimer les données.

---

## 📈 Perspectives d'évolution

Les prochaines évolutions pourront notamment porter sur :

- La gestion des régimes alimentaires quotidiens.
- La gestion des ingrédients et de leur composition nutritionnelle.
- Le suivi des besoins nutritionnels par espèce.
- Le calcul des coûts alimentaires et des soins journaliers.
- Le développement de statistiques et de tableaux de bord.
- L'amélioration du suivi des animaux et de leur environnement.

---

## 📚 Origine et histoire du projet

### L'exercice initial

ZooManager trouve son origine dans un exercice de conception et de modélisation d'une base de données consacré à la gestion des animaux d'un zoo.

L'énoncé initial portait principalement sur l'alimentation et les soins :

- Chaque animal possède un régime alimentaire qui peut varier d'un jour à l'autre.
- Un régime est constitué d'un mélange d'ingrédients, chacun en quantité déterminée.
- Chaque animal possède, selon son espèce, des besoins nutritionnels minimaux et maximaux (calcium, protéines, etc.), exprimés en mg par unité de poids de l'animal.
- Chaque ingrédient possède une teneur connue en nutriments, exprimée en mg par kg d'ingrédient.
- Chaque ingrédient possède un coût unitaire.
- Les soins nécessaires à chaque animal sont évalués en francs par jour et peuvent varier d'un jour à l'autre.

Cet exercice constituait le point de départ de la réflexion sur les entités, les associations, les relations entre les données et la conception d'une base de données relationnelle.

### De l'exercice à un projet plus complet

Plutôt que de me limiter à l'énoncé initial, j'ai choisi d'explorer d'autres pistes et d'imaginer de nouvelles fonctionnalités avec l'aide de l'intelligence artificielle.

Cette exploration m'a conduit à élargir le sujet vers une application de gestion zoologique plus globale, intégrant notamment :

- La gestion des espèces et des animaux.
- Le suivi des comportements et des observations.
- La gestion des habitats.
- L'historique des affectations des animaux.
- Le suivi des facteurs environnementaux.
- L'enregistrement des mesures environnementales.

L'intelligence artificielle a été utilisée comme un outil d'accompagnement pour approfondir les idées, explorer des possibilités, réfléchir à l'architecture et progresser dans le développement.

### Une démarche d'apprentissage

Ce projet me permet de mettre en pratique plusieurs compétences :

- La modélisation conceptuelle et logique des données.
- La conception de bases de données relationnelles.
- SQL et les relations entre tables.
- Le développement backend avec Node.js et Express.
- Le développement frontend avec React et TypeScript.
- La création et l'utilisation d'une API REST.
- La gestion du code source avec Git et GitHub.

ZooManager est donc parti d'un exercice de modélisation pour évoluer progressivement vers un projet personnel de développement web, construit dans une démarche d'apprentissage et d'exploration.

---

**ZooManager — Gestion zoologique et suivi environnemental.**
