// Test of Faith : prévention des 3 prochaines blessures, un marqueur +1/+1 par blessure prévenue (615.7)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';P_('p1').life=20;P_('p2').life=20;0`);
  const src=await h.add('Hill Giant','battlefield','p2');
  const bear=await h.add('Grizzly Bears','battlefield','p1');
  const drain=()=>h.js(`let g=0;while((S.pending.length||S.stack.length)&&g++<9){if(S.pending.length)pushPending();else resolveTop();}0`);
  await h.add('Test of Faith','hand','p1');
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Test of Faith');const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:['${bear}'],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);
  const st=()=>h.js(`(()=>{const p=S.perms.find(q=>q.uid==='${bear}');return 'dégâts '+p.damage+' marqueurs '+(p.counters['+1/+1']||0)})()`);
  const dmg=n=>{h.js(`{const X=compute(S).X;dmgBatch={};dealDmg(srcOfObj(X.objs['${src}']),'${bear}',${n},false,X);flushBatch(X);}0`);drain();};
  dmg(2);h.log('2 blessures :',await st());
  dmg(2);h.log('2 de plus (1 prévenue, 1 subie) :',await st());
  dmg(2);h.log('2 de plus (bouclier épuisé) :',await st());
};
