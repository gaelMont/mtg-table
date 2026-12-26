// « target player » : aucun joueur pré-choisi dans l'interface (603.3d)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];0`);
  const u=await h.add('Mistbind Clique','battlefield','p1');
  h.js(`const p=S.perms.find(x=>x.uid==='${u}');const ab=p.card.abilities.find(a=>a.target);S.pending=[{uid:'t1',srcUid:p.uid,src:p,srcName:'Mistbind Clique',controller:'p1',ab,ev:{}}];render();0`);
  const sel=()=>h.js(`(()=>{const e=document.querySelector('[data-act="tgsel"]');return e.options[e.selectedIndex].text})()`);
  h.log('sélection par défaut :',sel());
  const click=()=>h.js(`document.querySelector('[data-act="pushpend"]').click();0`);
  click();h.log('sans choix : pile',h.js(`S.stack.length`),', en attente',h.js(`S.pending.length`));
  h.js(`S.pending[0].sel=['P:p2'];render();0`);h.log('après choix :',sel());
  click();h.log('pile',h.js(`S.stack.length`),'cible',h.js(`S.stack[0].units[0].targets.join()`));
};
