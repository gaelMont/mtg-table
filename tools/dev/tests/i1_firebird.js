// Skarrgan Firebird : retour du cimetière en main seulement si un adversaire a subi des blessures ce tour-ci (602.5b)
module.exports=async(W,h)=>{
  await h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';S.ts.dmgPl={};S.players.forEach(p=>{Z(p.id,'hand').length=0;Z(p.id,'graveyard').length=0});0`);
  for(let i=0;i<3;i++)await h.add('Mountain','battlefield','p1');
  const id=await h.add('Skarrgan Firebird','graveyard','p1');
  const chk=()=>h.js(`(()=>{const l=locate('${id}');return openCheck(l.e.card,'p1','zact',null,0,'${id}')?'ok':'?'})()`).catch(()=>'?');
  const can=()=>h.js(`(()=>{const l=locate('${id}');const c=l.e.card;const a=(c.zoneActs||[])[0];return cond(a.cond,compute(S).X,{src:'Z:${id}',controller:'p1'})})()`);
  h.log('sans blessure :',await can());
  await h.js(`S.ts.dmgPl.p2=true;0`);
  h.log('adversaire blessé :',await can());
  await h.js(`S.ts.dmgPl={p1:true};0`);
  h.log('seul moi blessé :',await can());
};
