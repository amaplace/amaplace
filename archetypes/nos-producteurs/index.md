---
title: "{{ replace .File.ContentBaseName "-" " " | strings.FirstUpper }}"
produit: ""
producteur: ""
lieu: ""
resume: ""
referent: ""
photo: ""
contrats: []
# contrats: [{ nom: "Contrat miel", fichier: "contrat-miel.pdf" }]
groupe: "annee"   # annee, moment (de saison) ou archive (hors catalogue)
weight: 200       # ordre d'affichage
---

Présentation du producteur.
