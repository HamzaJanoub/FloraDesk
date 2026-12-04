# FloraDesk — Gestion de Pépinière & Météo Agricole

## Présentation

FloraDesk est une application web front-end permettant de gérer les activités d'une pépinière. Elle facilite le suivi des plantes, la gestion du stock et la consultation des conditions météorologiques selon la ville sélectionnée.

L'application est développée avec HTML, Tailwind CSS et JavaScript natif. Les données sont conservées dans le navigateur grâce à LocalStorage.

## Objectifs

- Simplifier la gestion des plantes.
- Suivre les quantités disponibles en stock.
- Afficher des statistiques dans un tableau de bord.
- Détecter les plantes en stock faible.
- Consulter les informations météorologiques d'une ville.
- Proposer une interface responsive et simple à utiliser.

## Fonctionnalités

### Gestion des plantes
- Ajouter une nouvelle plante.
- Afficher la liste des plantes.
- Modifier les informations d'une plante.
- Supprimer une plante.

### Gestion du stock
- Afficher le nombre total de références.
- Identifier les plantes dont la quantité est inférieure à 5.
- Consulter les statistiques du stock.

### Recherche et organisation
- Rechercher une plante par son nom.
- Filtrer les plantes par catégorie.
- Trier les résultats selon différents critères.

### Météo agricole
- Rechercher une ville.
- Récupérer ses coordonnées géographiques.
- Afficher la température actuelle.
- Afficher la vitesse du vent.
- Afficher les précipitations.

### Validation des données
- Vérifier les champs du formulaire avec Regex.
- Contrôler les informations avant leur enregistrement.

## Technologies utilisées

| Technologie | Utilisation |
|---|---|
| HTML5 | Structure de l'application |
| Tailwind CSS | Design et responsive |
| JavaScript | Fonctionnalités et interactions |
| LocalStorage | Stockage des données |
| JSON | Organisation des données |
| Fetch API | Communication avec les API |
| Open-Meteo | Données météorologiques |

## API utilisées

### Open-Meteo Geocoding API

Permet de rechercher une ville et de récupérer sa latitude et sa longitude.

Documentation : https://open-meteo.com/en/docs/geocoding-api

### Open-Meteo Weather Forecast API

Permet de récupérer les conditions météorologiques à partir des coordonnées géographiques.

Documentation : https://open-meteo.com/en/docs

Aucune clé API n'est nécessaire pour ces services.

## Structure du projet

```text
FloraDesk/
│
├── index.html
│
├── data/
│   └── plants.json
│
├── js/
│   ├── main.js
│   ├── plants.js
│   ├── ajouter.js
│   ├── search.js
│   ├── statistic.js
│   └── weather.js
│
└── assets/
    └── image/
```

## Installation et lancement

1. Télécharger ou cloner le projet.
2. Ouvrir le dossier FloraDesk dans Visual Studio Code.
3. Lancer le fichier `index.html` avec l'extension Live Server.
4. Utiliser l'application depuis le navigateur.

**Remarque :** L'utilisation d'un serveur local est recommandée pour permettre le chargement du fichier JSON et le fonctionnement des modules JavaScript.

## Stockage des données

Les informations des plantes sont conservées dans LocalStorage sous la clé :

```js
plants
```

Les données sont manipulées avec `JSON.parse()` et `JSON.stringify()`.

## Auteur

**Hamza Janoub**

Projet réalisé dans le cadre de la formation Développement Web et Web Mobile.

## Licence

Projet pédagogique à usage éducatif.
