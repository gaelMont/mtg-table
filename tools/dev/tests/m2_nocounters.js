// Damning Verdict : détruit les créatures sans aucun marqueur (122, 701.8)
module.exports=async(W,h)=>{
  const a=await h.add('Grizzly Bears','battlefield','p2');
  const b=await h.add('Serra Angel','battlefield','p2');
  await h.add('Hill Giant','battlefield','p1');
  h.js(`S.perms.find(p=>p.uid==='${b}').counters['+1/+1']=1;0`);
  const names=()=>h.js(`Object.values(compute(S).X.objs).filter(o=>(o.types||[]).includes('Creature')).map(o=>o.name).sort().join(',')`);
  h.log('avant',await names());
  await h.add('Damning Verdict','hand','p1');
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Damning Verdict');takeCard(e.id);S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);
  h.log('après : seule la créature avec marqueur survit',await names());
};
