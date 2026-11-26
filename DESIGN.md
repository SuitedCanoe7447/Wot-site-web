# DESIGN — Registre 39-45

Monde visuel : **plaque d'acier** (notice de maquette traduite en métal foncé, à la demande explicite de l'utilisateur). Remplace le monde « plan bleu » de la v1.

## Couleurs
- Ground : `oklch(18% 0.012 250)` — gunmetal profond, léger dégradé global.
- Plaques : `plate 23% / plate-2 27% / plate-3 31%` (même teinte 250), dégradés verticaux doux + `--shadow-plate` (ombrage interne + ombre portée offset 14px/blur 30).
- Texte : ink 92% / ink-dim 79% / ink-faint 74% (tous ≥ 4.5:1 sur plaque).
- Accent unique **ambre dunkelgelb** `oklch(80% 0.145 85)` + `amber-deep` pour boutons/états actifs : toute décision ou action. Rouge signal `oklch(63% 0.19 25)` réservé aux alertes (non utilisé en v2).
- Hairlines : `line 35%`, `line-2 42%`.

## Typographie
- Display : **Saira Stencil One** (pochoir de caisse) — titres, tiers, numéraux monumentaux. Jamais d'Arial Black.
- Corps : **Barlow** 400/500/600.
- Données : **Spline Sans Mono** 400/500, `font-variant-numeric: tabular-nums` — uniquement chiffres, cotes, libellés techniques courts (letter-spacing ≤ 0.05em).
- Body 1rem/1.55, mesure 68ch, titres `text-wrap: balance`.

## Composants
- `.plate` : plaque acier (dégradé, hairline, radius 3px, ombre offset). `.rivets` : deux rivets radiaux aux coins du bandeau.
- `.plate-hd` : en-tête de plaque, titre + hint mono à droite. Pas d'eyebrow au-dessus des titres.
- `.btn` : carré acier (radius 3px, 48px), `.btn--primary` ambre plein.
- Table comparateur : première colonne sticky ≤ 60rem, chiffres tabulaires mono, tiers en pochoir ambre.
- `.chips` : chaîne de grind, `›` séparateur, tiers en ambre.
- `.sheet-spec` : grille de specs à filets 1px (gap 1px sur fond line).
- `.board` : planche SVG de profil coté — trait acier (`--ink-dim`), canon trait fort (`--ink`), cotations ambre, ligne de cote grise. Esquisse interdite : géométrie nette uniquement.
- Gauge héros : unique moment d'animation (remplissage 1.6s cubic-bezier(0.16,1,0.3,1), désactivé sous reduced-motion).

## Interdits tenus
Pas de grille de cartes identiques icône+titre, pas de kicker, pas de numéros de section, pas d'ombre offset dure, pas de dégradé de texte, pas de verre, pas de rayures décoratives sans objet, mono jamais déguisé en « technique » pour du corps de texte.

## Polices
Auto-hébergées (Fontsource) dans `fonts/`, déclarées dans `fonts.css` (woff2 latin, `font-display: swap`).

## Provenance des rasters
Captures de vérification (dev-only, non livrées) : `.hallmark/shots/index-1280.png`, `index-375.png`, `tiger-1280.png`, `kv-375.png` — rendues via Chromium headless (@sparticuz) local, polices chargées 6/6.

## École (v3)
- Système de progression : XP en localStorage (`r3945.*`), 9 grades (Recrue → Général), barre XP ambre dans le héros, pastille grade/XP.
- Leçons : `.lesson` plaques générées par `app.js` (6 leçons réelles), bouton « Marquer comme lue » (+15 XP, une seule fois), points clés en `.points`.
- Entraînements : 3 quiz (`#quiz-silhouettes`, `#quiz-stats`, `#quiz-reperes`), feedback instantané (ambre = correct, rouge signal = erreur), record par quiz, +8 XP/bonne réponse, rejouable.
- Données de quiz : uniquement les chiffres et faits réels du site (comparateur, fiches, chronologie).
