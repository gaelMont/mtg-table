// Jaya, Venerated Firemage : une AUTRE source rouge que tu contrôles inflige 1 blessure de plus (614.1a) ; Jaya elle-même n'est pas concernée.
module.exports=async(W,h)=>{
  const life=p=>h.js(`P_('${p}').life`);
  const dmg=(src,tgt,n)=>{h.js(`{const X=compute(S).X;dmgBatch={};dealDmg(srcOfObj(X.objs['${src}']),'${tgt}',${n},false,X);flushBatch(X);}0`);};
  const dm=u=>h.js(`(S.perms.find(q=>q.uid==='${u}')||{}).damage||0`);
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';P_('p1').life=20;P_('p2').life=20;0`);
  const red=await h.add('Hill Giant','battlefield','p1'),grn=await h.add('Grizzly Bears','battlefield','p1'),opp=await h.add('Hill Giant','battlefield','p2');
  const jaya=await h.add('Jaya, Venerated Firemage','battlefield','p1');
  dmg(red,'P:p2',2);h.log('autre source rouge vers joueur : PV p2',life('p2'));
  h.js(`P_('p2').life=20;0`);dmg(grn,'P:p2',2);h.log('source verte : PV p2',life('p2'));
  h.js(`P_('p2').life=20;0`);dmg(jaya,'P:p2',2);h.log('Jaya elle-même : PV p2',life('p2'));
  dmg(red,opp,1);h.log('source rouge vers créature : dégâts',dm(opp));
  h.js(`P_('p1').life=20;0`);dmg(opp,'P:p1',2);h.log('source rouge adverse : PV p1',life('p1'));
  h.js(`P_('p1').life=20;0`);dmg(red,'P:p1',2);h.log('source rouge vers soi : PV p1',life('p1'));
  h.js(`S.perms=S.perms.filter(p=>p.uid!=='${jaya}');P_('p2').life=20;0`);
  const hel=await h.add('Embermaw Hellion','battlefield','p1');
  dmg(hel,'P:p2',2);h.log('Embermaw Hellion elle-même : PV p2',life('p2'));
  h.js(`P_('p2').life=20;0`);dmg(red,'P:p2',2);h.log('Embermaw : autre source rouge : PV p2',life('p2'));
};
