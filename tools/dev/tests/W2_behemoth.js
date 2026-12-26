// Regal Behemoth : mana supplémentaire seulement en étant monarque ; Reckless Bushwhacker : déferlement.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  await h.add('Regal Behemoth');const f=await h.add('Forest');
  const tap=()=>{h.js(`render();S.mpool={};S.perms.find(p=>p.uid==='${f}').tapped=false;doManaAb('${f}',manaAbs(R.X.objs['${f}'])[0].i);0`);if(h.js(`!!S.manaChoice`))h.js(`{const c=S.manaChoice;doManaAb(c.u,c.i,c.units.map(u=>u.length===1?u:'R'));}0`);return h.js(`poolText('p1')`);};
  h.log('sans monarque',tap());h.js(`S.monarch='p2';0`);h.log('adversaire monarque',tap());h.js(`S.monarch='p1';0`);h.log('monarque',tap());
  const bear=await h.add('Grizzly Bears');
  const run=async(surge,leave)=>{h.js(`S.ts.spells={p1:1};S.effects=[];0`);const c=await h.add('Reckless Bushwhacker','hand','p1');
    h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${c}').card,'p1','cast',null,null,'${c}');${surge?"pick.way=pick.card.ways?0:pick.way;":''}render();0`);
    if(surge)h.js(`pick.way=0;render();0`);
    h.js(`doStack();resolveTop();pushPending();0`);if(leave)h.js(`removePerm(S.perms.find(p=>p.card.name==='Reckless Bushwhacker').uid,'gy',compute(S).X);0`);h.js(`while(S.stack.length)resolveTop();render();0`);
    h.log(surge?(leave?'déferlement, parti avant résolution':'déferlement'):'coût normal','Ours',h.js(`R.X.objs['${bear}'].p+'/'+R.X.objs['${bear}'].t`),h.js(`S.perms.filter(p=>p.card.name==='Reckless Bushwhacker').map(p=>R.X.objs[p.uid].p+'/'+R.X.objs[p.uid].t).join()`));
    h.js(`S.perms=S.perms.filter(p=>p.card.name!=='Reckless Bushwhacker');0`);};
  await run(false);await run(true);await run(true,true);
};
const base_=module.exports;module.exports=async(W,h)=>{await base_(W,h);h.js(`S.monarch='p1';S.mpool={};for(const p of S.perms)p.tapped=false;render();0`);h.log('paiement auto {G}{R} avec la seule Forêt',h.js(`payable('p1','{G}{R}',0,R.X).ok`));};
