// Jared Carthalion : monarque interdit ce tour (101.2), blessures remplacées par des marqueurs +1/+1 tant qu'on est monarque.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';S.turn=5;S.monarch=null;S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};0`);
  const c=await h.add('Jared Carthalion, True Heir','hand','p1');
  h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${c}').card,'p1','cast',null,null,'${c}');pick.force=true;pick.valid=false;doStack();resolveTop();pushPending();0`);
  h.js(`if(pick){const p_=pick;if(p_.mode==='choice'){p_.A[p_.qs[0].key]=['P:p2'];pick=null;p_.done(p_.A);}else{h=p_}}0`);
  h.log('pile',h.js(`S.stack.map(s=>s.name+' '+JSON.stringify(s.units?.[0]?.targets)).join()+(pick?' pick '+pick.mode:'')`));
  h.js(`for(let i=0;i<3&&S.stack.length;i++)resolveTop();0`);
  const k=h.js(`S.perms[0].uid`);
  h.log('monarque',h.js(`S.monarch`),'interdit p1',h.js(`!!S.ts.noMonarch?.p1`),h.js(`setMonarch('p1')`));
  const B=await h.add('Grizzly Bears','battlefield','p2');
  const hit=()=>h.js(`dealDmg(srcOfObj(compute(S).X.objs['${B}']),'${k}',2,false,compute(S).X)`);
  hit();h.log('pas monarque : dégâts',h.js(`S.perms.find(p=>p.uid==='${k}').damage||0`));
  h.js(`S.perms.find(p=>p.uid==='${k}').damage=0;S.ts.noMonarch={};setMonarch('p1');0`);
  hit();h.log('monarque : dégâts',h.js(`S.perms.find(p=>p.uid==='${k}').damage||0`),'marqueurs',h.js(`S.perms.find(p=>p.uid==='${k}').counters['+1/+1']||0`));
  // blessures de combat simultanées : la couronne part, mais Jared juge le monarque d'avant l'étape
  h.js(`dmgBatch={__monarch:'p1'};S.monarch='p2';0`);
  hit();h.js(`flushBatch(compute(S).X);0`);
  h.log('simultané : dégâts',h.js(`S.perms.find(p=>p.uid==='${k}').damage||0`),'marqueurs',h.js(`S.perms.find(p=>p.uid==='${k}').counters['+1/+1']||0`));
};
