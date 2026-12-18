// Wake to Slaughter : l'adversaire choisit une des deux cartes ciblées (main), l'autre revient sous ton contrôle avec célérité, exilée à la prochaine étape de fin (608.2d, 603.7)
module.exports=async(W,h)=>{
  const run=async(two,pickName)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];pick=null;S.active='p1';S.phase='main1';for(const q of ['p1','p2'])for(const z of ['hand','graveyard'])for(const e of Z(q,z).slice())takeCard(e.id);0`);
    const a=await h.add('Grizzly Bears','graveyard','p1');const b=two?await h.add('Serra Angel','graveyard','p1'):null;
    await h.add('Wake to Slaughter','hand','p1');
    const tg=[a,b].filter(Boolean).map(x=>`'Z:${x}'`).join(',');
    h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Wake to Slaughter');takeCard(e.id);S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{name:e.card.name,controller:'p1',types:e.card.types,isSpell:1,colors:e.card.colors},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[${tg}],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);
    if(h.js(`pick&&pick.mode==='choice'?1:0`)){const id=pickName==='Grizzly Bears'?a:b;h.js(`const q=pick.qs[0];const AA={...pick.A,[q.key]:['${id}']};const d=pick.done;pick=null;d(AA);0`);}
    h.log(two?`deux cartes, l'adversaire prend ${pickName}`:'une seule carte','| main p1 :',h.js(`Z('p1','hand').map(e=>e.card.name).join(',')`),'| champ :',h.js(`S.perms.map(p=>p.card.name+(hasKw(compute(S).X.objs[p.uid],'Haste')?'+célérité':'')+'/'+compute(S).X.objs[p.uid].controller).join(',')`),'| différé :',h.js(`S.delayed.length`));
  };
  await run(true,'Grizzly Bears');await run(true,'Serra Angel');await run(false,'Grizzly Bears');
};
