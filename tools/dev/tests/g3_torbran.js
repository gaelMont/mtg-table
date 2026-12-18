// Torbran : une source rouge sous ton contrôle inflige 2 blessures de plus à un adversaire ou à un permanent d'un adversaire (614.1a).
module.exports=async(W,h)=>{
  const life=p=>h.js(`P_('${p}').life`);
  const dmg=(src,tgt,n)=>{h.js(`{const X=compute(S).X;dmgBatch={};dealDmg(srcOfObj(X.objs['${src}']),'${tgt}',${n},false,X);flushBatch(X);}0`);};
  const dm=u=>h.js(`(S.perms.find(q=>q.uid==='${u}')||{}).damage||0`);
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';P_('p1').life=20;P_('p2').life=20;0`);
  const red=await h.add('Hill Giant','battlefield','p1'),grn=await h.add('Grizzly Bears','battlefield','p1'),mine=await h.add('Hill Giant','battlefield','p1');
  const opp=await h.add('Hill Giant','battlefield','p2');
  h.log('sans Torbran : PV p2',(dmg(red,'P:p2',2),life('p2')));
  await h.add('Torbran, Thane of Red Fell','battlefield','p1');
  h.js(`P_('p2').life=20;0`);
  dmg(red,'P:p2',2);h.log('source rouge vers adversaire : PV p2',life('p2'));
  h.js(`P_('p2').life=20;0`);dmg(grn,'P:p2',2);h.log('source verte : PV p2',life('p2'));
  dmg(red,'P:p1',2);h.log('source rouge vers soi : PV p1',life('p1'));
  dmg(red,opp,1);h.log('source rouge vers créature adverse : dégâts',dm(opp));
  dmg(red,mine,1);h.log('source rouge vers sa créature : dégâts',dm(mine));
  h.js(`P_('p1').life=20;0`);dmg(opp,'P:p1',2);h.log('source rouge adverse vers moi : PV p1',life('p1'));
};
