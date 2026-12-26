// Guile : un contresort que tu contrôles exile le sort à la place, et tu peux lancer la carte pendant la résolution.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;pick=null;S.active='p1';S.phase='main1';S.players.forEach(p=>{Z(p.id,'graveyard').length=0;Z(p.id,'exile').length=0});render();0`);
  const go=(by)=>h.jsa(`const b=clone(await dbCard('Lightning Bolt'));S.stack.push({uid:'sb',kind:'spell',name:b.name,text:b.oracle,card:b,controller:'p2',owner:'p2',perm:null,units:[{...unitOf(b.spell,''),targets:['P:p1']}],params:{},forced:false});
    const c=clone(await dbCard('Counterspell'));S.stack.push({uid:'cs',kind:'spell',name:c.name,text:c.oracle,card:c,controller:'${by}',owner:'${by}',perm:null,units:[{...unitOf(c.spell,''),targets:['S:sb']}],params:{},forced:false});resolveTop();return 1`);
  const st=()=>h.js(`'exil p2 '+(Z('p2','exile').map(e=>e.card.name).join(',')||'-')+' | cim p2 '+(Z('p2','graveyard').map(e=>e.card.name).join(',')||'-')+' | processus '+(S.loop?S.loop.kind+' '+S.loop.pid:'aucun')+' | pile '+S.stack.map(x=>x.name).join(',')`);
  reset();await h.add('Guile','battlefield','p1');h.js(`render();0`);await go('p1');
  h.log(' Guile à p1 :',st());
  h.log(' permission :',h.js(`(()=>{const e=Z('p2','exile')[0];const r=permission(e.card,e.id,'exile','p1');return r&&r.free?'gratuit':'non'})()`));
  h.js(`loopStep('loopstop',{});render();0`);
  h.log(' après fin :',st());
  reset();await h.add('Guile','battlefield','p2');h.js(`render();0`);await go('p1');
  h.log(' Guile à p2, contresort de p1 :',st());
};
