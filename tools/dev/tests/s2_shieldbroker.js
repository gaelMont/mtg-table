// Shield Broker : cible non commandant ; contrôle tant que la créature a un marqueur bouclier (611.2b, 122.1c).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const a=await h.add('Hill Giant','battlefield','p2'),cm=await h.add('Grizzly Bears','battlefield','p2'),src=await h.add('Hill Giant','battlefield','p1');
  h.js(`S.perms.find(p=>p.uid==='${cm}').card.isCommander=true;0`);
  const F="{types:['Creature'],controller:'opp',notCommander:1}";
  h.log('créature ordinaire ciblable',h.js(`legalAny('${a}',${F},{controller:'p1'},compute(S).X).ok`));
  h.log('commandant ciblable',h.js(`legalAny('${cm}',${F},{controller:'p1'},compute(S).X).ok`));
  const info=u=>h.js(`(q=>q.controller+' marqueurs bouclier='+(S.perms.find(p=>p.uid==='${u}').counters.shield||0))(compute(S).X.objs['${u}'])`);
  await h.jsa(`const c=await dbCard('Shield Broker');const p=addPerm(clone(c),'p1',{enteredTurn:S.turn});S.pending=[];S.stack=[];emit({type:'etb',uid:p.uid},compute(S).X);return 1`);
  h.js(`S.pending[0].sel=['${a}'];pushPending();0`);
  for(let g=0;g<4&&h.js(`S.stack.length`);g++){h.js(`resolveTop();0`);}
  h.log('après ETB :',await info(a));
  h.js(`{const X=compute(S).X;dmgBatch={};dealDmg(srcOfObj(X.objs['${src}']),'${a}',2,false,X);flushBatch(X);}0`);
  h.log('après blessures (marqueur retiré à la place, contrôle encore non revérifié) :',await info(a));
  h.js(`pushPending();0`);
  h.log('contrôle rendu :',await info(a));
};
