// Semester's End : exil de permanents à soi, retour à la prochaine étape de fin avec +1 marqueur (créature) ou +1 loyauté (planeswalker).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.active='p1';S.phase='main1';0`);
  const g=await h.add('Grizzly Bears','battlefield','p1');
  const pw=await h.add('Jace Beleren','battlefield','p1');
  await h.add('Semester\'s End','hand','p1');
  const st=()=>h.js(`S.perms.filter(p=>p.controller==='p1').map(p=>p.card.name+' +1/+1:'+(p.counters['+1/+1']||0)+' loyauté:'+(p.counters.loyalty||0)).sort().join(' | ')`);
  h.log('avant :',st());
  h.js(`render();const e=Z('p1','hand').find(x=>x.card.name==="Semester's End");const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{...e,controller:'p1',colors:e.card.colors||[],types:e.card.types||[],kws:[]},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:${JSON.stringify([g,pw])},targets2:[]}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'p1',card:e.card,stackUid:uid});pushPending();resolveTop();0`);
  h.log('après résolution :',st(),'exil',h.js(`Z('p1','exile').map(x=>x.card.name).sort().join(',')`));
  h.js(`fireDelayed('end');pushPending();let g=0;while(S.stack.length&&g++<9)resolveTop();0`);
  h.log('étape de fin :',st());
};
