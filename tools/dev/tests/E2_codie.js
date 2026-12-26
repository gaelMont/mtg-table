// Codie : mana à effet différé « à ton prochain sort » (603.7), carte de valeur de mana inférieure lançable ce tour-ci
module.exports=async(W,h)=>{
  const clr=`for(const q of ['library','graveyard','hand','exile'])for(const p of ['p1','p2'])Z(p,q).splice(0,Z(p,q).length);S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.active='p1';S.phase='main1';0`;
  await h.js(clr);
  const c=await h.add('Codie, Vociferous Codex','battlefield','p1');await h.js(`S.perms[0].enteredTurn=0;0`);
  const W_=[];for(let i=0;i<4;i++)W_.push(await h.add('Wastes','battlefield','p1'));
  for(const n of ['Forest','Divination','Shock','Island'])await h.add(n,'library','p1');
  h.log('bibli avant',await h.js(`Z('p1','library').map(e=>e.card.name).join('/')`));
  for(const w of W_)await h.js(`render();doManaAb('${w}',0);0`);
  await h.js(`render();doManaAb('${c}',1);render();0`);
  h.log('différées',await h.js(`S.delayed.length`));
  const d=await h.add('Divination','hand','p1');
  await h.js(`const l=locate('${d}');openCheck(l.e.card,'p1','cast',null,0,'${d}');render();doStack();pushPending();render();0`);
  h.log('pile',await h.js(`S.stack.map(s=>s.name||s.card?.name).join(' / ')`));
  await h.js(`resolveTop();render();0`);
  h.log('exil',await h.js(`Z('p1','exile').map(e=>e.card.name+':'+e.freeCast+':'+!!e.freeKeep).join('/')`));
  h.log('bibli',await h.js(`Z('p1','library').map(e=>e.card.name).sort().join('/')`),'différées',await h.js(`S.delayed.length`));
  const ways=()=>h.js(`(()=>{const e=Z('p1','exile')[0];return waysFor({card:e.card,from:e.id,fromZone:'exile'}).filter(x=>x.i===-2).length+' '+!!permission(e.card,e.id,'exile','p1')?.free})()`);
  h.log('gratuit ce tour',await ways());
  await h.js(`S.turn++;render();0`);
  h.log('gratuit au tour suivant',await ways());
};
