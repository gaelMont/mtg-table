// Reverse Polarity : gagne le double des blessures subies ce tour-ci par la faute d'artefacts seulement (120.3a, 119.1).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library'])Z(p,z).length=0});S.players.find(p=>p.id==='p1').life=20;0`);
  const art=await h.add('Juggernaut','battlefield','p2');
  const cre=await h.add('Grizzly Bears','battlefield','p2');
  const dmg=(u,n)=>h.js(`{const X=compute(S).X;dmgBatch={};dealDmg(srcOfObj(X.objs['${u}']),'P:p1',${n},false,X);flushBatch(X);}0`);
  await dmg(art,3);await dmg(cre,4);await dmg(art,1);
  h.log('PV après 4 blessures d\'artefact et 4 de créature :',h.js(`S.players.find(p=>p.id==='p1').life`));
  await h.add('Reverse Polarity','hand','p1');
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Reverse Polarity');Z('p1','hand').splice(Z('p1','hand').indexOf(e),1);const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{...e,controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'p1',card:e.card,stackUid:uid});pushPending();resolveTop();0`);
  h.log('PV après Reverse Polarity (8 gagnés) :',h.js(`S.players.find(p=>p.id==='p1').life`));
};
