// Jaya Ballard : +1 RRR restreint aux éphémères/rituels ; -8 emblème : lancer éphémères et rituels depuis le cimetière, exilés ensuite (614.1a).
module.exports=async(W,h)=>{
  const ab=async(u,i)=>{h.js(`openCheck(null,null,'ability','${u}',${i});render();doStack();0`);h.js(`resolveTop();0`);while(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.opts?[q.opts[0][0]]:'yes')})`);}};
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library','exile'])Z(p,z).length=0});S.active='p1';S.phase='main1';P_('p2').life=20;0`);
  const j=await h.add('Jaya Ballard','battlefield','p1');
  const loy=()=>h.js(`S.perms.find(p=>p.uid==='${j}').counters.loyalty`);
  h.js(`S.perms.find(p=>p.uid==='${j}').counters.loyalty=8;0`);
  await ab(j,0);
  h.log('réserve',h.js(`poolText('p1')`),'loyauté',loy());
  await h.add('Lightning Bolt','graveyard','p1');await h.add('Grizzly Bears','graveyard','p1');
  h.js(`S.perms.find(p=>p.uid==='${j}').counters.loyalty=8;S.stack=[];0`);
  await ab(j,2);
  h.log('emblèmes',h.js(`S.emblems.map(e=>e.name).join(';')`),'loyauté',loy());
  const ent=n=>h.js(`Z('p1','graveyard').find(e=>e.card.name==='${n}')`);
  const perm=n=>h.js(`(()=>{const e=Z('p1','graveyard').find(e=>e.card.name==='${n}');return e&&permission(e.card,e.id,'graveyard','p1')?'oui':'non'})()`);
  h.log('Bolt depuis le cimetière',perm('Lightning Bolt'),'; Ours',perm('Grizzly Bears'));
  await h.add('Mountain','battlefield','p1');
  const id=h.js(`Z('p1','graveyard').find(e=>e.card.name==='Lightning Bolt').id`);
  h.js(`openCheck(Z('p1','graveyard').find(e=>e.id==='${id}').card,'p1','cast',null,null,'${id}');pick.sel={'0':['P:p2']};render();doStack();0`);
  h.js(`resolveTop();0`);
  h.log('vie p2',h.js(`P_('p2').life`),'cimetière',h.js(`Z('p1','graveyard').map(e=>e.card.name).join()`),'exil',h.js(`Z('p1','exile').map(e=>e.card.name).join()`));
};
