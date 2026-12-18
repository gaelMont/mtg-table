// World at War : combat et phase principale supplémentaires après la 2e principale, dégagement des attaquants au début de ce combat, rebond (500.8, 702.88)
module.exports=async(W,h)=>{
  const gb=await h.add('Grizzly Bears','battlefield','p1');
  const hg=await h.add('Hill Giant','battlefield','p1');
  await h.add('World at War','hand','p1');
  h.js(`S.active='p1';S.phase='main1';S.stack=[];S.pending=[];S.addPh=[];S.ts.attackedU=['${gb}'];for(const u of ['${gb}','${hg}'])S.perms.find(p=>p.uid===u).tapped=true;0`);
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='World at War');const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null,fromHand:true});emit({type:'cast',player:'p1',card:e.card,stackUid:uid});pushPending();resolveTop();0`);
  h.log('phases ajoutées',h.js(`(S.addPh||[]).length`),'; après',h.js(`(S.addPh||[]).map(x=>x.after).join(',')`),'; étapes',h.js(`(S.addPh||[]).map(x=>x.steps.join('>')).join(',')`));
  h.log('exil (rebond)',h.js(`Z('p1','exile').filter(e=>e.card.name==='World at War'&&e.rebound).length`));
  h.js(`S.phase='main2';S.stack=[];S.pending=[];nextStep(true);0`);
  h.log('étape',h.js(`S.phase`));
  h.js(`nextStep(true);0`);
  h.log('début du combat ajouté, étape',h.js(`S.phase`),'; en attente',h.js(`S.pending.length`));
  for(let g=0;g<6&&(h.js(`S.pending.length`)||h.js(`S.stack.length`));g++){h.js(`pushPending();0`);h.js(`resolveTop();0`);}
  const t=u=>h.js(`S.perms.find(p=>p.uid==='${u}').tapped?'engagé':'dégagé'`);
  h.log('Grizzly Bears (a attaqué)',t(gb),'; Hill Giant (n\'a pas attaqué)',t(hg));
};
