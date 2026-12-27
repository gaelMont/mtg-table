// Yenna : cible sans homonyme chez toi, jeton non légendaire ; jeton Aura attaché sans cibler (303.4f) puis dégagement et regard 2.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.effects=[];S.active='p1';S.phase='main1';S.players.forEach(p=>{for(const z of ['hand','graveyard','library'])Z(p.id,z).length=0})`);
  for(const n of ['Island','Island','Island'])await h.add(n,'library');
  const y=await h.add('Yenna, Redtooth Regent');const bear=await h.add('Grizzly Bears');
  const an=await h.add('Glorious Anthem');const au=await h.jsa(`const c=await dbCard('Rancor');const p=addPerm(clone(c),'p1',{attachedTo:'${bear}'});render();return p.uid;`);const d1=await h.add('Honor of the Pure');await h.add('Honor of the Pure');

  const legal=u=>h.js(`match(compute(S).X.objs['${u}'],S.perms.find(p=>p.uid==='${y}').card.activations[0].target,compute(S).X,{controller:'p1',src:'${y}'})`);
  h.log('cibles : anthem',legal(an),'rancor',legal(au),'honden en double',legal(d1),'ours',legal(bear));
  const run=(u,host)=>h.js(`(()=>{const p=S.perms.find(p=>p.uid==='${y}');p.tapped=true;const so={uid:'s'+(S.nextId++),kind:'ability',name:p.card.name,controller:'p1',src:p.card,srcUid:p.uid};const h_='${host||''}';const A=h_?new Proxy({},{get:(t,k)=>String(k).startsWith('au:')?[h_]:undefined}):{};const acts=p.card.activations[0].actions;try{return runActions(acts,so,compute(S).X,['${u}'],A,'t').join(' / ')}catch(e){return 'question : '+JSON.stringify(e.q?.q||e.message||e)}})()`);
  h.log(run(an));
  h.log('anthems',h.js(`S.perms.filter(p=>p.card.name==='Glorious Anthem').length`),'Yenna engagée',h.js(`S.perms.find(p=>p.uid==='${y}').tapped`),'anthem encore cible',legal(an));
  h.log(run(au));
  h.log(run(au,y));h.js(`render()`);
  h.log('auras',h.js(`JSON.stringify(S.perms.filter(p=>p.card.name==='Rancor').map(p=>[!!p.card.token,p.attachedTo===undefined?'':(p.attachedTo==='${bear}'?'ours':'Yenna')]))`),'Yenna engagée',h.js(`S.perms.find(p=>p.uid==='${y}').tapped`),h.js(`pick?pick.mode:''`));
};
