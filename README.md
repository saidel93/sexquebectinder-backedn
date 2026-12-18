# SexQuébec — Backend Sanity (Studio)

Ce dépôt contient le **Studio Sanity** du site swipe **SexQuébec** (sexquebec.com).
Vous y gérez : les **profils** (avec ville et genre pour les filtres), les **villes**, les **catégories**,
le **blog**, les **emails collectés**, les **réglages** et **tous les textes du site**.

## 1. Ce qui est déjà prêt

| Élément | Contenu |
|---|---|
| 📍 Villes | 24 grandes villes du Québec (sans régions) |
| 💝 Catégories | Relation sérieuse, Aventure, Amitié, Rencontre décontractée |
| 👤 Profils | 10 profils de test (prénoms au hasard), tous des femmes |
| 🌐 Textes du site | Tous les textes (menus, swipe, filtres, SEO, pied de page, mentions) |
| ⚙️ Réglages | Nom du site et lien partenaire |

Les 10 profils n'ont **pas encore de photo** : un visuel par défaut apparaît. Ajoutez les vraies photos dans le Studio.

## 2. Installation

Ouvrez le Terminal dans le dossier du backend :

```bash
cp .env.example .env
```

Ouvrez `.env` et mettez votre **Project ID** Sanity (sanity.io/manage) :

```
SANITY_STUDIO_PROJECT_ID=votre_project_id
SANITY_STUDIO_DATASET=quebec
SANITY_STUDIO_HOSTNAME=sexquebec
```

Puis lancez :

```bash
npm install
npx sanity login
npm run import-all
npm run deploy
```

- `import-all` remplit le dataset avec les villes, catégories, profils et textes.
- `deploy` publie le Studio à l'adresse `https://sexquebec.sanity.studio`.

Pour tester en local : `npm run dev` (puis http://localhost:3333).

## 3. Réglages à faire dans sanity.io/manage

- **API → CORS origins** : ajoutez l'URL Netlify du site, puis `https://sexquebec.com` quand le domaine sera en ligne. Ne cochez pas « Allow credentials ».
- **API → Tokens** : créez un jeton de rôle **Editor** et mettez-le **seulement** dans Netlify (variable `SANITY_API_TOKEN`, en Secret). Ne le mettez jamais dans ce dépôt.

## 4. Gérer le contenu

| Je veux… | Où dans le Studio |
|---|---|
| Ajouter un profil | 👤 Profils → Tous les profils → **Créer** |
| Qu'il apparaisse dans les filtres | Onglet **🎛️ Filtres** : **Genre** et **Ville** |
| Qu'il apparaisse au swipe | Il suffit d'être **publié** (bouton Publier) |
| Mettre la photo | Onglet **📸 Photos** : **Photo principale** |
| Lien vers le site partenaire | Onglet **📋 Infos** : **Lien partenaire** |
| Ajouter une ville | 📍 Villes → **Créer** (le slug sert dans les liens) |
| Modifier un titre ou un menu | 🌐 Textes du site |
| Voir les emails collectés | 📧 Leads (emails) |

Un profil **sans ville** n'apparaît pas quand un filtre « Ville » est choisi. Un profil **sans genre** n'apparaît que sous « Tous ».

## 5. Données de départ

Le dossier `data/` contient les fichiers d'import (`site-content`, `cities`, `categories`, `profiles`).
`npm run import-all` les envoie dans Sanity. Les documents existants avec le même identifiant sont remplacés :
ne relancez pas l'import après avoir modifié vos profils dans le Studio.
