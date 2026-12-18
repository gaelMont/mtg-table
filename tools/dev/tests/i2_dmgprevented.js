// Selfless Squire : les blessures prévenues à son contrôleur donnent autant de marqueurs +1/+1 (615).
module.exports=async(W,h)=>{
  const life=p=>h.js(`P_('${p}').life`);
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';P_('p1').life=20;P_('p2').life=20;0`);
  const src=await h.add('Hill Giant','battlefield','p2');
  const sq=await h.jsa(`const c=clone(await dbCard('Selfless Squire'));const p=cardToBattlefield({card:c,owner:'p1'},'p1');render();return 1`);
  const drain=()=>{h.js(`pushPending();0`);let g=0;while(h.js(`S.stack.length`)&&g++<9)h.js(`resolveTop();0`);};
  drain();
  const dmg=n=>{h.js(`{const X=compute(S).X;dmgBatch={};dealDmg(srcOfObj(X.objs['${src}']),'P:p1',${n},false,X);flushBatch(X);}0`);drain();};
  const ctr=()=>h.js(`(S.perms.find(q=>q.card.name==='Selfless Squire').counters['+1/+1']||0)`);
  dmg(3);
  h.log('3 blessures prévenues : PV',life('p1'),'marqueurs',ctr());
  dmg(2);
  h.log('2 de plus : PV',life('p1'),'marqueurs',ctr());
  h.js(`{const X=compute(S).X;dmgBatch={};dealDmg(srcOfObj(X.objs['${src}']),'P:p2',4,false,X);flushBatch(X);}0`);drain();
  h.log('blessures à l\'adversaire : PV p2',life('p2'),'marqueurs',ctr());
};
