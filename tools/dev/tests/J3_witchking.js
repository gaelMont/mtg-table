// Witch-king of Angmar : chaque adversaire sacrifie une créature qui t'a infligé des blessures de combat ce tour-ci (701.21a, 510.2).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';S.combat=null;S.turn=5;for(const id of ['p3','p4'])if(!P_(id))S.players.push({id,name:'J'+id,life:40,zones:{hand:[],library:freshLib(),graveyard:[],exile:[]}});for(const p of S.players){p.life=40;p.zones.hand=[];}S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};0;S.active='p2';S.phase='attack';0`);
  await h.add('Witch-king of Angmar','battlefield','p1');
  const a=await h.add('Grizzly Bears','battlefield','p2');
  await h.add('Hill Giant','battlefield','p2');
  await h.add('Gray Ogre','battlefield','p3');
  h.js(`for(const p of S.perms)p.sick=false;atkSel={'${a}':'p1'};declareAttackers(true);0`);
  h.js(`pushPending();for(let i=0;i<5&&S.stack.length;i++)resolveTop();0`);
  h.js(`S.phase='block';blkSel={};declareBlockers(true);0`);
  h.js(`S.phase='damage';dealDamage(true);0`);
  h.js(`pushPending();for(let i=0;i<5&&S.stack.length&&!pick;i++)resolveTop();0`);
  h.log('choix',h.js(`pick?'oui':'non'`));
  h.log('restent',h.js(`S.perms.map(p=>compute(S).X.objs[p.uid].name).sort().join(', ')`));
  h.log('anneau',h.js(`String((S.emblems||[]).some(e=>e.ringOf==='p1'))`));
};
