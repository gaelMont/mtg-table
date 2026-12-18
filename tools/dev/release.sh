#!/bin/bash
# Publication : release.sh VERSION "titre court" "texte de la section (markdown, lignes « - ... »)"
cd "$(dirname "$0")/../.."; V=$1; T=$2; SEC=$3
python3 tools/coverage.py ${FORGE:-/home/claude/forge/repo/forge-gui/res} www/db 2026-11-19 coverage.json ${MJ:-/home/claude/data/mj.json} >/dev/null 2>&1
python3 - "$V" "$SEC" <<'PY'
import json,re,sys
V,SEC=sys.argv[1],sys.argv[2]
r=json.load(open('coverage.json'))['resume']['papier']['cartes'];fmt=lambda n:f"{n:,}".replace(',',' ')
p='PLAN.md';s=open(p).read()
s=re.sub(r"[0-9 ]+ automatisées sur 32 659 \([0-9,]+ %\), [0-9 ]+ partielles, [0-9 ]+ à la main \(v[0-9.]+\)",f"{fmt(r['automatisee'])} automatisées sur 32 659 ({str(round(100*r['automatisee']/32659,1)).replace('.',',')} %), {fmt(r['partielle'])} partielles, {fmt(r['manuelle'])} à la main (v{V})",s,count=1)
i=s.find('### Fait en v');s=s[:i]+f"### Fait en v{V}\n\n{SEC}\n\n"+s[i:];open(p,'w').write(s);print(r)
PY
python3 tools/sync_lab.py >/dev/null
sed -i -E "s/\"version\": \"[0-9.]+\"/\"version\": \"$V\"/" package.json
git add -A; git commit -qm "v$V : $T

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_0118h5o5fXSpCepJbn6dJZ45" && git push -q && git log --oneline -1
