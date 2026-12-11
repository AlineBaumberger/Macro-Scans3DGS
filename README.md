# Scans de spécimens - Macrophotographie

Un portfolio de différents spécimens d'insectes photographiés en macro, puis transformés en modèles 3D interactifs grâce au Gaussian Splatting.

**Site :** https://alinebaumberger.github.io/Macro-Scans3DGS/

Par Aline Baumberger, Reepost.

## Contenu du site

- **Page d'accueil** (`index.html`) : présentation du procédé de capture et grille des spécimens.
- **Page spécimen** (`specimen.html`) : visualiseur 3D interactif (rotation et zoom), avec une description, les informations clés (taille, nombre de photos, nombre de points) et des galeries de photos macro et stackées.

## Procédé

1. **Prise de vue macro :** chaque spécimen est photographié à l'aide d'un système à 3 axes de rotation pour un rendu à 360°, éclairé par un flash Godox et des LED.
2. **Alignement photogrammétrique :** les photos sont traitées sur RealityScan pour reconstruire la géométrie du sujet en 3D.
3. **Gaussian Splatting :** le nuage de points est converti en splats gaussiens par un entraînement sur LichtFeld Studio.
4. **Export :** le modèle est exporté en `.ply`, puis converti en `.spz` pour s'afficher rapidement dans le navigateur.

Les vues 3D utilisent le format `.spz`, plus léger que le `.ply`. La qualité des textures et des splats y est réduite d'environ 50 à 70 % : les photos donnent donc une meilleure idée de la qualité finale. Les modèles `.ply` complets sont disponibles sur demande.

C'est un site en HTML, CSS et JavaScript avec un visualiseur 3D qui utilise les librairies [three.js](https://threejs.org/) et [Spark](https://sparkjs.dev/).

## Structure du projet

```
index.html          Page d'accueil
specimen.html       Page de détail d'un spécimen, avec le visualiseur 3D
specimens-data.js   Liste des spécimens (textes, photos, chemins des modèles 3D)
style.css           Styles communs aux deux pages
assets/models/      Modèles 3D (.spz)
assets/photos/      Photos (macro, stackées, captures d'écran)
```


