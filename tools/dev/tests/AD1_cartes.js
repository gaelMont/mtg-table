// Mantle of the Ancients, Mana Echoes, Magus of the Unseen, Magewright's Stone
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.effects=[];pick=null;S.active='p1';S.phase='main1';S.turn=5;S.ts={};for(const p of S.players){p.zones.graveyard=[];p.mana&&(p.mana.pool=[])}0`);
  const drain=()=>{for(let i=0;i<8&&(h.js(`S.stack.length`)||h.js(`!!pick`));i++){if(h.js(`!pick`))h.js(`resolveTop();pushPending();0`);while(h.js(`!!pick`))h.js(`answer(pick.qs[pick.i].opts?pick.qs[pick.i].opts.slice(0,1).map(x=>x[0]):'yes')`);}};
  const names=()=>h.js(`S.perms.map(p=>p.card.name+(p.attachedTo?'>'+(S.perms.find(q=>q.uid===p.attachedTo)?.card.name||'?'):'')).join(', ')`);
  const gy=()=>h.js(`Z('p1','graveyard').map(e=>e.card.name).join(', ')`);
  // --- Mantle
  for(const gone of [0,1]){
    reset();
    const bear=await h.add('Grizzly Bears','battlefield','p1');
    for(const n of ['Bonesplitter','Pacifism','Wild Growth','Lightning Bolt'])await h.add(n,'graveyard','p1');
    await h.jsa(`const c=await dbCard('Mantle of the Ancients');const p=addPerm(clone(c),'p1');p.attachedTo='${bear}';emit({type:'etb',uid:p.uid,player:'p1'});return 1`);
    const ids=h.js(`JSON.stringify(Z('p1','graveyard').map(e=>'Z:'+e.id))`);
    h.log('cibles légales :',h.js(`Z('p1','graveyard').filter(e=>legalAny('Z:'+e.id,S.pending[0].ab.target,S.pending[0].src,compute(S).X,S.pending[0].srcUid).ok).map(e=>e.card.name).join(', ')`));
    h.js(`S.pending[0].sel=${ids}.filter(u=>legalAny(u,S.pending[0].ab.target,S.pending[0].src,compute(S).X).ok);pushPending();0`);
    if(gone){h.js(`destroyPerm(S.perms.find(p=>p.card.name==='Mantle of the Ancients').uid,compute(S).X);0`);}
    drain();
    h.log(gone?'Mantle partie avant la résolution :':'résolution :',names(),'| cimetière :',gy());
    if(!gone)h.log('ours',h.js(`const o=compute(S).X.objs['${bear}'];o.p+'/'+o.t`));
  }
  // --- Mana Echoes
  reset();
  await h.add('Mana Echoes','battlefield','p1');
  for(const n of ['Llanowar Elves','Elvish Mystic','Grizzly Bears'])await h.add(n,'battlefield','p1');
  await h.add('Elvish Mystic','battlefield','p2');
  for(const [n,pl] of [['Fyndhorn Elves','p1'],['Fyndhorn Elves','p2'],['Ornithopter','p1'],['Woodland Changeling','p1']]){
    h.js(`S.pending=[];S.stack=[];for(const k in poolOf('p1'))delete poolOf('p1')[k];0`);
    const before=h.js(`JSON.stringify(poolOf('p1'))`);
    await h.jsa(`const c=await dbCard(${JSON.stringify(n)});const p=addPerm(clone(c),'${pl}');emit({type:'etb',uid:p.uid,player:'${pl}'});pushPending();return 1`);
    drain();
    h.log(n,pl,'réserve',before,'->',h.js(`JSON.stringify(poolOf('p1'))`));
  }
  // --- Magus
  reset();
  const mg=await h.add('Magus of the Unseen','battlefield','p1');
  for(let i=0;i<2;i++)await h.add('Island','battlefield','p1');
  const art=await h.add('Ornithopter','battlefield','p2');
  h.js(`S.perms.find(p=>p.uid==='${art}').tapped=true;S.perms.find(p=>p.uid==='${mg}').sick=false;openCheck(null,null,'ability','${mg}',0);pick.sel={0:['${art}']};render();0`);
  h.log('payable',h.js(`!!pick.valid`));h.js(`doStack();resolveTop();render();0`);
  const st=()=>h.js(`const p=S.perms.find(p=>p.uid==='${art}'),o=compute(S).X.objs['${art}'];o.controller+' engagé='+!!p.tapped+' célérité='+hasKw(o,'Haste')+' différées='+S.delayed.length`);
  h.log('après résolution :',st());
  h.js(`S.effects=S.effects.filter(e=>e.duration!=='eot');render();pushPending();0`);drain();
  h.log('fin du contrôle :',st());
  // --- Magewright's Stone
  reset();
  const ms=await h.add('Magewright\'s Stone','battlefield','p1');
  for(const n of ['Llanowar Elves','Prodigal Sorcerer','Grizzly Bears','Dryad Arbor','Heritage Druid'])await h.add(n,'battlefield','p1');
  h.log('cibles :',h.js(`const X=compute(S).X,f=S.perms.find(p=>p.uid==='${ms}').card.activations[0].target;Object.values(X.objs).filter(o=>match(o,f,X,{controller:'p1'})).map(o=>o.name).join(', ')`));
};
