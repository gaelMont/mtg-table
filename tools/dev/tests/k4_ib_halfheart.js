// Ib Halfheart : un autre Gobelin du contrôleur devient bloqué : sacrifié, il inflige 4 blessures à chaque créature qui le bloque
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='attack';0`);
  const ib=await h.add('Ib Halfheart, Goblin Tactician','battlefield','p1');
  const gob=await h.add('Mogg Fanatic','battlefield','p1');
  const bear=await h.add('Grizzly Bears','battlefield','p1');
  const w1=await h.add('Hill Giant','battlefield','p2');
  const w2=await h.add('Wall of Omens','battlefield','p2');
  const run=()=>h.js(`let g=0;while((S.pending.length||S.stack.length)&&g++<12){if(S.pending.length)pushPending();else resolveTop();}0`);
  const st=()=>h.js(`'p1: '+S.perms.filter(p=>p.controller==='p1').map(p=>p.card.name).sort().join(',')+' | p2: '+S.perms.filter(p=>p.controller==='p2').map(p=>p.card.name+'('+(p.damage||0)+')').sort().join(',')+' | cimetière p1: '+Z('p1','graveyard').map(e=>e.card.name).sort().join(',')`);
  const blk=(att,bls)=>{h.js(`S.combat=null;ensureCombat();for(const u of ${JSON.stringify(att)}){const p=S.perms.find(x=>x.uid===u);p.summoning=false;p.enteredTurn=-9;S.combat.attackers[u]='p2';}blkSel=${JSON.stringify(bls)};blkSel2={};S.phase='block';R.X=compute(S).X;declareBlockers(true);0`);run();};
  blk([bear],{[w1]:bear});h.log('Grizzly (pas un Gobelin) bloqué',await st());
  blk([gob],{[w1]:gob,[w2]:gob});h.log('Mogg Fanatic bloqué par deux créatures',await st());
  blk([ib],{[w1]:ib});h.log('Ib lui-même bloqué (pas un autre Gobelin)',await st());
};
