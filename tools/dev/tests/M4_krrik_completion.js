// Complétion : seuls les symboles phyrexians payés en PV comptent, pas les {B} payés en PV grâce à K'rrik (702.150a)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';P_('p1').life=40;0`);
  await h.jsa(`addPerm(await dbCard("K'rrik, Son of Yawgmoth"),'p1');render();return 1`);
  const pay=cost=>h.js(`(()=>{const r=payable('p1','${cost}',0,compute(S).X,'','',[]);return r.ok?r.life+' PV, dont phyrexian '+(r.phyN||0):'impossible'})()`);
  h.log('{B}',pay('{B}'));
  h.log('{G/P}{B}',pay('{G/P}{B}'));
  await h.add('Swamp','battlefield','p1');
  h.log('un Swamp, {B}{B/P}',pay('{B}{B/P}'));
};
