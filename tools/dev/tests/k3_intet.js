// Intet, the Dreamer : blessures de combat à un joueur, payer {2}{U}, exiler le dessus de la bibliothèque, le jouer sans payer son coût tant qu'Intet reste sur le champ de bataille.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library','exile'])Z(p,z).length=0});S.active='p1';S.phase='combat';0`);
  const it=await h.add('Intet, the Dreamer','battlefield','p1');
  for(const n of ['Island','Island','Island'])await h.add(n,'battlefield','p1');
  await h.add('Hill Giant','library','p1');
  h.js(`{const X=compute(S).X;dmgBatch={};dealDmg(srcOfObj(X.objs['${it}']),'P:p2',6,true,X);flushBatch(X);}0`);
  h.log('en attente',h.js(`S.pending.length`),'pile',h.js(`S.stack.length`));
  h.js(`pushPending();0`);
  h.log('pile',h.js(`S.stack.map(t=>t.name).join()`));
  h.js(`resolveTop();0`);
  for(let i=0;i<6&&h.js(`!!pick`);i++){const q=h.js(`pick.qs[pick.i]`);h.log('question',q.q.slice(0,60));h.js(`answer(${JSON.stringify(q.opts?[q.opts[0][0]]:'yes')})`);}
  h.log('exil',h.js(`Z('p1','exile').map(e=>e.card.name).join()`),'bibliothèque',h.js(`Z('p1','library').length`));
  h.log('jouable sans payer',h.js(`(()=>{const e=Z('p1','exile')[0];if(!e)return 'rien';const p=permission(e.card,e.id,'exile','p1');return p?('oui'+(JSON.stringify(p).includes('"free":true')?' (gratuit)':' (payant)')):'non'})()`));
  h.js(`removePerm('${it}','graveyard',compute(S).X);render();0`);h.log('Intet sur le champ',h.js(`S.perms.some(p=>p.uid==='${it}')`));
  h.log('après départ d\'Intet',h.js(`(()=>{const e=Z('p1','exile')[0];if(!e)return 'rien';return permission(e.card,e.id,'exile','p1')?'oui':'non'})()`));
};
