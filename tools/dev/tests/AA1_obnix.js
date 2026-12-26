// Ob Nixilis, Unshackled : un adversaire qui cherche dans sa bibliothèque sacrifie une créature et perd 10 PV. Ob Nixilis's Cruelty : -5/-5 et exil.
module.exports=async(W,h)=>{
  const run=()=>{h.js(`pushPending();render();0`);for(let i=0;i<8&&(h.js(`S.stack.length`)||h.js(`!!pick`));i++){if(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.opts?q.opts[0][0]:'yes')});pushPending();render();0`);}else h.js(`resolveTop();pushPending();render();0`);}};
  h.js(`S.perms=[];S.stack=[];S.active='p2';S.phase='main1';0`);
  await h.add('Ob Nixilis, Unshackled','battlefield','p1');await h.add('Grizzly Bears','battlefield','p2');
  await h.add('Forest','library','p2');await h.add('Forest','library','p1');
  const cast=async(n,pid)=>{const c=await h.add(n,'hand',pid);h.js(`S.active='${pid}';const e=Z('${pid}','hand').find(x=>x.id==='${c}');openCheck(e.card,'${pid}','cast',null,null,e.id);render();doStack();pushPending();render();0`);run();};
  const life=()=>h.js(`[P_('p1').life,P_('p2').life].join('/')`);
  const l0=life();await cast('Rampant Growth','p2');
  h.log('PV avant/après la recherche adverse :',l0,life(),'| Bears',h.js(`S.perms.some(p=>p.card.name==='Grizzly Bears')?'là':'sacrifié'`),'| marqueurs Ob Nix',h.js(`S.perms.find(p=>p.card.name==='Ob Nixilis, Unshackled').counters['+1/+1']||0`));
  await cast('Rampant Growth','p2');h.log('sans créature :',life());
  await cast('Rampant Growth','p1');h.log('sa propre recherche :',life());
  const d=await h.add('Colossal Dreadmaw','battlefield','p2');const b=await h.add('Grizzly Bears','battlefield','p2');
  const cr=async(t)=>{const c=await h.add("Ob Nixilis's Cruelty",'hand','p1');h.js(`S.active='p1';const e=Z('p1','hand').find(x=>x.id==='${c}');openCheck(e.card,'p1','cast',null,0,e.id);pick.sel={'0':['${t}']};render();doStack();pushPending();render();0`);run();};
  await cr(b);h.log('Bears 2/2 : exil',h.js(`Z('p2','exile').map(e=>e.card.name).join(',')`));
  await cr(d);h.log('Dreadmaw :',h.js(`render();R.X.objs['${d}'].p+'/'+R.X.objs['${d}'].t`));
  h.js(`destroyPerm('${d}',R.X);render();0`);h.log('détruite ensuite : exil',h.js(`Z('p2','exile').map(e=>e.card.name).join(',')`),'| cimetière',h.js(`Z('p2','graveyard').filter(e=>e.card.name==='Colossal Dreadmaw').length`));
};
