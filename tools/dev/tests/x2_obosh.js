// Obosh : une source de valeur de mana impaire que tu contrôles inflige le double de blessures (614.1a)
module.exports=async(W,h)=>{
  const life=p=>h.js(`P_('${p}').life`);
  const dmg=(src,tgt,n)=>{h.js(`{const X=compute(S).X;dmgBatch={};dealDmg(srcOfObj(X.objs['${src}']),'${tgt}',${n},false,X);flushBatch(X);}0`);};
  const dm=u=>h.js(`(S.perms.find(q=>q.uid==='${u}')||{}).damage||0`);
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';P_('p1').life=20;P_('p2').life=20;0`);
  const odd=await h.add('Llanowar Elves','battlefield','p1'),even=await h.add('Grizzly Bears','battlefield','p1');
  const opp=await h.add('Llanowar Elves','battlefield','p2');
  dmg(odd,'P:p2',2);h.log('sans Obosh, VM 1 : PV p2',life('p2'));
  await h.add('Obosh, the Preypiercer','battlefield','p1');
  h.js(`P_('p2').life=20;0`);
  dmg(odd,'P:p2',2);h.log('VM impaire vers joueur : PV p2',life('p2'));
  h.js(`P_('p2').life=20;0`);dmg(even,'P:p2',2);h.log('VM paire : PV p2',life('p2'));
  dmg(odd,opp,1);h.log('VM impaire vers permanent : dégâts',dm(opp));
  dmg(opp,'P:p1',2);h.log('source adverse impaire : PV p1',life('p1'));
  dmg(odd,'P:p1',2);h.log('sa propre source vers soi : PV p1',life('p1'));
};
