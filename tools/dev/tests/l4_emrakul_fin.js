// Emrakul, the Promised End : coût réduit par type de carte dans ton cimetière ; à l'annonce, contrôle du prochain tour de l'adversaire puis tour supplémentaire pour lui (722.1, 500.7).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';S.phase='main1';S.ts={spells:{},cast:[]};S.turnControl=[];S.extraTurns=[];0`);
  const cost=async(n,pid='p1')=>{h.js(`pick=null;0`);const id=await h.add(n,'hand',pid);h.js(`openCheck(Z('${pid}','hand').find(x=>x.card.name===${JSON.stringify(n)}).card,'${pid}','cast',null,null,'${id}');0`);
    const r=h.js(`costOf(pick)`);h.js(`pick=null;Z('${pid}','hand').length=0;0`);return r;};
  h.log('cimetière vide :',await cost('Emrakul, the Promised End'));
  await h.add('Forest','graveyard','p1');await h.add('Grizzly Bears','graveyard','p1');await h.add('Lightning Bolt','graveyard','p1');await h.add('Lightning Bolt','graveyard','p2');await h.add('Wrath of God','graveyard','p2');
  h.log('Terrain, Créature, Éphémère chez toi (3 types) :',await cost('Emrakul, the Promised End'));
  h.js(`S.turnControl=[];S.extraTurns=[];0`);
  await h.add('Emrakul, the Promised End','hand','p1');
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Emrakul, the Promised End');takeCard(e.id);const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{...e,controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell||{},''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'p1',card:e.card,stackUid:uid});pushPending();0`);
  h.log('pile',h.js(`S.stack.map(t=>t.kind+':'+t.name).join(' | ')`));
  h.js(`resolveTop();0`);
  h.log('contrôle',h.js(`JSON.stringify((S.turnControl||[]).map(c=>[c.by,c.target,c.on,c.extraAfter]))`));
  const act=()=>h.js(`S.active+' (tour '+S.turn+') contrôlé par '+(((S.turnControl||[]).find(c=>c.on&&c.target===S.active)||{}).by||'personne')`);
  h.js(`S.stack=[];newTurn();0`);h.log('tour suivant :',act());
  h.js(`newTurn();0`);h.log('puis :',act(),'; contrôles restants',h.js(`(S.turnControl||[]).length`));
  h.js(`newTurn();0`);h.log('puis :',act());
};
