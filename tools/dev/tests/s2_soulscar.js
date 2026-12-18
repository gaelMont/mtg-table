// Soul-Scar Mage : blessures non de combat d'une source que tu contrôles à une créature adverse deviennent des marqueurs -1/-1 (614.1, 616.1).
module.exports=async(W,h)=>{
  const dmg=(src,tgt,n,c)=>{h.js(`{const X=compute(S).X;dmgBatch={};dealDmg(srcOfObj(X.objs['${src}']),'${tgt}',${n},${c?'true':'false'},X);flushBatch(X);}0`);};
  const st=u=>h.js(`(q=>q?('dmg='+(q.damage||0)+' m1='+(q.counters['-1/-1']||0)):'absente')(S.perms.find(q=>q.uid==='${u}'))`);
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';P_('p1').life=20;P_('p2').life=20;0`);
  const src=await h.add('Hill Giant','battlefield','p1'),mine=await h.add('Hill Giant','battlefield','p1');
  const opp=await h.add('Hill Giant','battlefield','p2'),opp2=await h.add('Hill Giant','battlefield','p2');
  await h.add('Soul-Scar Mage','battlefield','p1');
  dmg(src,opp,2,false);h.log('non combat 2 vers créature adverse :',await st(opp));
  dmg(src,opp2,1,true);h.log('combat 1 vers créature adverse :',await st(opp2));
  dmg(src,mine,2,false);h.log('non combat vers sa créature :',await st(mine));
  dmg(src,'P:p2',2,false);h.log('non combat vers joueur adverse : PV',h.js(`P_('p2').life`));
  dmg(opp2,opp,1,false);h.log('source adverse vers sa créature :',await st(opp));
  dmg(src,opp,1,false);h.log('3e marqueur : créature',await st(opp));
};
