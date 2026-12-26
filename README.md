# 神 KAMI & YOKAI 妖 — JCC

Jeu de collection de cartes sur le thème du folklore japonais — **domaine public, aucune licence requise, 100% free-to-play sans achat réel**.

## Lancer le jeu

```bash
cd kami-yokai-jcc
python3 -m http.server 8080
```

Ouvrir **http://localhost:8080** — ou simplement ouvrir `index.html` dans un navigateur.

## Contenu (v5)

### 64 cartes, 4 catégories
| Catégorie | Kanji | Nombre | Exemples |
|---|---|---|---|
| **Kami** (神) | divinités shinto | 23 | Amaterasu, Susanoo, Hachiman, Okuninushi... |
| **Yōkai** (妖) | esprits surnaturels | 28 | Kitsune, Tengu, Gashadokuro, Noppera-bō... |
| **Tsukumogami** (付) | objets devenus esprits | 7 | Kasa-obake, Kameosa, Ungaikyō... |
| **Yūrei** (幽) | fantômes japonais | 6 | Onryō, Ubume, Okiku, Oiwa... |

### Forge Spirituelle (Craft)
- **Désenchanter** les doublons en ✨ poussière spirituelle (5 à 600 selon rareté)
- **Forger** les cartes manquantes avec la poussière (20 à 2400 selon rareté)
- Désenchantement en masse possible (garde 1 exemplaire de chaque)

### Quêtes
- **3 quêtes quotidiennes** : ouvrir 3 packs, jouer 2 mini-jeux, réclamer l'offrande
- **3 quêtes hebdomadaires** : ouvrir 20 packs, fusionner 3 cartes, gagner 400◈ aux mini-jeux
- Récompenses en ◈ à réclamer manuellement

### Profil & Statistiques
- Complétion, packs ouverts, taux de drop réel vs théorique
- Temps de jeu, série de jours, économie personnelle
- **15 succès** à débloquer

### Arcade des Matsuri (祭り) — 3 mini-jeux
Cap de **80◈ par jeu et par jour** (240◈/jour max) :
| Jeu | Mécanique | Gains |
|---|---|---|
| **Menko** (めんこ) | Retourne les cartes adverses | 5◈/carte |
| **Kingyo Sukui** (金魚すくい) | Attrape les poissons à l'épuisette | 10◈/poisson |
| **Daruma Otoshi** (だるま落とし) | Timing pour extraire les pièces | 15◈/pièce |

### Pack Gratuit (Stamina)
- **1 pack Standard gratuit toutes les 12h**, cumulable jusqu'à **2**

### Autres systèmes
- **Pity system** : Légendaire+ garanti après 10 packs sans
- **Set Shichifukujin** : +15% chance permanente
- **8 packs saisonniers** selon la date réelle
- **24 micro-saisons (二十四節気 / sekki)** : thème visuel qui change tous les ~15 jours selon le calendrier japonais traditionnel — couleurs, particules flottantes (sakura, pluie, feuilles, lucioles, érable, givre, neige...), teinte de fond et badge dans le header avec compte à rebours vers la prochaine micro-saison
- **Dos hanafuda** mensuels (12 fleurs)
- **Autel de fusion** : 5 doublons → 1 upgrade
- **13 jalons** de collection
- **Recherche/tri** dans la collection (nom, rareté, type, doublons)
- **Ouverture rapide** (mode sans animation)
- **Export/Import de sauvegarde** (code KYK-...)
- **Badges de notification** sur les onglets
- **Sauvegarde** automatique (localStorage)

### Polish
- Cartes **holographiques** 3D, foil par rareté, paillettes
- **Révélation face cachée** ou **quick open**
- **Game juice** : screen shake, hit stop, particules, flashs
- **Sons synthétisés** : cloches templales, taiko
- **Wabi-sabi** : texture washi, bordures irrégulières
- **Accessibilité** : `prefers-reduced-motion` respecté

## Structure

```
kami-yokai-jcc/
├── index.html
├── css/style.css
└── js/
    ├── cards.js      — 64 cartes, sets, quêtes, succès, craft, extensions
    ├── images.js     — 64 illustrations (Wikimedia Commons + fallback SVG)
    ├── sekki.js      — 24 micro-saisons japonaises (dates, couleurs, particules)
    ├── audio.js      — moteur audio synthétisé
    ├── mini-games.js — 3 mini-jeux japonais
    └── game.js       — moteur de jeu complet
```
