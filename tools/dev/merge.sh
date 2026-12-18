#!/bin/bash
# Fusionne des branches d'agents : www/db est un produit de tools/cards (on le régénère), le reste par fusion git puis au caractère.
cd "$(dirname "$0")/../.."
for b in "$@"; do
  git merge --no-edit -q $b >/dev/null 2>&1
  for f in $(git diff --name-only --diff-filter=U); do
    case $f in www/db/*) git checkout -q --ours -- $f;; *) python3 tools/dev/cmerge.py $f >/dev/null;; esac; done
  python3 tools/dev/apply_cards.py >/dev/null
  if grep -l "^<<<<<<<" tools/lab/index.html tools/dev/tests/*.js 2>/dev/null; then echo "CONFLIT à résoudre : $b"; exit 1; fi
  bash tools/dev/dk.sh js >/dev/null || { echo "JS cassé après $b"; exit 1; }
  git add -A && git commit -qm "Fusion $b" >/dev/null 2>&1; echo "$b fusionnée"
done
