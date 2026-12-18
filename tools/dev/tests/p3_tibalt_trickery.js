// Tibalt's Trickery : contre, nombre au hasard (1 à 3), meule, exile jusqu'à une carte non-terrain de nom différent, lancement gratuit possible.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';Math.random=()=>0.5;0`);
  const bears=await h.add('Grizzly Bears','hand','p2');
  // bibliothèque de p2, dessus en premier : Mountain, Island (meulées, le hasard donne 2), Forest, Grizzly Bears (même nom), Giant Growth (trouvée), Swamp
  h.js(`Z('p2','library').length=0;0`);
  for(const n of ['Swamp','Giant Growth','Grizzly Bears','Forest','Island','Mountain'])await h.add(n,'library','p2');
  h.log('bibliothèque p2',h.js(`Z('p2','library').map(e=>e.card.name).join(',')`));
  h.js(`const e=Z('p2','hand').find(x=>x.card.name==='Grizzly Bears');takeCard(e.id);const c=e.card;S.stack.push({uid:'sb',kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p2',src:e,srcUid:null,perm:null,units:[],params:{},forced:false,thisAb:null});0`);
  await h.add("Tibalt's Trickery",'hand','p1');
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==="Tibalt's Trickery");takeCard(e.id);const c=e.card;S.stack.push({uid:'st',kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:['S:sb'],targets2:[]}],params:{},forced:false,thisAb:null});0`);
  h.js(`resolveTop();0`);
  h.log('pile',h.js(`S.stack.length`),'cimetière p2',h.js(`Z('p2','graveyard').map(e=>e.card.name).join(',')`));
  h.log('exil p2',h.js(`Z('p2','exile').map(e=>e.card.name+(e.freeCast?'*':'')).join(',')`));
  h.log('bibliothèque p2',h.js(`Z('p2','library').map(e=>e.card.name).sort().join(',')`));
};
