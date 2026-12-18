// The Deck of Many Things : d20 moins la main (706.2), quatre issues ; la créature rappelée fait perdre son propriétaire quand elle meurt (104.3).
module.exports=async(W,h)=>{
  const roll=r=>h.js(`Math.random=()=>${(r-0.5)/20};0`);
  const run=async(u,r)=>{roll(r);h.js(`S.stack=[];pick=null;openCheck(null,null,'ability','${u}',0);render();0`);h.js(`doStack();0`);h.js(`resolveTop();0`);
    for(let g=0;g<6&&h.js(`!!(pick&&pick.qs)`);g++){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):q.a?[q.a[0][0]]:'yes')})`);}};
  const names=(p,z)=>h.js(`Z('${p}','${z}').map(e=>e.card.name).sort().join(',')||'-'`);
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  const dk=await h.add('The Deck of Many Things','battlefield','p1');
  const untap=()=>h.js(`S.perms.find(p=>p.uid==='${dk}').tapped=false;0`);
  const pay=()=>h.js(`S.mpool={};S.pool={p1:'{C}{C}'};0`);
  for(const c of ['Island','Island','Island'])await h.add(c,'hand','p1');
  h.log('A d20=3, 3 cartes en main : 3-3=0, main defaussee');pay();await run(dk,3);h.log(' main',names('p1','hand'),'cimetiere',names('p1','graveyard'));
  untap();pay();
  h.log('B d20=12, main vide : 12, pioche 2');for(const c of ['Forest','Plains'])await h.add(c,'library','p1');await run(dk,12);h.log(' main',await names('p1','hand'));
  untap();pay();h.js(`Z('p1','hand').slice().forEach(e=>takeCard(e.id));Z('p1','graveyard').slice().forEach(e=>takeCard(e.id));0`);
  await h.add('Bog Wraith','graveyard','p1');
  h.log('C d20=5, main vide : 1-9, la seule carte du cimetiere revient');await run(dk,5);h.log(' main',await names('p1','hand'),'cimetiere',await names('p1','graveyard'));
  untap();pay();h.js(`Z('p1','hand').slice().forEach(e=>takeCard(e.id));0`);
  await h.add('Grizzly Bears','graveyard','p2');
  h.log('D d20=20, main vide : creature du cimetiere adverse');await run(dk,20);
  h.log(' champ p1',h.js(`S.perms.filter(p=>p.controller==='p1'&&p.card.name==='Grizzly Bears').length`),'p2 perd ?',h.js(`!!S.players.find(p=>p.id==='p2').lost`));
  const gb=h.js(`S.perms.find(p=>p.card.name==='Grizzly Bears').uid`);
  h.js(`removePerm('${gb}','gy',compute(S).X,{});0`);
  h.log(' apres la mort : p2 perd ?',h.js(`!!S.players.find(p=>p.id==='p2').lost`),'p1 perd ?',h.js(`!!S.players.find(p=>p.id==='p1').lost`));
};
