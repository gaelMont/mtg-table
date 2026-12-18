// Thunderstaff : tant qu'il est dégagé, 1 des blessures de combat infligées à vous par une créature est prévenue (615.1, 614.1a).
module.exports=async(W,h)=>{
  const life=()=>h.js(`P_('p1').life`);
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p2';S.phase='combat';P_('p1').life=20;P_('p2').life=20;0`);
  const ts=await h.add('Thunderstaff','battlefield','p1');
  const src=await h.add('Hill Giant','battlefield','p2');
  const dmg=(n,combat,s)=>{h.js(`{const X=compute(S).X;dmgBatch={};dealDmg(srcOfObj(X.objs['${s||src}']),'P:p1',${n},${combat},X);flushBatch(X);}0`);};
  dmg(3,true);h.log('3 blessures de combat, dégagé : PV',life());
  dmg(1,true);h.log('1 blessure de combat : PV',life());
  dmg(3,false);h.log('3 blessures hors combat : PV',life());
  h.js(`S.perms.find(x=>x.uid==='${ts}').tapped=true;0`);
  dmg(3,true);h.log('3 blessures de combat, engagé : PV',life());
  h.js(`S.perms.find(x=>x.uid==='${ts}').tapped=false;S._noPrevNow=true;0`);
  dmg(3,true);h.log('non préventibles, dégagé : PV',life());
};
