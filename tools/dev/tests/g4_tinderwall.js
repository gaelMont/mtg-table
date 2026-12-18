// Tinder Wall : sacrifice pour {R}{R} ; {R}, sacrifice : 2 blessures à la créature qu'il bloque (cible légale à l'activation, 602.2b ; blessures via l'état connu en dernier, 608.2h).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='combat';0`);
  const wall=await h.add('Tinder Wall','battlefield','p2');
  const a1=await h.add('Hill Giant','battlefield','p1');
  const a2=await h.add('Serra Angel','battlefield','p1');
  const bear=await h.add('Grizzly Bears','battlefield','p2');
  await h.add('Mountain','battlefield','p2');
  h.js(`S.combat={attackers:{'${a1}':'P:p2','${a2}':'P:p2'},blockers:{'${wall}':'${a1}','${bear}':'${a2}'},blocked:{},declaredA:true,declaredB:true,fsDone:false,dmgDone:false,hadFS:{},assign:{}};render();0`);
  const names=()=>h.js(`S.perms.map(p=>p.card.name+(p.damage?'('+p.damage+')':'')).sort().join(', ')`);
  const act=(i,sel)=>{h.js(`S.active='p2';openCheck(null,null,'ability','${wall}',${i});0`);
    if(sel)h.js(`pick.sel={'0':['${sel}']};0`);
    h.js(`render();0`);
    return h.js(`(()=>{const ok=!!pick&&!!pick.valid;if(ok)doStack();else pick=null;return (ok?'activée':'refusée')+', pile='+S.stack.length})()`);};
  h.log('avant :',await names());
  h.log('cible : créature non bloquée par le mur :',act(0,a2),'| mur encore là :',h.js(`S.perms.some(p=>p.card.name==='Tinder Wall')`));
  h.log('cible : créature bloquée par le mur :',act(0,a1),'| mur encore là :',h.js(`S.perms.some(p=>p.card.name==='Tinder Wall')`));
  h.js(`resolveTop();0`);
  h.log('après résolution :',await names());h.log(h.js(`S.log.slice(-2).join(' | ')`));
  // capacité de mana : sacrifice pour {R}{R} (605.1a)
  h.js(`S.combat=null;S.perms=[];S.stack=[];0`);
  const w2=await h.add('Tinder Wall','battlefield','p2');
  h.js(`{const o=compute(S).X.objs['${w2}'];const i=o.abilities.findIndex(a=>a.kind==='mana');doManaAb('${w2}',i,null,{});}render();0`);
  h.log('mana : mur encore là :',h.js(`S.perms.some(p=>p.card.name==='Tinder Wall')`),'| réserve :',h.js(`JSON.stringify([S.pool,S.mpool])`));
};
