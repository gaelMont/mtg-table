// Nine Lives : blessures prévenues + marqueur incarnation par événement, exil à 9, défaite en quittant le champ de bataille.
module.exports=async(W,h)=>{
  const life=p=>h.js(`P_('${p}').life`),lost=p=>h.js(`!!P_('${p}').lost`);
  const dmg=(src,n)=>{h.js(`{const X=compute(S).X;dmgBatch={};dealDmg(srcOfObj(X.objs['${src}']),'P:p1',${n},false,X);flushBatch(X);}0`);};
  const inc=u=>h.js(`(S.perms.find(q=>q.uid==='${u}')||{counters:{}}).counters.incarnation||0`);
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';P_('p1').life=20;P_('p2').life=20;for(const q of S.players)q.lost=false;0`);
  const nl=await h.add('Nine Lives','battlefield','p1');
  const src=await h.add('Hill Giant','battlefield','p2');
  dmg(src,3);h.js(`pushPending();0`);
  h.log('3 blessures : PV',life('p1'),'marqueurs',inc(nl));
  dmg(src,5);h.js(`pushPending();0`);
  h.log('5 blessures : PV',life('p1'),'marqueurs',inc(nl));
  h.js(`{const X=compute(S).X;dmgBatch={};dealDmg(srcOfObj(X.objs['${src}']),'P:p2',2,false,X);flushBatch(X);}0`);
  h.log('blessures à l\'adversaire : PV p2',life('p2'),'marqueurs',inc(nl));
  for(let i=0;i<6;i++){dmg(src,1);h.js(`pushPending();0`);}
  h.log('8 marqueurs : en jeu',h.js(`S.perms.some(q=>q.uid==='${nl}')`),'marqueurs',inc(nl));
  dmg(src,1);h.js(`applySBA();pushPending();0`);
  for(let i=0;i<4;i++){h.js(`if(S.stack.length&&!pick)resolveTop();pushPending();applySBA();0`);}
  h.log('9e marqueur : en jeu',h.js(`S.perms.some(q=>q.uid==='${nl}')`),'PV',life('p1'),'perdu',lost('p1'));
};
