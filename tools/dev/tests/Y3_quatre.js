// Phyrexian Dreadnought (118.12a), Phalanx Tactics, Permeating Mass (707.2, 608.2h), Pearl-Ear (702.41)
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.loop=null;S.active='p1';S.phase='main1';pick=null;for(const p of S.players)p.zones.graveyard.length=0;render();0`);
  const run=choix=>{const A=()=>{let n=0;while(h.js(`!!pick`)&&n++<9){const q=h.js(`(q=>({opts:q.opts,n:q.pickN,re:/insuffisante/.test(q.q)}))(pick.qs[pick.i])`);const v=(q.re?[]:q.opts||[]).filter(o=>choix.some(c=>o[1].startsWith(c))).map(o=>o[0]);h.js(`answer(${JSON.stringify(v)})`);}};
    h.js(`pushPending();0`);A();let g=0;while(h.js(`S.stack.length`)&&g++<5){h.js(`resolveTop();0`);A();h.js(`pushPending();0`);A();}};
  const board=()=>h.js(`(X=>S.perms.map(p=>X.objs[p.uid].name+' '+X.objs[p.uid].p+'/'+X.objs[p.uid].t+' '+p.controller).join(', ')||'rien')(compute(S).X)`);
  const dread=async(autres,choix,label)=>{reset();for(const n of autres)await h.add(n);const d=await h.add('Phyrexian Dreadnought');h.js(`emit({type:'etb',uid:'${d}'},compute(S).X);0`);run(choix);h.log(label,':',board());};
  await dread([],[],'Dreadnought seul, aucun choix');
  await dread([],['Phyrexian'],'Dreadnought choisi (lui-même)');
  await dread(['Grizzly Bears'],['Grizzly'],'Total insuffisant');
  await dread(Array(6).fill('Grizzly Bears'),['Grizzly'],'Six ours sacrifiés');
  // Phalanx Tactics
  reset();const a=await h.add('Grizzly Bears');await h.add('Grizzly Bears');await h.add('Grizzly Bears','battlefield','p2');
  const c=await h.add('Phalanx Tactics','hand','p1');
  h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${c}').card,'p1','cast',null,null,'${c}');pick.sel={'0':['${a}']};render();doStack();resolveTop();pick=null;0`);
  h.log('Phalanx :',board());
  // Permeating Mass
  const hit=async(mort)=>{reset();const m=await h.add('Permeating Mass');const g=await h.add('Hill Giant','battlefield','p2');
    h.js(`const X=compute(S).X;dealDmg(X.objs['${m}'],'${g}',1,true,X);0`);
    if(mort)h.js(`removePerm('${m}','gy',compute(S).X);0`);
    run([]);h.log(mort?'Mass morte avant résolution :':'Mass vivante :',board());};
  await hit(false);await hit(true);
  // Pearl-Ear
  reset();const cost=async n=>{const id=await h.add(n,'hand','p1');h.js(`openCheck(Z('p1','hand').find(x=>x.id==='${id}').card,'p1','cast',null,null,'${id}');0`);const r=h.js(`costOf(pick)`);h.js(`pick=null;Z('p1','hand').length=0;0`);return r;};
  const b=await h.add('Grizzly Bears');await h.jsa(`const c=await dbCard('Pacifism');addPerm(clone(c),'p1',{attachedTo:'${b}'});render();return 0;`);h.log('auras en jeu',h.js(`Object.values(compute(S).X.objs).filter(o=>o.sub.includes('Aura')).length`));
  h.log('Sans Pearl-Ear, Darksteel Mutation :',await cost('Darksteel Mutation'));
  await h.add('Pearl-Ear, Imperial Advisor');
  h.log('Avec (1 aura) :',await cost('Darksteel Mutation'),'; enchantement non-aura',await cost('Glorious Anthem'),'; créature',await cost('Grizzly Bears'));
  await h.add('Plains');h.js(`S.pending=[];S.stack=[];0`);
  const au=await h.add('Holy Strength','hand','p1');
  h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${au}').card,'p1','cast',null,null,'${au}');pick.sel={'0':['${b}']};render();doStack();pushPending();0`);const n0=h.js(`Z('p1','hand').length`);h.log('pile',h.js(`S.stack.map(s=>s.name+':'+s.kind).join()`));run([]);
  h.log('Aura sur créature modifiée : cartes en main',h.js(`Z('p1','hand').length`)-n0);
};
