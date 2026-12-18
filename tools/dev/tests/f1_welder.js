// Goblin Welder : si les deux cibles sont encore légales, ce joueur sacrifie l'artefact et rend la carte d'artefact de SON cimetière (608.2b, 115.3).
module.exports=async(W,h)=>{
  const bf=pid=>h.js(`S.perms.filter(q=>q.controller==='${pid}').map(q=>q.card.name).sort().join(',')`);
  const gy=pid=>h.js(`Z('${pid}','graveyard').map(e=>e.card.name).sort().join(',')`);
  const setup=async()=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.players.forEach(p=>{Z(p.id,'graveyard').length=0});0`);
    const w=await h.add('Goblin Welder','battlefield','p1');
    const sr=await h.add('Sol Ring','battlefield','p2');
    const ms=await h.add('Mind Stone','graveyard','p2');
    const mine=await h.add('Millikin','graveyard','p1');
    return {w,sr,ms,mine};
  };
  const act=(w,t1,t2)=>h.js(`const p=S.perms.find(x=>x.uid==='${w}');const e=p.card.activations[0];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:'Goblin Welder',text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf(e,''),targets:['${t1}'],targets2:['Z:${t2}']}],params:{},forced:false,thisAb:e});resolveTop();0`);
  const out=()=>h.log(' p2 champ :',bf('p2')||'rien','; cimetière p2 :',gy('p2')||'vide','; cimetière p1 :',gy('p1')||'vide');
  let o=await setup();
  h.log('A cibles valides');act(o.w,o.sr,o.ms);await out();
  o=await setup();
  h.log('B carte du cimetière d\'un autre joueur : refusée',h.js(`tcWhy({ctlOfParent:1},['Z:${o.mine}'],[],['${o.sr}'],compute(S).X)||'valide'`),'; bonne carte :',h.js(`tcWhy({ctlOfParent:1},['Z:${o.ms}'],[],['${o.sr}'],compute(S).X)||'valide'`));
  o=await setup();
  h.log('C la carte du cimetière a disparu : rien ne se passe');h.js(`takeCard('${o.ms}');0`);act(o.w,o.sr,o.ms);await out();
  o=await setup();
  h.log('D l\'artefact a disparu : rien ne se passe');h.js(`removePerm('${o.sr}','gy',compute(S).X);0`);act(o.w,o.sr,o.ms);await out();
};
