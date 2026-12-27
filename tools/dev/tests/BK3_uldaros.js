// Uldaros Theorix : une cible non-terrain par type de carte du cimetière, exil, copies lançables pour une valeur de mana totale de 6 au plus ; les permanents deviennent des jetons (707.12, 608.3f).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.loop=null;S.ts={};pick=null;S.active='p1';S.phase='main1';['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library','exile'])Z(p,z).length=0});0`);
  const ids={};for(const n of ['Grizzly Bears','Sol Ring','Divination','Colossal Dreadmaw','Forest'])ids[n]=await h.add(n,'graveyard','p1');
  ids.opp=await h.add('Grizzly Bears','graveyard','p2');
  const u=await h.add('Uldaros Theorix','hand','p1');
  h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${u}').card,'p1','cast',null,null,'${u}');render();doStack();resolveTop();0`);
  const click=n=>h.js(`(()=>{const t=S.pending[0];const b=document.createElement('button');b.dataset.act='tgpick';b.dataset.t=t.uid;b.dataset.u='Z:${ids[n]}';document.body.appendChild(b);b.click();b.remove();return S.pending[0].sel.length})()`);
  h.js(`render();0`);
  h.log('en attente',h.js(`S.pending.length`));
  const legal=n=>h.js(`legalAny('Z:${ids[n]}',S.pending[0].ab.target,{controller:'p1'},compute(S).X).ok`);
  h.log('terrain',await legal('Forest'),'| carte adverse',await legal('opp'),'| Ours',await legal('Grizzly Bears'));
  for(const n of ['Grizzly Bears','Colossal Dreadmaw','Sol Ring','Divination'])h.log('choix',n,await click(n));
  h.js(`pushPending();resolveTop();render();0`);
  const st=()=>h.js(`JSON.stringify(S.loop?S.loop.castable.map(i=>locate(i).e.card.name).sort():null)`);
  h.log('lançables',await st());
  const cast=n=>h.js(`(()=>{const id=S.loop.castable.find(i=>locate(i).e.card.name==='${n}');const e=locate(id).e;openCheck(e.card,'p1','cast',null,null,id,'exile');render();doStack();pushPending();resolveTop();render();return 0})()`);
  await cast('Grizzly Bears');h.log('après Ours',await st());
  await cast('Divination');h.log('après Divination',await st());
  if(h.js(`!!S.loop`)){h.js(`loopStep('loopstop',{});render();0`);}
  h.log('champ',h.js(`S.perms.map(p=>p.card.name+(p.card.token?' (jeton)':'')).sort().join(', ')`));
  h.log('exil',h.js(`Z('p1','exile').map(e=>e.card.name+(e.card.copyCard?' (copie)':'')).sort().join(', ')`),'| main',h.js(`Z('p1','hand').length`));
};
