// Kynaios and Tiro of Meletis : pioche, chaque joueur peut poser un terrain de sa main, chaque adversaire qui n'en a pas posé pioche (608.2c)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='end';0`);
  const np=await h.js(`S.players.length`);
  const k=await h.add('Kynaios and Tiro of Meletis','battlefield','p1');
  const l1=await h.add('Forest','hand','p1');
  const l2=await h.add('Island','hand','p2');
  const l3=np>2?await h.add('Mountain','hand','p3'):null;
  const hand=p=>h.js(`Z('${p}','hand').length`);
  const bf=()=>h.js(`S.perms.filter(p=>p.card.types.includes('Land')).map(p=>p.controller+':'+p.card.name).sort().join(',')||'aucun'`);
  const base={};for(const p of ['p1','p2','p3'].slice(0,np))base[p]=await hand(p);
  // seul p1 pose un terrain : les adversaires qui refusent piochent
  h.js(`const g=S.perms.find(p=>p.uid==='${k}');S.pending.push({uid:'t'+(S.nextId++),srcUid:g.uid,controller:'p1',ab:g.card.abilities[0],ev:{type:'step',step:'end'},src:{controller:'p1',colors:['W'],types:['Creature'],name:g.card.name,uid:g.uid,kws:[]},sel:[]});pushPending();resolveTop(new Proxy({},{get:(t,key)=>{key=String(key);if(!key.startsWith('z:'))return undefined;const pid=key.split(':').pop();const e=Z(pid,'hand').find(x=>x.card.types.includes('Land'));return pid!=='p1'||!e?[]:[e.id];}}));0`);
  h.log('terrains',await bf());
  for(const p of ['p1','p2','p3'].slice(0,np))h.log('main de',p,(await hand(p))-base[p]);
};
