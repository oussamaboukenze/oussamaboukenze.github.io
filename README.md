# Portfolio — Oussama Boukenze

Portfolio React (Vite). Même structure que le portfolio de Putri Melsy
(Home · About me · Resume · Work), recoloré pour un profil développeur :

| Rôle            | Putri        | Oussama                   |
|-----------------|--------------|---------------------------|
| Couleur forte   | orange       | vert terminal `#19E08F`   |
| Fond clair      | crème        | menthe `#EEF6F1`          |
| Couleur sombre  | gris `#333`  | encre nuit `#0E1525`      |
| Titres          | serif        | Space Grotesk             |
| Labels, dates   | —            | JetBrains Mono            |

Chaque projet de **Work** est une "pub" : captures dans des cadres navigateur / laptop / téléphone,
accroche, puis la fiche **Colors · Typography · Stack** du projet (couleurs réelles de son interface).

## Lancer

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # site prêt à publier dans dist/
```

## Modifier

| Je veux…                               | Fichier                        |
|----------------------------------------|--------------------------------|
| Changer un texte, un projet, un stage  | `src/data/portfolio.js`        |
| Ajouter ma photo                       | `public/photo.jpg` puis `photo: "/photo.jpg"` dans `portfolio.js` |
| Remplacer une capture                  | `public/projets/<projet>/`     |
| Changer les couleurs du site           | `:root` dans `src/index.css`   |

Tant que `photo` vaut `null`, la Home affiche une fenêtre de terminal et About affiche les initiales.

## Mises en page de Work (`layout`)

- `feed` : laptop + grille de 4 captures sur une bande (GECIMMO)
- `dark-story` : section sombre, fenêtres empilées + 3 captures (KubePortal)
- `collage` : 3 fenêtres inclinées + grille de 4 (Planif-Scolaire)
- `phone-center` : téléphone au centre, 2 captures de chaque côté (ColdGuard)
- `map` : laptop + 3 captures sur une bande (Bank HeatMap, Patch Room)
- `game` : laptop seul + texte (AgriWatch)

## Captures

GECIMMO et KubePortal : vraie interface des dépôts, avec des données de démonstration.
Planif-Scolaire : dossier `captures/` du dépôt. ColdGuard : rapport PFA. AgriWatch : `preview.png` du dépôt. Bank HeatMap : vraie app Streamlit + Flask lancée sur `data/final.csv` (Neo4j remplacé par le CSV pour la capture).

## Publier gratuitement

En ligne : https://oussamaboukenze.github.io — publié par GitHub Pages (`.github/workflows/deploy.yml`) à chaque push sur `main`.
