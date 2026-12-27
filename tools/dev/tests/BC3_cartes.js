// Word of Undoing (Auras blanches possédées), Wood Elemental (sacrifice en arrivant), Worldheart Phoenix (coût alternatif du cimetière)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const b=await h.add('Grizzly Bears','battlefield','p2');
  await h.jsa(`for(const [n,o] of [['Pacifism','p1'],['Pacifism','p2'],['Unholy Strength','p1']])addPerm(clone(await dbCard(n)),o,{attachedTo:'${b}'});render();return 0`);
  const w=await h.add('Word of Undoing','hand','p1');
  h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${w}').card,'p1','cast',null,null,'${w}');pick.sel={'0':['${b}']};render();doStack();resolveTop();render();0`);
  const z=(p,n)=>h.js(`Z('${p}','${n}').map(e=>e.card.name).sort().join(',')`);
  h.log('champ',h.js(`S.perms.map(p=>p.card.name).join(',')`),'| main p1',z('p1','hand'),'| main p2',z('p2','hand'),'| cim p1',z('p1','graveyard'),'| cim p2',z('p2','graveyard'));
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;0`);
  const f=[];for(let i=0;i<3;i++)f.push(await h.add('Forest','battlefield','p1'));
  h.js(`S.perms.find(p=>p.uid==='${f[2]}').tapped=true;0`);
  for(let i=0;i<2;i++)await h.add('Forest','battlefield','p1');
  const we=await h.add('Wood Elemental','hand','p1');
  h.js(`moveEntry(locate('${we}'),'battlefield','p1');render();0`);
  h.log('dégagés',h.js(`S.perms.filter(p=>!p.tapped).map(p=>p.card.name).join(',')`),'| choix',h.js(`pick?JSON.stringify(pick.qs[0].opts.map(o=>o[1])):'aucun'`));
  const ids=h.js(`pick?pick.qs[0].opts.map(o=>o[0]):[]`);
  h.js(`if(pick)answer(${JSON.stringify([...ids])});render();0`);
  h.log('elemental',h.js(`(()=>{const q=S.perms.find(p=>p.card.name==='Wood Elemental');const o=q&&compute(S).X.objs[q.uid];return o?o.p+'/'+o.t:'absent'})()`),'champ',h.js(`S.perms.map(p=>p.card.name).join(',')`));
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;0`);
  const ph=await h.add('Worldheart Phoenix','graveyard','p1');
  for(const n of ['Plains','Island','Swamp','Mountain','Forest'])await h.add(n,'battlefield','p1');
  h.js(`openCheck(Z('p1','graveyard').find(e=>e.id==='${ph}').card,'p1','cast',null,null,'${ph}');render();0`);
  h.log('pick',h.js(`pick?pick.mode+' '+JSON.stringify(pick.qs?.[0]?.a||'').slice(0,150):'aucun'`),'pile',h.js(`S.stack.length`));
  h.js(`doStack();if(S.stack.length)resolveTop();render();0`);
  h.log('phenix',h.js(`(()=>{const p=S.perms.find(p=>p.card.name==='Worldheart Phoenix');if(!p)return 'absent';const o=compute(S).X.objs[p.uid];return o.p+'/'+o.t})()`));
};
