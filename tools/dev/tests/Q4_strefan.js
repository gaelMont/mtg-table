// Strefan : un jeton Sang par joueur ayant perdu des PV ; Vampire mis engagé et attaquant (508.4).
module.exports=async(W,h)=>{
  const s=await h.add('Strefan, Maurer Progenitor','battlefield','p1');
  const v=await h.add('Voldaren Epicure','hand','p1');
  h.js(`lifeAdd('p2',-2);lifeAdd('p1',-1);S.pending=[];emit({type:'step',step:'end',player:'p1'});pushPending();resolveTop();0`);
  h.log('sang',h.js(`S.perms.filter(p=>p.card.name==='Blood').length`));
  h.js(`S.phase='attack';S.combat={attackers:{'${s}':'p2'},blockers:{}};S.pending=[];emit({type:'attacks',uid:'${s}',player:'p1',defender:'p2'});pushPending();resolveTop();0`);
  for(let g=0;g<8&&h.js(`!!pick`);g++){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):q.a.find(x=>/^(y|paid|p2)/.test(x[0]))?.[0]||q.a[0][0])});0`);}
  h.log('sang après',h.js(`S.perms.filter(p=>p.card.name==='Blood').length`));
  h.log('vampire',h.js(`(()=>{const p=S.perms.find(x=>x.card.name==='Voldaren Epicure');if(!p)return'absent';const o=compute(S).X.objs[p.uid];return[p.tapped,S.combat.attackers[p.uid],o.abilities.some(a=>a.name==='Indestructible')].join(' ')})()`));
};
