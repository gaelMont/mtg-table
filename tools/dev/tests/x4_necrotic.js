// Necrotic Wound : -X/-X (X = créatures dans mon cimetière), exil à la place de mourir ce tour-ci (614.6).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  await h.add('Grizzly Bears','graveyard','p1');await h.add('Llanowar Elves','graveyard','p1');await h.add('Giant Growth','graveyard','p1');
  const t=await h.add('Hill Giant','battlefield','p2');
  await h.add('Necrotic Wound','hand','p1');
  h.log('couverture', await h.jsa(`return (await dbCard('Necrotic Wound')).cov`));
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Necrotic Wound');takeCard(e.id);const c=e.card;S.stack.push({uid:'sn',kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:['${t}'],targets2:[]}],params:{},forced:false,thisAb:null});0`);
  h.js(`resolveTop({});0`);
  h.js(`while(pick){pick=null;resolveTop({});}0`);
  const st=()=>h.js(`(()=>{const o=compute(S).X.objs['${t}'];return o?o.p+'/'+o.t:'absent'})()`);
  h.log('Hill Giant (3/3) après -2/-2', await st());
  // un 3e créature au cimetière : X = 3 ; Hill Giant meurt, doit être exilé
  await h.add('Hill Giant','graveyard','p1');
  await h.add('Necrotic Wound','hand','p1');
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Necrotic Wound');takeCard(e.id);const c=e.card;S.stack.push({uid:'sn2',kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:['${t}'],targets2:[]}],params:{},forced:false,thisAb:null});0`);
  h.js(`resolveTop({});while(pick){pick=null;resolveTop({});}try{checkSBA&&0}catch(e){}0`);
  h.js(`try{applySBA()}catch(e){checkLosses(compute(S).X)}0`);
  h.log('sur le champ', await st());
  h.log('cimetière p2', await h.js(`Z('p2','graveyard').map(e=>e.card.name).join(',')||'vide'`));
  h.log('exil p2', await h.js(`Z('p2','exile').map(e=>e.card.name).join(',')||'vide'`));
};
