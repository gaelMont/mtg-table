// Counterbalance : révèle le dessus de la bibliothèque, contre le sort adverse de même valeur de mana (202.3, 701.20)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p2';S.phase='main1';0`);
  await h.add('Counterbalance','battlefield','p1');
  const top=async n=>{h.js(`for(const e of [...Z('p1','library')])takeCard(e.id);0`);await h.add(n,'library','p1');return h.js(`Z('p1','library')[0].card.name`);};
  const drain=()=>{let g=0;while(h.js(`S.stack.length>1`)&&g++<6){if(h.js(`!!pick`)){let k=0;while(h.js(`!!pick`)&&k++<6){const q=h.js(`pick.qs[pick.i].key`);h.js(q==='may'?`answer('yes')`:`(()=>{const x=pick.qs[pick.i];answer(x.opts?[x.opts[0][0]]:x.a[0][0]);})()`);}}else h.js(`resolveTop();0`);}};
  const cast=async n=>{h.js(`S.stack=[]`);await h.jsa(`const c=clone(await dbCard(${JSON.stringify(n)}));S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,card:c,controller:'p2',owner:'p2',params:{},manaSpentN:1});const so=S.stack[S.stack.length-1];emit({type:'cast',player:'p2',card:c,stackUid:so.uid,manaSpent:1});pushPending();return 0`);drain();return h.js(`S.stack.map(x=>x.name).join('|')+' / cimetière p2 : '+Z('p2','graveyard').map(e=>e.card.name).join(',')`);};
  h.log('dessus',await top('Counterspell'));
  h.log('Grizzly Bears (2) : contré',await cast('Grizzly Bears'));
  h.js(`for(const e of [...Z('p2','graveyard')])takeCard(e.id);0`);
  h.log('dessus',await top('Island'));
  h.log('Grizzly Bears (2) vs terre (0) : reste',await cast('Grizzly Bears'));
};
