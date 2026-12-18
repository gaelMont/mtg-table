// Bioshift (mêmes contrôleurs, marqueurs +1/+1 au choix) et Fate Transfer (tous les marqueurs)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];0`);
  const a=await h.add('Grizzly Bears','battlefield','p1');
  const b=await h.add('Runeclaw Bear','battlefield','p1');
  const c=await h.add('Hill Giant','battlefield','p2');
  h.js(`const p=S.perms.find(x=>x.uid==='${a}');p.counters['+1/+1']=3;p.counters.shield=1;0`);
  const ctr=u=>h.js(`JSON.stringify(Object.entries(S.perms.find(x=>x.uid==='${u}')?.counters||{}).filter(e=>e[1]>0).sort())`);
  const cast=(name,t1,t2)=>{h.js(`Z('p1','hand').length=0;0`);return h.add(name,'hand','p1').then(()=>h.js(`const e=Z('p1','hand').find(x=>x.card.name===${JSON.stringify(name)});S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:['${t1}','${t2}'],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();while(pick){const q=pick.qs[pick.i];answer(q.pickN?['2']:['0']);}0`));};
  await cast('Bioshift',a,b);
  h.log('Bioshift 2 sur 3 : source',await ctr(a),'; destination',await ctr(b));
  await cast('Fate Transfer',a,b);
  h.log('Fate Transfer : source',await ctr(a),'; destination',await ctr(b));
  h.log('statut :',await h.jsa(`return (await dbCard('Bioshift')).cov+' / '+(await dbCard('Fate Transfer')).cov`));
};
