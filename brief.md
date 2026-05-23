# Prompt Claude Code — SpinTalk

## Contexte du projet

Crée une application Nextjs single-page appelée **SpinTalk**. C'est une micro-plateforme de génération aléatoire de sujets de conversation, conçue pour aider des gens à s'exercer à parler de n'importe quel sujet pendant 1 à 3 minutes. Pas de compte, pas de backend, pas de stockage persistant. Tout fonctionne en mémoire dans le navigateur.

---

## Stack technique

- **Nextjs** (Vite + Nextjs 20)
- **CSS Modules** ou **Tailwind CSS** (au choix, mais cohérence totale)
- Aucune dépendance externe sauf pour les animations : **Framer Motion** ou **CSS keyframes natifs**
- Pas de router (single page, gestion des vues avec état Nextjs)
- Police : une fonte display expressive pour les titres (ex. **DM Serif Display**, **Playfair Display**, ou **Syne**) + une sans-serif moderne pour le corps (ex. **DM Sans**, **Outfit**, **Geist**)

---

## Design & Esthétique

Direction : **minimalisme expressif**. Fond sombre (quasi-noir, type `#0D0D0D` ou `#111`), accents en blanc cassé et une couleur vive unique (ex. ambre `#F5A623`, ou vert sauge `#A8C5A0`, selon cohérence). Typographie généreuse. Beaucoup d'espace négatif. La roue est l'élément visuel central — elle doit être belle, fluide, et satisfaisante à regarder tourner.

Aucun design générique. Pas d'Inter, pas de gradients violet/bleu clichés. Un vrai parti pris esthétique.

---

## Flux de l'application (5 vues/états)

### 1. Vue — Accueil (`screen: 'home'`)

- Titre de l'app centré (ex. **SpinTalk** ou un nom libre évocateur)
- Sous-titre court : _"Trouve un sujet. Parle. C'est tout."_
- Animation subtile sur le texte (fade in, légère montée)
- Instruction visuelle : **"Appuie sur Espace"** avec une animation de pulsation sur la barre espace ou une icône de clavier
- Listener clavier sur `Space` qui déclenche la transition vers la roue

---

### 2. Vue — Roue en rotation (`screen: 'spinning'`)

- Une **roue circulaire** divisée en segments colorés, chacun contenant un thème
- La roue tourne avec une animation fluide (easing décélération : `cubic-bezier(0.17, 0.67, 0.12, 0.99)`) pendant 3 à 5 secondes
- S'arrête sur un thème sélectionné aléatoirement
- Pendant la rotation : pas d'interaction possible
- Une flèche/indicateur fixe pointe vers le segment sélectionné (en haut ou à droite de la roue)

**Liste de thèmes (au minimum 16, variés) :**
```
"Le souvenir le plus embarrassant",
"Une compétence que tu voudrais apprendre",
"Le dernier film qui t'a marqué",
"Ta routine idéale du matin",
"Un conseil que tu donnerais à ton passé",
"Ce que tu ferais avec 1 million €",
"Une peur irrationnelle que tu as",
"Le pays que tu veux visiter en premier",
"Ce qui te rend vraiment heureux",
"Un livre qui a changé ta façon de voir",
"Ta définition du succès",
"Un talent caché",
"Le meilleur repas de ta vie",
"Ce que les gens ne savent pas de toi",
"Ta plus grande fierté",
"Une question sans réponse qui te hante"
```

---

### 3. Vue — Thème sélectionné (`screen: 'result'`)

- La roue s'immobilise, le segment gagnant est mis en valeur (zoom léger, lueur ou bordure lumineuse)
- Le thème s'affiche en grand en dessous ou au centre
- Deux boutons :
  - **"🔄 Relancer"** → repart immédiatement en animation de rotation (retour à `screen: 'spinning'`)
  - **"▶ Commencer"** → passe à la sélection du timer

---

### 4. Vue — Sélection du timer + Compte à rebours (`screen: 'timer'`)

#### Sous-état A : Choix de la durée
- Titre : nom du thème sélectionné (rappel)
- 3 boutons de durée : **1 min** / **2 min** / **3 min**
- Dès qu'on clique sur une durée, le timer démarre immédiatement

#### Sous-état B : Timer en cours
- Affichage du sujet en haut
- Grand affichage du compte à rebours (`MM:SS`) au centre, police display large
- Barre de progression circulaire ou linéaire qui se vide visuellement
- Animation douce, pas de son
- Quand le timer arrive à `0:00` : transition automatique vers la vue notation

---

### 5. Vue — Notation (`screen: 'rating'`)

- Message d'encouragement court : _"C'était comment ?"_
- Rappel du thème
- **5 étoiles cliquables** (interaction hover : les étoiles se colorent progressivement)
- Quand une note est sélectionnée :
  - Affichage d'un message de feedback selon la note :
    - 1-2 ⭐ : _"Pas évident… mais tu l'as fait !"_
    - 3 ⭐ : _"Pas mal du tout !"_
    - 4-5 ⭐ : _"Excellent ! Tu kiffes ce sujet."_
  - Bouton **"Rejouer"** → retour à l'écran d'accueil (`screen: 'home'`)

---

## Composants à créer

```
src/
├── App.jsx                  # Gestion des états/vues
├── components/
│   ├── HomeScreen.jsx       # Écran d'accueil
│   ├── SpinWheel.jsx        # Roue animée (canvas ou SVG ou CSS)
│   ├── ResultScreen.jsx     # Thème sélectionné + choix
│   ├── TimerScreen.jsx      # Sélection durée + décompte
│   └── RatingScreen.jsx     # Notation étoiles
├── data/
│   └── topics.js            # Tableau des thèmes
└── styles/
    └── globals.css          # Variables CSS, reset, polices
```

---

## État global (dans `App.jsx`)

```js
const [screen, setScreen] = useState('home')         // 'home' | 'spinning' | 'result' | 'timer' | 'rating'
const [selectedTopic, setSelectedTopic] = useState(null)
const [duration, setDuration] = useState(null)       // en secondes : 60 | 120 | 180
```

---

## Contraintes importantes

1. **Pas de compte utilisateur**, pas de login, pas de localStorage
2. **Responsive** : doit fonctionner sur mobile et desktop
3. La roue doit être dessinée en **SVG ou Canvas** — pas une liste simple
4. L'animation de la roue doit être **fluide et satisfaisante** — c'est le cœur de l'expérience
5. Le listener `keydown` sur `Space` ne doit s'activer que sur l'écran d'accueil
6. Le timer ne peut pas être mis en pause — il tourne jusqu'au bout
7. Soigner les **transitions entre les écrans** (fade, slide ou scale selon le contexte)
8. Police chargée via Google Fonts dans `index.html`

---

## Commandes pour démarrer

```bash
npm create vite@latest spintalk -- --template Nextjs
cd spintalk
npm install framer-motion
npm run dev
```

---

## Objectif final

Une app légère, belle, et satisfaisante à utiliser. Le flux complet doit pouvoir s'effectuer en moins de 30 secondes avant de commencer à parler. Aucun écran superflu, aucun formulaire, aucune friction.