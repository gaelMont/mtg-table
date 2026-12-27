#!/bin/bash
# Kit de développement (sorties courtes, pour économiser les tokens). Racine : le dépôt mtg-table (ou un worktree).
# Usage : bash tools/dev/dk.sh <commande> [args]
R=$(cd "$(dirname "$0")/../.." && pwd); D=$R/tools/dev; FORGE=${FORGE:-/home/claude/forge/repo/forge-gui/res}; MJ=${MJ:-/home/claude/data/mj.json}
mkdir -p $R/tmp; cmd=$1; shift
case "$cmd" in
js) python3 -c "
import re;s=open('$R/tools/lab/index.html').read();open('$R/tmp/chk.js','w').write(max(re.findall(r'<script>([\s\S]*?)</script>',s),key=len))" && node --check $R/tmp/chk.js && echo JS_OK ;;
apply) python3 $D/apply_cards.py ;;   # applique tools/cards/*.json dans www/db
cov) python3 $R/tools/coverage.py $FORGE $R/www/db 2026-11-19 $R/tmp/cov.json $MJ >/dev/null 2>&1; python3 $D/st.py $R/tmp/cov.json "$@" ;;
st) python3 $D/st.py $R/tmp/cov.json "$@" ;;          # statut et manques : dk.sh st "Nom" ...
card) python3 -c "
import json,sys;n=sys.argv[1];k=n[0].lower();k=k if 'a'<=k<='z' else '0'
c=json.load(open('$R/www/db/cards_'+k+'.json')).get(n);print(json.dumps(c,ensure_ascii=False)[:int(sys.argv[2]) if len(sys.argv)>2 else 3000])" "$@" ;;
forge) f=$(echo "$1" | tr 'A-Z' 'a-z' | sed "s/[ ,']/_/g; s/__*/_/g"); cat $FORGE/cardsfolder/${f:0:1}/$f.txt 2>/dev/null || grep -rl "^Name:$1\$" $FORGE/cardsfolder | head -1 | xargs cat ;;
test) cd $R && timeout ${TO:-120} node $D/th.js $D/tests/$1 2>&1 | grep -v "^    at " ;;
reg) out=$R/tmp/reg; rm -rf $out; mkdir -p $out; cd $R
  for f in $D/tests/*.js; do n=$(basename $f .js); (timeout ${RTO:-400} node $D/th.js $f > $out/$n.txt 2>&1) &
    while [ $(jobs -r | wc -l) -ge ${PAR:-6} ]; do sleep 1; done; done; wait
  for g in $out/*.txt; do [ -s "$g" ] || { n=$(basename $g .txt); echo "relance seule (sortie vide) : $n"; timeout 600 node $D/th.js $D/tests/$n.js > $g 2>&1; }; done
  python3 $D/regcmp.py $out $D/base ;;
regbase) rm -rf $D/base; cp -r $R/tmp/reg $D/base; echo "base : $(ls $D/base | wc -l) tests" ;;
gaps) python3 $D/gaps.py $R/tmp/cov.json "$@" ;;
audit) python3 $D/audit.py; python3 $D/verbcheck.py --resume ;;
sync) python3 $R/tools/sync_lab.py ;;   # reconstruit www/index.html depuis tools/lab/index.html + www/game.js
*) sed -n '2,3p' $0; grep -o '^[a-z]*)' $0 | tr -d ')' | tr '\n' ' '; echo ;;
esac
