# 🦁 ZooManager

**Logiciel professionnel de gestion zoologique, de suivi environnemental et de découverte pédagogique.**

ZooManager est une application web conçue pour accompagner la gestion quotidienne d'un parc zoologique. Elle permet de centraliser les informations sur les espèces, les animaux, leurs habitats, leurs comportements et les conditions environnementales.

Le projet possède également un espace dédié aux visiteurs, avec des fiches pédagogiques illustrées, des informations sur la biodiversité et des contenus destinés à sensibiliser le public à la protection des animaux.

---

## 📸 Aperçu du projet

### Tableau de bord

![Tableau de bord ZooManager](docs/captures/dashboard.png)

### Conception et modélisation de la base de données

**Modèle conceptuel des données (MCD)**

![MCD ZooManager](docs/captures/MCD.png)

**Modèle logique des données (MLD)**

![MLD ZooManager](docs/captures/mld.png)

![Détail du MLD](docs/captures/mld-detail.png)

**Dictionnaire de données**

![Dictionnaire - Partie 1](docs/captures/dictionnaire-1.png)

![Dictionnaire - Partie 2](docs/captures/dictionnaire-2.png)

![Dictionnaire - Partie 3](docs/captures/dictionnaire-3.png)

---

## 🎯 Présentation du projet

ZooManager s'articule autour de deux espaces complémentaires.

### 1. Espace professionnel — Gestion du zoo

Cet espace permet aux responsables et aux équipes du parc de gérer les informations nécessaires au suivi des animaux et de leur environnement.

| Module | Fonctionnalités |
|---|---|
| Espèces | Gestion des espèces animales |
| Animaux | Gestion des animaux et de leurs informations |
| Habitats | Gestion des espaces de vie |
| Affectations | Suivi des affectations des animaux aux habitats |
| Comportements | Gestion du référentiel des comportements |
| Observations | Suivi des comportements observés |
| Facteurs environnementaux | Gestion des facteurs influençant les habitats |
| Mesures environnementales | Enregistrement et suivi des mesures |

L'objectif est de proposer un outil cohérent pour centraliser les informations et faciliter le suivi quotidien du parc zoologique.

### 2. Espace visiteurs — Découverte et pédagogie

ZooManager propose également un espace accessible au public, conçu pour rendre la découverte des animaux plus agréable et instructive.

Il comprend notamment :

- La découverte des différentes espèces animales.
- Des fiches pédagogiques illustrées.
- Des photographies permettant d'observer les animaux dans différentes positions et situations.
- Des informations sur leur alimentation, leur habitat et leur comportement.
- Des anecdotes et des contenus éducatifs.
- Des activités de découverte autour de la nature et de la biodiversité.
- Des contenus de sensibilisation aux espèces menacées et à leur protection.

La séparation entre les deux espaces permet de distinguer les informations professionnelles de gestion des contenus destinés aux visiteurs.

---

## 🐾 Galerie photographique

Le projet intègre 26 photographies d'animaux, utilisées pour enrichir visuellement l'espace visiteurs.

Quelques exemples :

| Lion — Simba | Girafe — Kibo |
|---|---|
| ![Simba](frontend/public/images/animaux/1-simba.jpg) | ![Kibo](frontend/public/images/animaux/5-kibo.jpg) |

| Éléphant — Dumbo | Zèbre — Bella |
|---|---|
| ![Dumbo](frontend/public/images/animaux/7-dumbo.jpg) | ![Bella](frontend/public/images/animaux/8-bella.jpg) |

| Panda roux — Miko | Manchot royal — Alba |
|---|---|
| ![Miko](frontend/public/images/animaux/11-miko.jpg) | ![Alba](frontend/public/images/animaux/24-alba.jpg) |

Les photographies permettent de donner une identité visuelle aux animaux et de rendre les fiches pédagogiques plus vivantes.

### Sources et licences des photographies

Les photographies proviennent de **Wikimedia Commons**.

Les licences varient selon les images : CC BY-SA 4.0, CC BY 2.0, CC0, domaine public et GFDL 1.2.

Les informations relatives aux auteurs, aux sources originales et aux licences sont regroupées dans :

[`frontend/public/images/animaux/credits-photos.json`](frontend/public/images/animaux/credits-photos.json)

Les conditions de réutilisation propres à chaque photographie doivent être respectées.

---

## 🗄️ Base de données

La base de données relationnelle repose notamment sur huit tables principales :

1. `ESPECE`
2. `ANIMAL`
3. `FACTEUR_ENVIRONNEMENTAL`
4. `COMPORTEMENT`
5. `OBSERVATION_COMPORTEMENT`
6. `HABITAT`
7. `MESURE_ENVIRONNEMENTALE`
8. `AFFECTATION_HABITAT`

La conception repose sur des clés primaires, des clés étrangères et des relations entre les différentes entités.

La table `AFFECTATION_HABITAT` permet notamment de conserver l'historique des affectations successives des animaux aux habitats.

Des données pédagogiques complémentaires permettent de gérer les informations destinées à l'espace visiteurs, indépendamment des données professionnelles de gestion.

### Documentation

- [Dictionnaire des données](docs/dictionnaire-donnees.md)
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
- Redis 7
- Docker
- Docker Compose

### Outils

- Git
- GitHub
- Terminal macOS

---

## 🏗️ Architecture du projet

```text
ZooManager/
│
├── frontend/
│   ├── public/
│   │   └── images/
│   │       └── animaux/
│   │           ├── credits-photos.json
│   │           └── photographies des animaux
│   │
│   └── src/
│       ├── components/
│       ├── pages/
│       │   └── visiteurs/
│       ├── services/
│       ├── hooks/
│       ├── styles/
│       └── types/
│
├── backend/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middlewares/
│       ├── models/
│       ├── routes/
│       └── services/
│
├── database/
│   └── schema.sql
│
├── docs/
│   ├── captures/
│   └── dictionnaire-donnees.md
│
├── scripts/
│   └── telecharger-photos-animaux.mjs
│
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

### 3. Démarrer les services Docker

```bash
docker compose up -d
```

### 4. Installer et lancer le backend

Dans un premier terminal :

```bash
cd backend
npm install
npm run dev
```

### 5. Installer et lancer le frontend

Dans un deuxième terminal, depuis la racine du projet :

```bash
cd frontend
npm install
npm run dev
```

### Accès à l'application

- Frontend : http://localhost:5173
- API backend : http://localhost:3000

---

## 🔌 API REST

L'application utilise une API REST pour communiquer entre le frontend et le backend.

| Ressource | Route |
|---|---|
| Espèces | `/api/especes` |
| Animaux | `/api/animaux` |
| Facteurs environnementaux | `/api/facteurs` |
| Comportements | `/api/comportements` |
| Observations | `/api/observations` |
| Habitats | `/api/habitats` |
| Mesures | `/api/mesures` |
| Affectations | `/api/affectations` |
| Espèces publiques | `/api/public/especes` |
| Animaux publics | `/api/public/animaux` |

Les routes publiques sont destinées à fournir les informations nécessaires à l'espace visiteurs, sans exposer les données internes de gestion.

---

## 📈 Perspectives d'évolution

Plusieurs pistes pourront enrichir le projet :

- Gestion détaillée des régimes alimentaires quotidiens.
- Gestion des ingrédients et de leur composition nutritionnelle.
- Suivi des besoins nutritionnels par espèce.
- Calcul des coûts alimentaires et des soins journaliers.
- Développement de statistiques et de tableaux de bord.
- Enrichissement des parcours pédagogiques.
- Développement de fonctionnalités interactives pour les visiteurs.
- Intégration de QR codes pour accéder aux fiches des animaux depuis le parc.

---

## 📚 Origine et histoire du projet

### L'exercice initial

ZooManager trouve son origine dans un exercice de conception et de modélisation d'une base de données consacré à la gestion des animaux d'un zoo.

L'énoncé initial portait principalement sur l'alimentation et les soins :

- Chaque animal possède un régime alimentaire qui peut varier d'un jour à l'autre.
- Un régime est constitué d'un mélange d'ingrédients, chacun en quantité déterminée.
- Chaque animal possède, selon son espèce, des besoins nutritionnels minimaux et maximaux (calcium, protéines, etc.).
- Chaque ingrédient possède une teneur connue en nutriments.
- Chaque ingrédient possède un coût unitaire.
- Les soins nécessaires à chaque animal sont évalués par jour et peuvent varier.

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
- La création d'un espace pédagogique destiné aux visiteurs.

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

**ZooManager — Un outil de gestion pour les équipes zoologiques et de découverte pour les visiteurs.**
