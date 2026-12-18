// Kalamax : copie du premier instantané s'il est engagé, marqueur à chaque copie d'un instantané (603.4, 707.10)
module.exports=async(W,h)=>{
  const k=await h.add('Kalamax, the Stormsire','battlefield','p1');
  for(let i=0;i<3;i++)await h.add('Lightning Bolt','hand','p1');
  const cast=()=>h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Lightning Bolt');takeCard(e.id);const c=e.card;const uid='s'+(S.nextId++);S.ts.spells??={};S.ts.spells.p1=(S.ts.spells.p1||0)+1;(S.ts.castL??={}).p1??=[];S.ts.castL.p1.push({name:c.name,types:c.types,sub:[],super:[],colors:c.colors||[],mv:c.mv||0});S.stack.push({uid,kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:['P:p2'],targets2:[]}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'p1',card:c,stackUid:uid,manaSpent:1,spellMv:1,fromZone:'hand'});0`);
  const st=()=>h.js(`'pile '+S.stack.map(x=>x.name).join(',')+' ; marqueurs '+(S.perms.find(p=>p.card.name==='Kalamax, the Stormsire').counters['+1/+1']||0)`);
  cast();h.js(`pushPending();0`);
  h.log('dégagé',await st());
  h.js(`S.stack.length=0;S.pending=[];S.ts.castL={};S.ts.spells={};S.perms.find(p=>p.card.name==='Kalamax, the Stormsire').tapped=true;0`);
  cast();h.js(`pushPending();0`);
  h.log('engagé, déclencheur posé',await st());
  h.js(`resolveTop({});pick=null;0`);h.js(`pushPending();0`);
  h.log('après copie',await st());
  h.js(`resolveTop({});pick=null;0`);
  h.log('après compteur',await st());
  // deuxième instantané du tour : pas de copie (nth=1)
  cast();h.js(`pushPending();0`);
  h.log('2e instantané',await st());
};
