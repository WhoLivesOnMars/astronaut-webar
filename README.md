# Astronaut WebAR

Astronaut WebAR est une petite expérience de réalité augmentée accessible directement depuis un navigateur. La caméra reconnaît une image cible représentant un astronaute, puis affiche un personnage 3D animé au-dessus de cette image.

Le projet reprend une scène initialement réalisée avec Unity et Vuforia, adaptée ici pour fonctionner sur le Web sans installation d’application.

## Fonctionnalités

- détection d’une image cible avec la caméra ;
- affichage d’un personnage 3D au format GLB ;
- animation de repos lancée par défaut ;
- sélection des animations Repos, Marche et Saut ;
- téléchargement de l’image cible depuis l’écran d’accueil ;
- interface adaptée aux ordinateurs et aux appareils mobiles.

## Technologies utilisées

- HTML, CSS et JavaScript ;
- [A-Frame](https://aframe.io/) pour la scène 3D ;
- [MindAR](https://hiukim.github.io/mind-ar-js-doc/) pour la reconnaissance d’image ;
- [A-Frame Extras](https://github.com/c-frame/aframe-extras) pour la lecture des animations du modèle.

## Structure du projet

```text
ar-web/
├── index.html
├── style.css
├── script.js
├── Astronaut.jpg
├── astronaut.mind
└── Character.glb
```

`Astronaut.jpg` est l’image à présenter devant la caméra. Le fichier `astronaut.mind` contient les données nécessaires à sa reconnaissance. `Character.glb` contient le modèle 3D, son squelette, ses matériaux et les animations Idle, Marche et Saut.

## Utilisation

1. Imprimer `Astronaut.jpg` ou l’afficher sur un autre écran.
2. Ouvrir l’expérience WebAR dans un navigateur compatible.
3. Cliquer sur **Ouvrir la caméra** et accepter l’autorisation demandée.
4. Placer l’image Astronaut dans le champ de la caméra.
5. Utiliser les boutons Repos, Marche et Saut pour changer l’animation.

## Compatibilité

L’expérience est prévue pour les versions récentes de Chrome, Safari et Firefox. La qualité de la détection dépend de l’éclairage, de la netteté de l’image cible et de sa visibilité complète dans le champ de la caméra.
