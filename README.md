# 📚 Bookshop – Projet de tests logiciels

## Présentation du projet

Bookshop est une petite application de gestion de librairie développée en **TypeScript**, avec une approche orientée objet (POO).

Ce projet a été réalisé dans le cadre d'un exercice d'apprentissage du **test logiciel**. Il permet de mettre en pratique les tests unitaires et les tests d'intégration sur une application manipulant des livres, des clients et des paniers.

Les paniers sont enregistrés sous forme de fichiers JSON sur le système de fichiers, sans utilisation de base de données.

## Objectifs du projet

- Mettre en pratique les principes de la programmation orientée objet.
- Écrire des tests unitaires pour vérifier le comportement des différentes classes.
- Réaliser des tests d'intégration pour vérifier le fonctionnement de plusieurs composants ensemble.
- Tester les opérations de sauvegarde et de chargement de données.
- Mesurer la couverture du code avec un outil de couverture de tests.

## Technologies utilisées

- **TypeScript** : langage de programmation.
- **Vitest** : framework de tests automatisés.
- **Node.js** : environnement d'exécution.
- **JSON** : format de sauvegarde des paniers.
- **Git et GitHub** : gestion du code source et versionnement.

## Fonctionnalités principales

| Classe | Description |
|---|---|
| `Book` | Gestion des livres : ISBN, titre, auteur et prix, avec validation des données. |
| `Customer` | Gestion des clients à partir de leur adresse e-mail. |
| `Cart` | Gestion des paniers : ajout, suppression, calcul des quantités et du total, vidage du panier. |
| `StorageService` | Sauvegarde, chargement et suppression des paniers au format JSON. |

## Organisation des tests

Les tests sont répartis en trois ensembles :

- **Tests unitaires** : vérification du comportement des classes individuellement.
- **Tests d'intégration** : vérification du fonctionnement de plusieurs classes ensemble.
- **Tests de sauvegarde** : vérification de l'enregistrement et du chargement des paniers avec le véritable système de fichiers.

### Structure des tests

```text
tests/
├── Book.test.ts
├── Cart.test.ts
├── unit/
│   └── Customer.test.ts
└── integration/
    └── StorageService.test.ts
```

Les tests d'intégration utilisent des dossiers temporaires afin d'isoler les données de chaque test et de supprimer les fichiers créés après leur exécution.

## Installation et exécution

Cloner le dépôt :

```bash
git clone https://github.com/Raidath/software-testing-bookshop.git
cd software-testing-bookshop
```

Installer les dépendances :

```bash
npm install
```

Lancer la démonstration de l'application :

```bash
npm start
```

## Exécution des tests

Lancer tous les tests :

```bash
npm test
```

Lancer uniquement les tests unitaires :

```bash
npm run test:unit
```

Lancer uniquement les tests d'intégration :

```bash
npm run test:integration
```

Exécuter les tests en mode surveillance :

```bash
npm run test:watch
```

Générer le rapport de couverture :

```bash
npm run test:coverage
```

## Résultats des tests

Lors de la dernière exécution de la commande `npm run test:coverage` :

| Indicateur | Résultat |
|---|---:|
| Fichiers de tests réussis | 4 / 4 |
| Tests réussis | 19 / 19 |
| Couverture des instructions | 96 % |
| Couverture des branches | 94,11 % |
| Couverture des fonctions | 95 % |
| Couverture des lignes | 95,23 % |

## Auteur

**Raïdath ALI**

Étudiante en Master 1 – Architecture et Développement Logiciel.

[Mon profil GitHub](https://github.com/Raidath)