# 📊 Campagnes Dashboard

Un mini-dashboard Angular affichant la liste des **campagnes marketing**, avec un layout sidebar + header inspiré du Figma.  
Le projet utilise **Angular 19**, **Bootstrap 5**, et une police personnalisée (Avenir Next Pro).  

---

## 🚀 Installation & lancement

### 1. Cloner le projet
```bash
git clone https://github.com/Aur3liaP/limber-app
cd limber-app
```

### 2. Installer les dépendances
```bash
npm install
```

### 3. Lancer l’application
```bash
ng serve
```

Par défaut, l’app sera accessible ici 👉 [http://localhost:4200](http://localhost:4200)

---

## 📂 Structure du projet

```
src/
├── app/
│   ├── models/
│   │   └── campagne.model.ts        # Interface TypeScript pour les campagnes
│   ├── services/
│   │   └── campagnes.service.ts     # Service pour charger les données JSON
│   ├── layout/
│   │   ├── header/                  # Composant header (titre, user, notifications)
│   │   └── sidebar/                 # Composant sidebar
│   ├── campagnes/
│   │   ├── campagne-page/           # Page principale (parent)
│   │   └── campagne-table/          # Tableau des campagnes (enfant)
│   └── app.component.ts
│
├── assets/
│   ├── fonts/                       # Police personnalisée (AvenirNextPro.otf)
│   └── data/            
│       └── campagnes.json           # Données simulées
│
├── styles.css                       # Variables de couleurs + font + overrides bootstrap
└── index.html
```

---

## 🎨 UI & styles

- **Framework CSS** : [Bootstrap 5](https://getbootstrap.com/) (installé via npm et importé dans `styles.css`)  
- **Icônes** : [Bootstrap Icons](https://icons.getbootstrap.com/) (installé via npm et importé dans `styles.css`) 
- **Couleurs custom** :
  - Rouge principal : `#d95e54`
  - Bleu principal : `#2a7a93`
  - Fond clair layout : `#f9f5f1`
  - Bleu clair : `#EEF4F6`
  - Gris de la sidebar : `#91919C`

Déclarées dans `:root` de `styles.css` :

```css
:root {
  --red-custom: #d95e54;
  --blue-custom: #2a7a93;
  --bg-layout: #f9f5f1;
  --bg-blue: #EEF4F6;
  --grey-sidebar: #91919C;
}
```

- **Police** : `AvenirNextPro` (OTF importée depuis `/assets/fonts/` via `@font-face`).  

---

## 📡 Données

Les campagnes sont chargées depuis `assets/data/campagnes.json` via `HttpClient`.  
Le modèle est défini ainsi :

```ts
export interface Campagne {
  id: number;
  nom: string;
  tags: string[];
  partages: { total: number; attente: number };
  clics: number;
  contacts: number;
  avatar?: string;
  dateCreation: string;
}
```

---

## ⚡ Fonctionnalités

- Layout complet avec **sidebar + header**.  
- Onglets **Campagnes / Mots-clés** avec soulignement et séparateur.  
- **Tableau animé** : apparition des lignes avec `fadeInUp`.  
- Bouton **Nouvelle campagne** avec couleur personnalisée.  
- Données mockées dans `assets/data/campagnes.json`.
- Fonctions de tri et de recherche.
- Fonction de pagination.

---

## 🛠️ Améliorations possibles

- Intégrer une API backend réelle avec CRUD complet.  
- Système de routing pour gérer plusieurs pages (`/accueil`, `/murs`) et onglets (`/campagnes`, `/mots-cles`).  
- Ajout de tests e2e et unitaires avec **Cypress** et/ou **Jest/Jasmine**.  

---

## 👩‍💻 Auteur

Développé par **Aurélia PIC**  
📍 Projet réalisé dans le cadre d’un exercice Angular / Bootstrap pour l'entreprise Limber.
