-- Script d'initialisation de la base de données TP06 CRUD
-- Module: Technologies Web - Master SDIA 1 (2026)
-- Auteur: Mustapha Elmifdali

CREATE DATABASE IF NOT EXISTS tp06_crud;
USE tp06_crud;

CREATE TABLE IF NOT EXISTS utilisateurs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  prenom VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  telephone VARCHAR(20),
  role ENUM('admin', 'utilisateur', 'moderateur') DEFAULT 'utilisateur',
  statut ENUM('actif', 'inactif') DEFAULT 'actif',
  date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  date_modification TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Données de test
INSERT INTO utilisateurs (nom, prenom, email, telephone, role, statut) VALUES
('Elmifdali', 'Mustapha', 'mustaphamifdali2001@gmail.com', '0612345678', 'admin', 'actif'),
('Agherai', 'Oumayma', 'o.agherai@university.ma', '0698765432', 'moderateur', 'actif'),
('El Idrissi', 'Sara', 'sara.elidrissi@gmail.com', '0611223344', 'utilisateur', 'actif'),
('Benali', 'Youssef', 'youssef.benali@gmail.com', '0655443322', 'utilisateur', 'actif'),
('Tahiri', 'Fatima', 'fatima.tahiri@gmail.com', '0677889900', 'utilisateur', 'inactif');
