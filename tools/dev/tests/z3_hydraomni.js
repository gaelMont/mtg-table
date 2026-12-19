// Hydra Omnivore : dégâts de combat à un adversaire, autant de blessures à chaque autre adversaire (603.2, 120.3).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='attack';S.combat=null;S.turn=5;for(const id of ['p3','p4'])if(!P_(id))S.players.push({id,name:'J'+id,life:40,zones:{hand:[],library:freshLib(),graveyard:[],exile:[]}});for(const p of S.players)p.life=40;0`);
  const k=await h.add('Hydra Omnivore','battlefield','p1');
  h.js(`for(const p of S.perms)p.sick=false;atkSel={'${k}':'p2'};declareAttackers(true);0`);
  h.js(`pushPending();for(let i=0;i<5&&S.stack.length;i++)resolveTop();0`);
  h.js(`S.phase='block';blkSel={};declareBlockers(true);0`);
  h.js(`S.phase='damage';dealDamage(true);0`);
  h.js(`pushPending();for(let i=0;i<5&&S.stack.length;i++)resolveTop();0`);
  h.log('vies p1..p4 :',h.js(`S.players.map(p=>p.id+'='+p.life).join(' ')`));
};
