// Ride Down : détruit le bloqueur ciblé ; les créatures qu'il bloquait gagnent le piétinement, même après son départ (608.2h, 702.19).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library'])Z(p,z).length=0});0`);
  const a1=await h.add('Grizzly Bears','battlefield','p1');
  const a2=await h.add('Hill Giant','battlefield','p1');
  const a3=await h.add('Runeclaw Bear','battlefield','p1');
  const d1=await h.add('Serra Angel','battlefield','p2');
  const d2=await h.add('Air Elemental','battlefield','p2');
  await h.add('Ride Down','hand','p1');
  h.js(`S.active='p1';S.phase='block';ensureCombat();const C=S.combat;C.multiBlock??={};C.blockers??={};for(const a of ['${a1}','${a2}','${a3}'])C.attackers[a]='p2';C.blockers['${d1}']='${a1}';C.multiBlock['${d1}']=['${a1}','${a2}'];C.blockers['${d2}']='${a3}';0`);
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Ride Down');Z('p1','hand').splice(Z('p1','hand').indexOf(e),1);const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{...e,controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:['${d1}'],targets2:[]}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'p1',card:e.card,stackUid:uid});pushPending();resolveTop();0`);
  const tr=u=>h.js(`(()=>{const X=compute(S).X;const o=X.objs['${u}'];return o?(hasKw(o,'Trample')?'piétinement':'sans piétinement'):'absente'})()`);
  h.log('bloqueur détruit',tr(d1));
  h.log('bloquée par lui (1)',tr(a1));
  h.log('bloquée par lui (2)',tr(a2));
  h.log('bloquée par un autre',tr(a3));
  h.log('autre bloqueur',tr(d2));
};
