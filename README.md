
# ZooManager

Application web de gestion et de suivi des animaux d'un zoo.

## Présentation

ZooManager est un projet visant à centraliser la gestion des animaux, des espèces, des habitats, des observations comportementales et des mesures environnementales.

## 📸 Captures d'écran du projet

### Interface de ZooManager

![Interface ZooManager](docs/captures/dashboard.png)

### Modèle conceptuel des données (MCD)

![MCD ZooManager](docs/captures/mcd.png)

### Modèle logique des données (MLD)

![MLD ZooManager](docs/captures/mld.png)

![MLD ZooManager - détail](docs/captures/mld-detail.png)

### Dictionnaire de données

![Dictionnaire de données - page 1](docs/captures/dictionnaire-1.png)

![Dictionnaire de données - page 2](docs/captures/dictionnaire-2.png)

![Dictionnaire de données - page 3](docs/captures/dictionnaire-3.png)

## Architecture technique

- React : interface utilisateur
- TypeScript : typage statique
- Node.js : environnement serveur
- Express : API REST
- MySQL 8.4 : base de données relationnelle
- Redis : système de cache

## Architecture du projet

```text
ZooManager/
├── frontend/
├── backend/
├── database/
├── docs/
├── docker-compose.yml
└── README.md
```

## Modélisation des données

Les documents de conception seront disponibles dans `docs/` :

- MCD : modèle conceptuel de données
- MLD : modèle logique de données
- MPD : modèle physique de données
- Dictionnaire de données

## Installation

Les instructions d'installation seront ajoutées au fur et à mesure du développement.

## Statut

Projet en cours de conception et de développement.

# ZooManager — Dictionnaire de données

**Projet :** ZooManager  
**Objet :** Système de gestion zoologique  
**Base de données :** MySQL 8.4  
**Version :** 1.0

---

## 1. Présentation

Le dictionnaire de données décrit les informations enregistrées dans la base de données ZooManager. Il précise le nom des champs, leur type, leur signification et les contraintes de chaque table.

La base de données est organisée autour de huit tables permettant de gérer les espèces, les animaux, les habitats, les comportements et les observations, ainsi que les mesures environnementales et les affectations des animaux aux habitats.

## 2. Liste des tables

| Table | Description |
|---|---|
| ESPECE | Informations sur les espèces animales |
| ANIMAL | Informations individuelles sur les animaux |
| FACTEUR_ENVIRONNEMENTAL | Facteurs influençant l'environnement |
| COMPORTEMENT | Types de comportements observables |
| OBSERVATION_COMPORTEMENT | Observations des comportements des animaux |
| HABITAT | Informations sur les habitats du zoo |
| MESURE_ENVIRONNEMENTALE | Mesures des paramètres environnementaux |
| AFFECTATION_HABITAT | Historique des affectations des animaux aux habitats |

## 3. Dictionnaire détaillé

### 3.1 Table ESPECE

**Rôle :** Enregistrer les informations générales relatives aux espèces animales.

| Champ | Type | Description | Contrainte |
|---|---|---|---|
| id_espece | BIGINT | Identifiant unique de l'espèce | PK |
| nom_commun | VARCHAR(100) | Nom courant de l'espèce | |
| nom_scientifique | VARCHAR(150) | Nom scientifique de l'espèce | |
| famille | VARCHAR(100) | Famille zoologique | |
| statut_conservation | VARCHAR(50) | Statut de conservation | |
| description_espece | TEXT | Description générale de l'espèce | |

### 3.2 Table ANIMAL

**Rôle :** Enregistrer les informations individuelles des animaux présents dans le zoo.

| Champ | Type | Description | Contrainte |
|---|---|---|---|
| id_animal | BIGINT | Identifiant unique de l'animal | PK |
| nom | VARCHAR(100) | Nom de l'animal | |
| sexe | VARCHAR(20) | Sexe de l'animal | |
| date_de_naissance | DATE | Date de naissance | |
| date_arrivee | DATE | Date d'arrivée au zoo | |
| origine | VARCHAR(255) | Origine géographique ou provenance | |
| statut | VARCHAR(30) | Statut actuel de l'animal | |
| description_individuelle | TEXT | Informations complémentaires | |
| id_espece | BIGINT | Espèce à laquelle appartient l'animal | FK |

**Clé étrangère :** `id_espece` référence `ESPECE(id_espece)`.

### 3.3 Table FACTEUR_ENVIRONNEMENTAL

**Rôle :** Définir les facteurs susceptibles d'influencer les conditions de vie des animaux.

| Champ | Type | Description | Contrainte |
|---|---|---|---|
| id_facteur | BIGINT | Identifiant unique du facteur | PK |
| libelle | VARCHAR(100) | Nom du facteur | |
| categorie | VARCHAR(50) | Catégorie du facteur | |
| description_facteur | TEXT | Description du facteur | |
| niveau_influence | VARCHAR(30) | Niveau d'influence sur l'environnement | |

### 3.4 Table COMPORTEMENT

**Rôle :** Répertorier les différents comportements pouvant être observés chez les animaux.

| Champ | Type | Description | Contrainte |
|---|---|---|---|
| id_comportement | BIGINT | Identifiant unique du comportement | PK |
| libelle_comportement | VARCHAR(100) | Nom du comportement | |
| categorie_comportement | VARCHAR(50) | Catégorie du comportement | |
| description_comportement | TEXT | Description du comportement | |

### 3.5 Table OBSERVATION_COMPORTEMENT

**Rôle :** Enregistrer les observations comportementales réalisées sur les animaux.

| Champ | Type | Description | Contrainte |
|---|---|---|---|
| id_observation | BIGINT | Identifiant unique de l'observation | PK |
| date_observation | TIMESTAMP | Date et heure de l'observation | |
| intensite | VARCHAR(30) | Intensité du comportement observé | |
| contexte_observation | TEXT | Contexte dans lequel l'observation est réalisée | |
| commentaire_analyse | TEXT | Analyse et commentaires de l'observation | |
| id_animal | BIGINT | Animal concerné par l'observation | FK |
| id_comportement | BIGINT | Comportement observé | FK |

**Clés étrangères :**
- `id_animal` référence `ANIMAL(id_animal)`.
- `id_comportement` référence `COMPORTEMENT(id_comportement)`.

### 3.6 Table HABITAT

**Rôle :** Décrire les espaces de vie et les installations accueillant les animaux.

| Champ | Type | Description | Contrainte |
|---|---|---|---|
| id_habitat | BIGINT | Identifiant unique de l'habitat | PK |
| nom_habitat | VARCHAR(150) | Nom de l'habitat | |
| type_habitat | VARCHAR(255) | Type ou catégorie d'habitat | |
| superficie_m2 | DECIMAL(10,2) | Superficie en mètres carrés | |
| localisation | VARCHAR(255) | Emplacement de l'habitat | |
| description | TEXT | Description de l'habitat | |
| statut_habitat | VARCHAR(30) | État ou statut de l'habitat | |

### 3.7 Table MESURE_ENVIRONNEMENTALE

**Rôle :** Enregistrer les mesures environnementales effectuées dans les habitats.

| Champ | Type | Description | Contrainte |
|---|---|---|---|
| id_mesure | BIGINT | Identifiant unique de la mesure | PK |
| valeur | DECIMAL(10,2) | Valeur numérique mesurée | |
| unite | VARCHAR(30) | Unité de mesure | |
| date_heure | DATETIME | Date et heure de la mesure | |
| commentaire | TEXT | Commentaire associé à la mesure | |
| id_habitat | BIGINT | Habitat concerné par la mesure | FK |
| id_facteur | BIGINT | Facteur environnemental mesuré | FK |

**Clés étrangères :**
- `id_habitat` référence `HABITAT(id_habitat)`.
- `id_facteur` référence `FACTEUR_ENVIRONNEMENTAL(id_facteur)`.

### 3.8 Table AFFECTATION_HABITAT

**Rôle :** Conserver l'historique des affectations des animaux aux différents habitats.

| Champ | Type | Description | Contrainte |
|---|---|---|---|
| id_affectation | BIGINT | Identifiant unique de l'affectation | PK |
| date_debut | DATE | Date de début de l'affectation | |
| date_fin | DATE | Date de fin de l'affectation | Nullable |
| motif | VARCHAR(255) | Motif de l'affectation | |
| id_animal | BIGINT | Animal affecté | FK |
| id_habitat | BIGINT | Habitat attribué | FK |

**Clés étrangères :**
- `id_animal` référence `ANIMAL(id_animal)`.
- `id_habitat` référence `HABITAT(id_habitat)`.

La date de fin peut être absente lorsqu'une affectation est toujours en cours.

## 4. Récapitulatif des clés étrangères

| Table | Clé étrangère | Table référencée |
|---|---|---|
| ANIMAL | id_espece | ESPECE |
| OBSERVATION_COMPORTEMENT | id_animal | ANIMAL |
| OBSERVATION_COMPORTEMENT | id_comportement | COMPORTEMENT |
| MESURE_ENVIRONNEMENTALE | id_habitat | HABITAT |
| MESURE_ENVIRONNEMENTALE | id_facteur | FACTEUR_ENVIRONNEMENTAL |
| AFFECTATION_HABITAT | id_animal | ANIMAL |
| AFFECTATION_HABITAT | id_habitat | HABITAT |

## 5. Règles de gestion principales

1. Une espèce peut être associée à plusieurs animaux.
2. Chaque animal appartient à une seule espèce.
3. Un animal peut faire l'objet de plusieurs observations comportementales.
4. Chaque observation concerne un animal et un comportement.
5. Un comportement peut être observé plusieurs fois.
6. Un habitat peut recevoir plusieurs mesures environnementales.
7. Chaque mesure concerne un habitat et un facteur environnemental.
8. Un animal peut avoir plusieurs affectations successives à des habitats.
9. Un habitat peut accueillir plusieurs affectations au cours du temps.
10. L'historique des affectations est conservé dans la table AFFECTATION_HABITAT.

## 6. Conclusion

Le dictionnaire de données constitue une référence technique pour comprendre la structure de la base de données ZooManager. Il facilite la maintenance, l'évolution et le développement de l'application.

Il complète les représentations conceptuelle et logique du système (MCD et MLD), ainsi que le modèle physique des données (MPD).

---

**ZooManager — Documentation technique**  
*Gestion zoologique et suivi environnemental.*
