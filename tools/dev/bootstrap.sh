#!/bin/bash
# Remet un environnement neuf en état de travailler (après un remplacement de conteneur).
# Usage : bash tools/dev/bootstrap.sh   (depuis le dépôt mtg-table cloné dans /home/claude/mtg-table)
set -e; R=$(cd "$(dirname "$0")/../.." && pwd)
# scripts Forge (référence, lecture seule)
if [ ! -d /home/claude/forge/repo/forge-gui/res/cardsfolder ]; then
  mkdir -p /home/claude/forge && cd /home/claude/forge && git clone -q --depth 1 --filter=blob:none --sparse https://github.com/Card-Forge/forge.git repo
  cd repo && git sparse-checkout set forge-gui/res/cardsfolder forge-gui/res/editions; fi
# extrait MTGJSON (popularité, couverture)
mkdir -p /home/claude/data; [ -f /home/claude/data/mj.json ] || gunzip -c $R/tools/data/mj.json.gz > /home/claude/data/mj.json
# harnais de test
cd $R/tools/dev && [ -d node_modules/jsdom ] || npm install --silent
# espaces des agents
cd $R; mkdir -p /home/claude/ag
for n in 1 2 3 4; do [ -d /home/claude/ag/$n ] || { git worktree add -q /home/claude/ag/$n -B ag$n main; ln -sfn $R/tools/dev/node_modules /home/claude/ag/$n/tools/dev/node_modules; }; done
git config user.name >/dev/null || git config user.name Claude; git config user.email >/dev/null || git config user.email noreply@anthropic.com
bash tools/dev/dk.sh cov | head -1; echo "prêt"
