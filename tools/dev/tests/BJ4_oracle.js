// Relecture d'oracles (suspects Mage's Attendant à Rally the Troops) : déclenchements et conditions clés.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];pick=null;S.active='p1';S.phase='main1';S.combat=null;for(const p of S.players)for(const z in p.zones)p.zones[z]=[];0`);
  const trig=(n,u,i=0)=>h.jsa(`const c=clone(await dbCard(${JSON.stringify(n)}));const ab=c.abilities.filter(a=>a.kind==='triggered')[${i}];S.stack.push({uid:'t'+(S.nextId++),kind:'ability',name:c.name,text:ab.text,controller:'p1',srcUid:'${u}',src:srcOfObj(compute(S).X.objs['${u}']),units:[{actions:ab.do,parts:ab.parts||[],targets:[],targets2:[]}],params:{},forced:false});resolveTop();return 0`);
  const qs=()=>h.js(`pick?.qs?.map(q=>(q.pickMin??'-')+'/'+(q.pickN??'-')+' '+q.opts.map(o=>o[1]).join(',')).join(' ; ')||'aucune question'`);
  reset();let u=await h.add("Mage's Attendant",'battlefield','p1');await trig("Mage's Attendant",u);
  h.log('Mage :',h.js(`S.perms.map(p=>p.card.name+' '+(p.card.activations?.length||0)).join(' | ')`));
  reset();u=await h.add('Mistbreath Elder','battlefield','p1');await trig('Mistbreath Elder',u);h.log('Mistbreath seul :',qs());
  reset();u=await h.add('Phantom Carriage','battlefield','p1');await h.add('Think Twice','library','p1');await h.add('Baithook Angler','library','p1');await h.add('Forest','library','p1');await trig('Phantom Carriage',u);h.log('Phantom :',qs());
  reset();u=await h.add('Patron of the Moon','battlefield','p1');await h.add('Island','hand','p1');await h.add('Forest','hand','p1');await h.add('Swamp','hand','p1');
  h.js(`const c=S.perms[0].card;const a=c.activations[0];S.stack.push({uid:'t9',kind:'ability',name:c.name,text:a.label,controller:'p1',srcUid:'${u}',src:srcOfObj(compute(S).X.objs['${u}']),units:[{actions:a.actions,parts:[],targets:[],targets2:[]}],params:{},forced:false});resolveTop();0`);h.log('Patron :',qs());
  reset();u=await h.add('Rage Forger','battlefield','p1');await h.add('Raging Goblin','battlefield','p1');await trig('Rage Forger',u);h.log('Forger :',h.js(`S.perms.map(p=>p.card.name+' '+(p.counters['+1/+1']||0)).join(' | ')`));
  reset();await h.add('Rally the Troops','hand','p1');h.js(`S.active='p2';S.phase='attack';S.combat={attackers:{x:'p3'},blockers:{}};openCheck(Z('p1','hand')[0].card,'p1','cast',null,null,Z('p1','hand')[0].id);0`);h.log('Rally, pas attaqué :',h.js(`pick?.why||pick?.valid===false?'refusé':'?'`));
};
