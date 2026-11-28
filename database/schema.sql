
-- =========================================
-- ZooManager - MPD MySQL 8.4
-- =========================================

CREATE DATABASE IF NOT EXISTS zoomanager
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE zoomanager;

-- =========================================
-- 1. ESPECE
-- =========================================

CREATE TABLE espece (
    id_espece BIGINT AUTO_INCREMENT PRIMARY KEY,
    nom_commun VARCHAR(100) NOT NULL,
    nom_scientifique VARCHAR(150) NOT NULL,
    famille VARCHAR(100),
    statut_conservation VARCHAR(50),
    description_espece TEXT
) ENGINE=InnoDB;

-- =========================================
-- 2. ANIMAL
-- =========================================

CREATE TABLE animal (
    id_animal BIGINT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    sexe VARCHAR(20),
    date_de_naissance DATE,
    date_arrivee DATE,
    origine VARCHAR(255),
    statut VARCHAR(30) NOT NULL,
    description_individuelle TEXT,
    id_espece BIGINT NOT NULL,

    CONSTRAINT fk_animal_espece
        FOREIGN KEY (id_espece)
        REFERENCES espece(id_espece)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
) ENGINE=InnoDB;

-- =========================================
-- 3. FACTEUR_ENVIRONNEMENTAL
-- =========================================

CREATE TABLE facteur_environnemental (
    id_facteur BIGINT AUTO_INCREMENT PRIMARY KEY,
    libelle VARCHAR(100) NOT NULL,
    categorie VARCHAR(50),
    description_facteur TEXT,
    niveau_influence VARCHAR(30)
) ENGINE=InnoDB;

-- =========================================
-- 4. COMPORTEMENT
-- =========================================

CREATE TABLE comportement (
    id_comportement BIGINT AUTO_INCREMENT PRIMARY KEY,
    libelle_comportement VARCHAR(100) NOT NULL,
    categorie_comportement VARCHAR(50),
    description_comportement TEXT
) ENGINE=InnoDB;

-- =========================================
-- 5. OBSERVATION_COMPORTEMENT
-- =========================================

CREATE TABLE observation_comportement (
    id_observation BIGINT AUTO_INCREMENT PRIMARY KEY,
    date_observation TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    intensite VARCHAR(30),
    contexte_observation TEXT,
    commentaire_analyse TEXT,
    id_animal BIGINT NOT NULL,
    id_comportement BIGINT NOT NULL,

    CONSTRAINT fk_observation_animal
        FOREIGN KEY (id_animal)
        REFERENCES animal(id_animal)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,

    CONSTRAINT fk_observation_comportement
        FOREIGN KEY (id_comportement)
        REFERENCES comportement(id_comportement)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
) ENGINE=InnoDB;

-- =========================================
-- 6. HABITAT
-- =========================================

CREATE TABLE habitat (
    id_habitat BIGINT AUTO_INCREMENT PRIMARY KEY,
    nom_habitat VARCHAR(150) NOT NULL,
    type_habitat VARCHAR(255),
    superficie_m2 DECIMAL(10,2),
    localisation VARCHAR(255),
    description TEXT,
    statut_habitat VARCHAR(30) NOT NULL,

    CONSTRAINT chk_habitat_superficie
        CHECK (superficie_m2 IS NULL OR superficie_m2 > 0)
) ENGINE=InnoDB;

-- =========================================
-- 7. MESURE_ENVIRONNEMENTALE
-- =========================================

CREATE TABLE mesure_environnementale (
    id_mesure BIGINT AUTO_INCREMENT PRIMARY KEY,
    valeur DECIMAL(10,2) NOT NULL,
    unite VARCHAR(30) NOT NULL,
    date_heure DATETIME NOT NULL,
    commentaire TEXT,
    id_habitat BIGINT NOT NULL,
    id_facteur BIGINT NOT NULL,

    CONSTRAINT fk_mesure_habitat
        FOREIGN KEY (id_habitat)
        REFERENCES habitat(id_habitat)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,

    CONSTRAINT fk_mesure_facteur
        FOREIGN KEY (id_facteur)
        REFERENCES facteur_environnemental(id_facteur)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
) ENGINE=InnoDB;

-- =========================================
-- 8. AFFECTATION_HABITAT
-- =========================================

CREATE TABLE affectation_habitat (
    id_affectation BIGINT AUTO_INCREMENT PRIMARY KEY,
    date_debut DATE NOT NULL,
    date_fin DATE DEFAULT NULL,
    motif VARCHAR(255),
    id_animal BIGINT NOT NULL,
    id_habitat BIGINT NOT NULL,

    CONSTRAINT chk_affectation_dates
        CHECK (date_fin IS NULL OR date_fin >= date_debut),

    CONSTRAINT fk_affectation_animal
        FOREIGN KEY (id_animal)
        REFERENCES animal(id_animal)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,

    CONSTRAINT fk_affectation_habitat
        FOREIGN KEY (id_habitat)
        REFERENCES habitat(id_habitat)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
) ENGINE=InnoDB;

-- =========================================
-- INDEX COMPLEMENTAIRES
-- =========================================

CREATE INDEX idx_observation_animal_date
    ON observation_comportement(id_animal, date_observation);

CREATE INDEX idx_observation_comportement
    ON observation_comportement(id_comportement);

CREATE INDEX idx_mesure_habitat_date
    ON mesure_environnementale(id_habitat, date_heure);

CREATE INDEX idx_mesure_facteur
    ON mesure_environnementale(id_facteur);

CREATE INDEX idx_affectation_animal_dates
    ON affectation_habitat(id_animal, date_debut, date_fin);

CREATE INDEX idx_affectation_habitat
    ON affectation_habitat(id_habitat);

