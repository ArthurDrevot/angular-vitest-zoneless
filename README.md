# Angular + Vitest + Zoneless

Projet de base pour démarrer une application **Angular 20** avec une configuration intégrée pour :
- ✅ **Vitest** comme framework de tests unitaires (en remplacement de Karma/Jasmine)
- ⚡ **Zoneless** (sans zone.js) pour tirer parti du futur d’Angular

👉 Guide complet de migration depuis Karma/Jasmine vers Vitest : [lire l’article](http://.....)

---

## Prérequis

- [Node.js](https://nodejs.org) **≥ 20.19**
- [Angular CLI](https://angular.dev/tools/cli) **20.x**

---

## Installation

Clonez le projet puis installez les dépendances :

```bash
npm install
```

---

## Développement

Démarrez un serveur de dev avec :

```bash
ng serve
```

L’application sera accessible sur [http://localhost:4200](http://localhost:4200).  
Elle se rechargera automatiquement à chaque modification.

---

## Tests unitaires

Pour lancer la suite de tests :

```bash
ng test
```

Cela utilise le builder Angular officiel pour Vitest (pas besoin de preset ou de lib externe).  
La configuration se trouve dans :
- `angular.json` (section `test` avec builder unit-test et runner vitest)
- `test.ts` (configuration TS/IDE et provider par défaut)

---

## Zoneless

Ce projet est configuré **sans zone.js** :
- `zone.js` n’est pas chargé dans `polyfills.ts`
- `bootstrapApplication` est utilisé avec `provideZonelessChangeDetection()`

Cela permet de profiter des signaux (`signals`) et d’un cycle de détection plus simple et performant.

---

## Build

Construire l’application pour la prod :

```bash
ng build
```

Les artefacts se retrouvent dans `dist/`.

---

## Ressources

- [Documentation Angular](https://angular.dev)
- [Vitest](https://vitest.dev)
- [Article de migration Karma → Vitest](http://.....)

---
