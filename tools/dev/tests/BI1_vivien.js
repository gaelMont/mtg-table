// Vivien's Stampede (différé à la prochaine phase principale, 603.7) et Vivien's Invocation (réflexive, 603.12, 608.2h)
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S=fresh();pick=null;Z('p1','library').length=0;Z('p1','hand').length=0;S.turn=3;S.active='p1';S.phase='main1';render();0`);
  const cast=async n=>{const id=await h.add(n,'hand','p1');h.js(`S.stack=[];S.pending=[];const l=locate('${id}');openCheck(l.e.card,'p1','cast',null,null,'${id}');pick.sel={};doStack();resolveTop();render();0`);};
  const next=()=>h.js(`nextStep(true);pushPending();let n=0;while(S.stack.length&&n++<5)resolveTop();render();S.phase`);
  reset();const b=await h.add('Grizzly Bears','battlefield','p1');for(let i=0;i<5;i++)await h.add('Forest','library','p1');
  await cast("Vivien's Stampede");
  h.log('mots-clés',h.js(`compute(S).X.objs['${b}'].kws?.join()||compute(S).X.objs['${b}'].abilities.map(a=>a.name).join()`),'différé',h.js(`S.delayed.length`));
  h.js(`(S.ts.cdmgFrom??={})['P:p2']=['${b}'];0`);
  const h0=h.js(`Z('p1','hand').length`);const seen=[];for(let i=0;i<8;i++){const ph=next();seen.push(ph);if(ph==='main2')break;}
  h.log('phases',seen.join('>'),'pioche',h.js(`Z('p1','hand').length`)-h0,'différé restant',h.js(`S.delayed.length`));
  for(const gone of [false,true]){reset();const t=await h.add('Colossal Dreadmaw','battlefield','p2');await h.add('Grizzly Bears','library','p1');
    await cast("Vivien's Invocation");
    const st=()=>h.js(`(pick?'choix ':'')+'pile '+S.stack.length+' attente '+S.pending.length+' bf '+S.perms.map(p=>p.card.name).join('+')`);
    h.js(`const k=pick.qs[0].key,v=pick.qs[0].opts[0][0];pick=null;resolveTop({[k]:[v]});render();0`);h.log('après résolution',st());
    h.js(`for(const x of S.pending)x.sel=['${t}'];pushPending();0`);
    if(gone)h.js(`const p=S.perms.find(p=>p.card.name==='Grizzly Bears');removePerm(p.uid,'gy',compute(S).X);0`);
    h.js(`resolveTop();render();0`);h.log(gone?'source partie':'source présente','blessures',h.js(`S.perms.find(p=>p.uid==='${t}')?.damage`),h.js(`S.log.slice(-6).map(l=>l.msg||l.t||l).filter(x=>/blessure/i.test(x)).join(' / ').slice(0,200)`));}
};
