// Declaration in Stone : exil de la cible et des autres créatures de même nom ; un Indice par créature non-jeton exilée (701.16, 608.2h)
module.exports=async(W,h)=>{
  const cast=async(name,tg)=>{await h.add(name,'hand','p1');h.js(`const e=Z('p1','hand').find(x=>x.card.name===${JSON.stringify(name)});takeCard(e.id);S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:${JSON.stringify(tg||[])},targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);await h.sleep(50);};
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  const a=await h.add('Grizzly Bears','battlefield','p2');
  await h.add('Grizzly Bears','battlefield','p2');
  await h.add('Hill Giant','battlefield','p2');
  await h.jsa(`const c=clone(await dbCard('Grizzly Bears'));addPerm({...c,token:true},'p2',{enteredTurn:S.turn});return 1`);
  await h.add('Grizzly Bears','battlefield','p1');
  await cast('Declaration in Stone',[a]);
  const n=(nm,p)=>h.js(`S.perms.filter(q=>q.controller==='${p}'&&q.card.name==='${nm}').length`);
  h.log('Ours p2',n('Grizzly Bears','p2'),'Géant p2',n('Hill Giant','p2'),'Ours p1',n('Grizzly Bears','p1'));
  h.log('perms',h.js(`S.perms.map(q=>q.controller+':'+q.card.name).join(',')`));h.log('Indices p2 (2 non-jetons)',n('Clue','p2'),'p1',n('Clue','p1'));
};
