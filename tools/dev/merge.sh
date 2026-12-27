#!/bin/bash
# Fusionne des branches d'agents : les fichiers de www/db que apply_cards.py réécrit (cards_*, index, search, faces) prennent « ours » puis sont régénérés ;
# les autres JSON de www/db (tokens, aliases, dungeons, stickers) sont fusionnés clé par clé ; le reste par fusion git puis au caractère.
cd "$(dirname "$0")/../.."
for b in "$@"; do
  if ! git merge --no-edit -q $b >/dev/null 2>&1 && ! git rev-parse -q --verify MERGE_HEAD >/dev/null; then
    echo "FUSION REFUSÉE par git : $b (arbre modifié ou branche inconnue)"; exit 1; fi
  for f in $(git diff --name-only --diff-filter=U); do
    case $f in
      www/db/cards_?.json|www/db/cards_index.json|www/db/search.json|www/db/faces.json) git checkout -q --ours -- $f;;
      www/db/*.json) python3 tools/dev/jsonmerge.py $f || { echo "CONFLIT à résoudre : $b ($f)"; exit 1; };;
      *) python3 tools/dev/cmerge.py $f >/dev/null;;
    esac; done
  python3 tools/dev/apply_cards.py >/dev/null
  if grep -l "^<<<<<<<" tools/lab/index.html tools/dev/tests/*.js 2>/dev/null; then echo "CONFLIT à résoudre : $b"; exit 1; fi
  bash tools/dev/dk.sh js >/dev/null || { echo "JS cassé après $b"; exit 1; }
  git add -A && git commit -qm "Fusion $b" >/dev/null 2>&1; echo "$b fusionnée"
done
