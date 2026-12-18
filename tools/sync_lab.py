"""Construit www/index.html depuis le moteur du labo (tools/lab/index.html) en y branchant le mode partie (game.js, game.css).
La base de cartes est www/db (source de vérité ; corrections à la main dans tools/cards, voir tools/dev/DEV.md).
Usage : python3 tools/sync_lab.py"""
import shutil, sys, pathlib
www = pathlib.Path(__file__).resolve().parent.parent / 'www'
html = (www.parent / 'tools' / 'lab' / 'index.html').read_text(encoding='utf-8')
html = html.replace('<title>', '<link rel="stylesheet" href="game.css"><title>', 1)
# Le script du labo est un bloc { ... } : le mode partie doit être inséré DANS ce bloc pour
# partager ses variables (S, R, pick...) et remplacer ses fonctions (render, drawP, newTurn).
game = (www / 'game.js').read_text(encoding='utf-8')
end = html.rfind('</script>')
close = html.rfind('}', 0, end)
html = html[:close] + '\n// ===== MODE PARTIE (www/game.js)\n' + game + '\n' + html[close:]
html = html.replace('name="viewport" content="width=device-width,initial-scale=1"', 'name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"')
(www / 'index.html').write_text(html, encoding='utf-8')
print('ok', len(html))
