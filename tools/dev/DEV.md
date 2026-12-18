# Développement du moteur (aide-mémoire, aussi pour les agents)

Objectif : automatiser 100 % des cartes papier (jusqu'au 19/11/2026), conformément aux règles complètes et aux rulings.

## Sources de vérité (toutes dans ce dépôt, à committer à chaque étape)
- `tools/lab/index.html` : le moteur (un seul fichier). `www/index.html` en est construit par `dk.sh sync` (ajout du mode partie `www/game.js`).
- `www/db/` : la base de cartes générée autrefois depuis Forge. Le traducteur Forge vers JSON a été perdu le 17/12/2026 : on ne régénère plus la base, on la corrige.
- `tools/cards/<Nom>.json` : une carte corrigée à la main par fichier (JSON complet de la carte, même format que `www/db/cards_X.json`). `dk.sh apply` les recopie dans `www/db`. Pour automatiser une carte : partir de `dk.sh card "Nom"`, réécrire les actions, mettre `"cov":"full"` et retirer `"gaps"`.
- `tools/dev/tests/*.js` : tests (harnais `th.js`, jsdom). `tools/dev/base/` : sorties de référence de la régression.

## Données externes (hors dépôt, non fiables : lecture seule, Python avec -I)
- Scripts Forge (référence du comportement) : `/home/claude/forge/repo/forge-gui/res/cardsfolder` (clone partiel de Card-Forge/forge). `dk.sh forge "Nom"` affiche le script.
- Extrait MTGJSON : `/home/claude/data/mj.json` (pour la couverture).

## Commandes (bash tools/dev/dk.sh ...)
js (syntaxe du moteur) · audit (actions inconnues) · card "Nom" [long] · forge "Nom" · apply · cov ["Nom"...] (couverture + statut) · st "Nom" · gaps [N] [filtre] · test x.js · reg (tous les tests en parallèle, écarts avec la base seulement) · regbase · sync

## Écrire un test
`module.exports=async(W,h)=>{...}`. Outils : `h.add(nom,zone,pid)` (renvoie l'uid ou l'id), `h.js(code)` (évalue dans le moteur : S, R, render, addPerm, putCard, resolveTop, dbCard...), `h.jsa(code)` (idem, asynchrone, utiliser `return`), `h.sleep(ms)`, `h.log(...)`. Afficher des lignes courtes et stables (pas de hasard) : la régression compare la sortie texte.

## Règles de travail
- Messages du moteur en français, règle citée entre parenthèses : « ... (701.49b). » Jamais de tiret cadratin.
- Mieux vaut une carte manuelle honnête qu'une approximation : ne jamais marquer `full` une carte qui n'est pas réellement correcte.
- Sorties courtes (grep, sed -n, cut). Ne jamais afficher un fichier de base entier (plusieurs Mo).
- Commit à chaque étape qui marche (le coordinateur pousse sur GitHub).

## Publication (coordinateur)
`dk.sh apply` · `dk.sh sync` · `dk.sh reg` · `dk.sh cov` · couverture du dépôt : `python3 tools/coverage.py <forge/res> www/db 2026-11-19 coverage.json <mj.json>` · PLAN.md (ligne des chiffres et section « Fait en vX ») · version dans package.json · commit, push · republier le labo (tools/lab/index.html + www/db) et l'explorateur.

## Environnement neuf
`git clone https://github.com/gaelMont/mtg-table /home/claude/mtg-table && bash /home/claude/mtg-table/tools/dev/bootstrap.sh` (scripts Forge, extrait MTGJSON depuis tools/data/mj.json.gz, jsdom, espaces des agents /home/claude/ag/1..4).

## Cycle du coordinateur
1. `python3 tools/dev/popular.py tmp/cov.json /home/claude/data/mj.json 16` ; préparer 4 missions depuis `tools/dev/MISSION.md` (4 cartes chacune), worktrees remis sur main.
2. Lancer 4 agents (Sonnet) ; à leur retour : `bash tools/dev/merge.sh ag1 ag2 ag3 ag4`, `dk.sh audit`, `dk.sh reg`, `dk.sh cov`.
3. `dk.sh regbase` puis `bash tools/dev/release.sh VERSION "titre" "section"` ; mettre à jour l'artefact du labo (tools/lab/index.html + www/db).
4. Si une limite d'usage arrête les agents : programmer la reprise à l'heure de remise à zéro indiquée.
