// Ephara : « à chaque entretien, si une autre créature est arrivée sous ton contrôle au tour précédent, pioche » (ruling 2014-02-01).
module.exports=async(W,h)=>{
  let ans=null;const run=()=>{h.js(`pushPending();render();0`);for(let i=0;i<20&&(h.js(`S.stack.length`)||h.js(`!!pick`));i++){if(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);let v=q.opts?q.opts[0][0]:(q.a?q.a[0][0]:'yes');if(ans&&q.key.startsWith('su:'))v=ans;if(q.key.startsWith('su:'))h.log('  question :',q.q);h.js(`answer(${JSON.stringify(q.pickN?[v]:v)})`);}else h.js(`resolveTop();render();0`);}};
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};for(const p of S.players)Z(p.id,'hand').length=0;0`);
  for(const p of ['p1','p2','p3','p4'])for(let i=0;i<6;i++)await h.add('Plains','library',p);
  const enter=async(n,p)=>{const c=await h.add(n,'hand',p);return h.js(`const c=takeCard('${c}');cardToBattlefield(c.e,'${p}');render();pushPending();0`);};
  const hand=()=>h.js(`Z('p1','hand').length`);
  const upkeep=(who)=>{h.js(`S.pending=[];S.stack=[];emit({type:'step',step:'upkeep',player:'${who}'});0`);run();};
  const next=()=>{h.js(`newTurn();pick=null;S.pending=[];S.stack=[];0`);};
  await enter('Ephara, God of the Polis','p1');
  next();let n=hand();upkeep('p2');h.log('A seule Ephara au tour précédent :',hand()-n);
  await enter('Grizzly Bears','p1');await enter('Grizzly Bears','p1');
  n=hand();upkeep('p2');h.log('B pendant le même tour :',hand()-n);
  next();h.js(`S.perms=S.perms.filter(p=>p.card.name!=='Grizzly Bears');0`);n=hand();upkeep('p3');h.log('C tour suivant, deux créatures parties :',hand()-n);
  next();n=hand();upkeep('p4');h.log('D deux tours plus tard :',hand()-n);
  await enter('Grizzly Bears','p2');await enter('Sol Ring','p1');
  next();n=hand();upkeep('p1');h.log('E créature adverse et non-créature :',hand()-n);
};
