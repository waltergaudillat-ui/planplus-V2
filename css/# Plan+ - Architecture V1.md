# Plan+ - Architecture V1

## Philosophie

Plan+ n'est pas une application de comptabilité.

Plan+ répond à une seule question :

> Combien puis-je dépenser aujourd'hui ?

Chaque fonctionnalité devra respecter cette philosophie.

---

# Arborescence

Plan+
│
├── index.html
│
├── pages/
│   ├── budget.html
│   ├── charges.html
│   ├── objectif.html
│   ├── depense.html
│   ├── historique.html
│   └── parametres.html
│
├── css/
│   ├── style.css
│   ├── layout.css
│   ├── navigation.css
│   ├── typography.css
│   ├── form.css
│   └── popup.css
│
├── js/
│   ├── app.js
│   ├── storage.js
│   ├── budget.js
│   ├── depenses.js
│   ├── sauvegarde.js
│   ├── cycle.js
│   └── ui.js
│
└── img/

---

# Responsabilités

## app.js

Point d'entrée de l'application.

Il initialise uniquement les différents modules.

Aucune logique métier.

---

## storage.js

Gestion exclusive du localStorage.

---

## budget.js

Budget disponible

Charges prévues

Objectif d'épargne

Calcul du budget restant

Calcul du budget du jour

---

## depenses.js

Ajout

Modification

Suppression

Historique

---

## sauvegarde.js

Export JSON

Import JSON

---

## cycle.js

Gestion du nouveau cycle.

---

## ui.js

Popups

Messages

Animations

Éléments visuels

---

# Règles

Un fichier = une responsabilité.

Une fonction = une responsabilité.

Aucun code dupliqué.

Toute nouvelle fonctionnalité doit être placée dans son module.

Avant d'ajouter une fonctionnalité, vérifier qu'elle respecte la philosophie de Plan+.