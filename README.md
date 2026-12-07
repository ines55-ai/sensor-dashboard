# Sensor Dashboard — Sensor_Node_01

Tableau de bord web pour le suivi en temps réel de deux capteurs génériques (**Température** et **Flux**), développé dans le cadre d'un mini-exercice technique.

---

## Aperçu fonctionnel

| Zone | Contenu |
|---|---|
| **Synthèse (en-tête)** | Dernière valeur mesurée par capteur, heure de mesure, badge de statut dynamique |
| **Graphique Température** | Courbe réelle + ligne de prédiction IA en pointillés + seuils min/max visuels |
| **Graphique Flux** | Idem, avec unité L/min |
| **Observation IA** | Texte automatique sous chaque graphique interprétant la prédiction à 12:00 |

### Comportements clés

- **Donnée manquante à 10:00** (`null`) : la courbe ne chute pas à zéro — elle est interpolée visuellement grâce à l'option `connectNulls` de Recharts.
- **Badge dynamique** : compare la dernière valeur réelle aux seuils configurés → `✓ Normal` (vert) ou `⚠ Seuil dépassé` (rouge).
- **Prédiction IA** : tracée en pointillés sur un axe partagé, distinguée visuellement des mesures réelles.
- **Seuils min/max** : affichés sous forme de lignes de référence en tirets colorés (jaune pour min, rouge pour max) avec label intégré au graphique.

---

## Stack technique

| Outil | Version | Rôle |
|---|---|---|
| [React](https://react.dev/) | 19 | UI composants |
| [TypeScript](https://www.typescriptlang.org/) | 7 | Typage statique |
| [Vite](https://vite.dev/) | 8 | Bundler / dev server |
| [Recharts](https://recharts.org/) | 3 | Visualisation graphique |

Aucune dépendance CSS externe (Bootstrap, Tailwind…) — tout le style est en CSS-in-JS inline pour garder le composant autonome et portable.

---

## Structure du projet

```
sensor-dashboard/
├── index.html                  # Point d'entrée HTML
├── vite.config.ts              # Config Vite avec plugin React
├── tsconfig.json               # Config TypeScript strict
├── package.json
└── src/
    ├── main.tsx                # Montage React (ReactDOM.createRoot)
    ├── App.tsx                 # Page principale — orchestre les composants
    ├── data.ts                 # Données JSON + interfaces TypeScript
    ├── utils.ts                # Logique métier pure (sans JSX)
    ├── style.css               # Reset CSS minimal
    ├── vite-env.d.ts           # Déclarations de types Vite
    └── components/
        ├── SummaryCard.tsx     # Carte de synthèse par capteur
        └── SensorChart.tsx     # Graphique Recharts avec seuils et prédiction
```

---

## Données source

Le dashboard est alimenté par un objet JSON statique défini dans `src/data.ts` :

```json
{
  "device_id": "Sensor_Node_01",
  "thresholds": {
    "temp": { "min": 20.0, "max": 25.0 },
    "flow": { "min": 50, "max": 90 }
  },
  "series": [
    { "time": "08:00", "temp": 21.5, "flow": 62,   "type": "real" },
    { "time": "09:00", "temp": 22.8, "flow": 70,   "type": "real" },
    { "time": "10:00", "temp": null,  "flow": null, "type": "real" },
    { "time": "11:00", "temp": 26.2, "flow": 75,   "type": "real" },
    { "time": "12:00", "temp": 24.5, "flow": 72,   "type": "prediction" }
  ]
}
```

Le champ `type` distingue les mesures réelles (`"real"`) des projections IA (`"prediction"`).  
La valeur `null` à 10:00 représente une donnée manquante (capteur indisponible).

---

## Architecture des composants

### `data.ts` — Modèle de données

Définit les interfaces TypeScript (`DataPoint`, `SensorData`, `SeriesType`) et l'objet statique `sensorData`. Toute modification des données source se fait ici.

### `utils.ts` — Logique métier

Fonctions pures, testables indépendamment de React :

| Fonction | Rôle |
|---|---|
| `getLatestValue(series, field)` | Retourne la dernière valeur réelle non-nulle d'un capteur |
| `getStatus(value, min, max)` | Retourne `"Normal"` ou `"Seuil dépassé"` |
| `buildChartData(series, field)` | Transforme les données en deux séries (`real` / `prediction`) pour Recharts, les `null` devenant `undefined` pour déclencher `connectNulls` |
| `generateObservation(field, predValue, min, max)` | Génère une phrase d'analyse automatique selon la position de la prédiction par rapport aux seuils |

### `SummaryCard.tsx` — Synthèse capteur

Reçoit les props `label`, `value`, `time`, `min`, `max`, `unit`, `color`.  
Calcule et affiche le badge de statut en appelant `getStatus()`.

### `SensorChart.tsx` — Graphique

Compose un `ComposedChart` Recharts avec :
- une `<Line>` pour la série `real` (trait plein)
- une `<Line>` pour la série `prediction` (trait en pointillés `strokeDasharray`)
- deux `<ReferenceLine>` pour les seuils min et max
- un `<Tooltip>` personnalisé avec libellés en français
- un bloc d'observation IA affiché sous le graphique

### `App.tsx` — Orchestration

Importe `sensorData`, appelle les fonctions utilitaires, et compose la page en deux sections : **Synthèse** et **Graphiques**.

---

## Installation et lancement

### Prérequis

- [Node.js](https://nodejs.org/) ≥ 18
- npm ≥ 9

### Étapes

```bash
# 1. Cloner le dépôt
git clone <url-du-repo>
cd sensor-dashboard

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
npm run dev
```

Ouvrir [http://localhost:5173](http://localhost:5173) dans le navigateur.

### Autres commandes

```bash
# Vérification TypeScript seule (sans build)
npx tsc --noEmit

# Build de production (sortie dans dist/)
npm run build

# Prévisualiser le build de production localement
npm run preview
```

---

## Résultats de l'analyse en temps réel (données de démonstration)

| Capteur | Dernière valeur | Seuils | Statut |
|---|---|---|---|
| Température | **26.2 °C** à 11:00 | 20 – 25 °C | ⚠ **Seuil dépassé** |
| Flux | **75 L/min** à 11:00 | 50 – 90 L/min | ✓ **Normal** |

**Prédiction IA à 12:00 :**
- Température : 24.5 °C → retour dans la plage normale
- Flux : 72 L/min → stable dans la plage normale

---

## Décisions techniques notables

**Pourquoi `connectNulls` plutôt qu'un filtrage des nulls ?**  
Filtrer les points null supprimerait l'entrée temporelle 10:00 de l'axe X, créant une distorsion visuelle de l'échelle de temps. `connectNulls` conserve le point sur l'axe mais trace un segment reliant 09:00 à 11:00, ce qui représente fidèlement la continuité temporelle avec une lacune de données.

**Pourquoi deux séries `real` / `prediction` plutôt qu'un flag de style ?**  
Recharts applique un style uniforme par `<Line>`. Séparer les données en deux clés (`real` et `prediction`) permet d'appliquer des styles distincts (trait plein vs pointillés, dot plein vs dot creux) sans aucune logique de rendu conditionnelle.

**Pourquoi du CSS-in-JS inline ?**  
L'exercice cible une page web isolée, sans système de design partagé. Le CSS inline garantit qu'aucun style global ne peut interférer et que le composant est entièrement portable.

---

## Auteur

Exercice technique — développement en autonomie, durée ~60 min.
