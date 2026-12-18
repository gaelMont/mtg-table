// Foe-Razer Regent : chaque créature qu'on contrôle qui se bat reçoit deux marqueurs +1/+1 au prochain début de l'étape de fin (701.14, 603.7)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.effects=[];S.active='p1';S.phase='main1';0`);
  const reg=await h.add('Foe-Razer Regent','battlefield','p1');
  const ours=await h.add('Hill Giant','battlefield','p1');
  const theirs=await h.add('Runeclaw Bear','battlefield','p2');
  h.js(`S.pending=[];S.stack=[];S.delayed=[];0`);
  const info=u=>h.js(`(()=>{const o=compute(S).X.objs['${u}'];return o?o.p+'/'+o.t:'absent'})()`);
  h.log('avant : Régent',await info(reg),'allié',await info(ours),'adverse',await info(theirs));
  await h.jsa(`const c=clone(await dbCard('Prey Upon'));S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',srcUid:null,src:{uid:'x',name:c.name,controller:'p1',colors:c.colors,types:c.types,sub:[],super:[],kws:[]},perm:null,units:[{...unitOf(c.spell,''),targets:['${ours}'],targets2:['${theirs}']}],params:{}});resolveTop();return 0`);
  h.js(`pushPending();0`);
  h.log('après le combat : pile',h.js(`S.stack.length`),'allié',await info(ours),'adverse',await info(theirs));
  h.js(`render();applySBA();0`);for(let i=0;i<4&&h.js(`S.stack.length`);i++)h.js(`resolveTop();0`);
  h.log('délayés',h.js(`S.delayed.length`));
  h.js(`S.active='p1';enterStep('end');pushPending();0`);
  for(let i=0;i<4&&h.js(`S.stack.length`);i++)h.js(`resolveTop();0`);
  h.log('fin de tour : allié',await info(ours),'Régent',await info(reg),'adverse',await info(theirs),'délayés',h.js(`S.delayed.length`));
};
