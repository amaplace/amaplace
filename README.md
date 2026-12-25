# Site d'AMAPlace

Site de l'AMAP de Breuillet, construit avec [Hugo](https://gohugo.io). Chaque modification de la branche `main` est mise en ligne automatiquement.

## Publier une distribution

1. Créer un dossier `content/news/2026-01-09-distribution-du-9-janvier-2026/`. La date du début donne la date de l'article.
2. Y déposer les photos.
3. Y ajouter un fichier `index.md` :

```
---
title: "Distribution du 9 janvier 2026"
categories: ["Distributions"]
---

{{< galerie >}}
```

`{{< galerie >}}` affiche toutes les photos du dossier. Une photo nommée `couverture.jpg` n'apparaît que sur la vignette si l'on ajoute `photo: "couverture.jpg"` dans l'en-tête.

Tout peut se faire sur github.com : **Add file → Upload files** accepte un dossier entier glissé-déposé.

Le dépôt est public : les photos brutes de téléphone contiennent souvent le lieu de prise de vue. Mieux vaut le retirer avant l'envoi (option « Sans localisation » au partage sur iPhone).

## Mettre à jour un producteur ou un contrat

Chaque producteur a son dossier dans `content/nos-producteurs/`. Pour changer de contrat, déposer le nouveau PDF dans ce dossier et corriger le nom du fichier dans la partie `contrats:` de `index.md`, avec sa `saison` et sa date de `fin`. Une fois cette date passée, la fiche affiche d’elle-même « contrat à venir » (mise à jour chaque lundi). Pour un PDF hébergé ailleurs, écrire `url:` à la place de `fichier:`.

- `groupe: "annee"` : toute l'année, affiché dans le menu et en accueil
- `groupe: "moment"` : produit de saison, en bas de « Nos produits »
- `groupe: "archive"` : page conservée, mais absente des listes
- `weight` : ordre d'affichage

## Où changer quoi

| Pour modifier | Fichier |
|---|---|
| Couleurs, polices, menu, horaires, contact, réseaux | `hugo.toml` |
| Textes de l'accueil | `content/_index.md` |
| Photo d'accueil | `assets/images/accueil.jpg` |
| Calendrier (les événements passés sont rangés chaque lundi) | `data/evenements.yaml` |
| Bulletin d'adhésion | `content/lassociation/adherer/` |
| Mise en page | `layouts/` et `assets/css/style.css` |

## Blocs utilisables dans les pages

```
![](photo.jpg "Légende")
{{< galerie "01.jpg|Légende" "02.jpg" >}}
{{< galerie dossier="photos" >}}
{{< photo-texte photos="01.jpg" position="droite" >}} Texte à côté de la photo {{< /photo-texte >}}
{{< bouton "/contact/" "Nous écrire" >}}
{{< encadre >}} Information importante {{< /encadre >}}
{{< question "Ma question ?" >}} La réponse {{< /question >}}
```

## Voir le site sur son ordinateur

```
brew install hugo
hugo server
```

Puis ouvrir http://localhost:1313/amaplace/. Pour créer un article depuis un modèle : `hugo new content news/2026-01-09-distribution-du-9-janvier-2026`.
