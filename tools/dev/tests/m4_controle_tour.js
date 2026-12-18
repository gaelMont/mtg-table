// Mindslaver et Sorin Markov (-7) : contrôle du prochain tour d'un joueur (722.1), sans tour supplémentaire
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';S.phase='main1';S.turnControl=[];S.extraTurns=[];0`);
  const ms=await h.add('Mindslaver','battlefield','p1');
  h.js(`const p=S.perms.find(x=>x.uid==='${ms}');const e=p.card.activations[0];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:'Mindslaver',text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf(e,''),targets:['P:p2'],targets2:[]}],params:{},forced:false,thisAb:e});resolveTop();0`);
  h.log('Mindslaver',h.js(`JSON.stringify((S.turnControl||[]).map(c=>[c.by,c.target,c.extraAfter]))`));
  h.js(`S.turnControl=[];0`);
  const so=await h.add('Sorin Markov','battlefield','p1');
  h.js(`const p=S.perms.find(x=>x.uid==='${so}');p.counters.loyalty=7;const e=p.card.activations[2];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:'Sorin',text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf(e,''),targets:['P:p2'],targets2:[]}],params:{},forced:false,thisAb:e});resolveTop();0`);
  h.log('Sorin -7',h.js(`JSON.stringify((S.turnControl||[]).map(c=>[c.by,c.target,c.extraAfter]))`));
  const l=h.js(`S.players.find(p=>p.id==='p2').life`);
  h.js(`const p=S.perms.find(x=>x.uid==='${so}');p.counters.loyalty=4;const e=p.card.activations[0];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:'Sorin',text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf(e,''),targets:['P:p2'],targets2:[]}],params:{},forced:false,thisAb:e});resolveTop();0`);
  h.log('Sorin +2 : PV p2',l-h.js(`S.players.find(p=>p.id==='p2').life`));
  h.js(`const p=S.perms.find(x=>x.uid==='${so}');const e=p.card.activations[1];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:'Sorin',text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf(e,''),targets:['P:p2'],targets2:[]}],params:{},forced:false,thisAb:e});resolveTop();0`);
  h.log('Sorin -3 : PV p2',h.js(`S.players.find(p=>p.id==='p2').life`));
};
