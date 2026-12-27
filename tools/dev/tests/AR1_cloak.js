// Cloak of Confusion : attaquant non bloqué, « tu peux » : pas de blessures de combat et le joueur défenseur défausse au hasard.
module.exports=async(W,h)=>{
  const run=async(label,yes,gone)=>{h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='block';Z('p2','hand').length=0;0`);
    const bear=await h.add('Grizzly Bears','battlefield','p1');const aura=await h.jsa(`const c=await dbCard('Cloak of Confusion');const p=addPerm(clone(c),'p1');p.attachedTo='${bear}';render();return p.uid`);
    await h.add('Island','hand','p2');await h.add('Forest','hand','p2');
    h.js(`S.combat={attackers:{'${bear}':'p2'},blockers:{}};emit({type:'unblocked',uid:'${bear}',defender:'p2'},compute(S).X);pushPending();0`);
    if(gone)h.js(`removePerm('${bear}','gy',compute(S).X);0`);
    let g=0;h.js(`resolveTop();0`);
    while(h.js('!!pick')&&g++<5){const q=h.js('pick.qs?.[pick.i]');if(!q)break;h.js(`answer(${JSON.stringify(q.opts?[q.opts[yes?0:q.opts.length-1][0]]:q.a[yes?0:q.a.length-1][0])})`);}
    h.log(label,'force='+h.js(`(()=>{const X=compute(S).X;return X.objs['${bear}']?combatPow(X.objs['${bear}'],X):'-'})()`),'main p2='+h.js(`Z('p2','hand').length`));};
  await run('oui',true,false);
  await run('non',false,false);
  await run('créature partie',true,true);
};
