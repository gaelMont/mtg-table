// Flickerform : exil de la créature enchantée et de ses Auras, retour à la prochaine étape de fin, Auras ré-attachées
module.exports=async(W,h)=>{
  const run=async(label,{killForm,token}={})=>{
    h.js(`S.perms=[];S.stack=[];S.delayed=[];S.active='p1';S.phase='main1';for(const p of S.players){Z(p.id,'exile').length=0;Z(p.id,'graveyard').length=0;}0`);
    const ids=await h.jsa(`const mk=async(n,pid)=>addPerm(clone(await dbCard(n)),pid);const bear=await mk('Grizzly Bears','p1');const L=[await mk('Flickerform','p1'),await mk('Holy Strength','p2'),await mk('Short Sword','p1')];for(const a of L)a.attachedTo=bear.uid;${token?'bear.card.token=true;':''}poolAdd('p1','W','',4);render();return [bear.uid,L[0].uid]`);
    const ff=ids[1];
    h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${ff}');openCheck(p.card,'p1','ability',p.uid,0);render();doStack();})();0`);
    if(killForm)h.js(`removePerm('${ff}','gy',compute(S).X);0`);
    h.js(`resolveTop();0`);
    const st=()=>h.js(`(()=>{const bf=S.perms.map(p=>p.card.name+(p.attachedTo?'>'+(S.perms.find(q=>q.uid===p.attachedTo)?.card.name||'?'):'')+'['+p.controller+']').sort().join(', ');const z=k=>S.players.flatMap(p=>Z(p.id,k).map(e=>e.card.name)).sort().join(', ');return 'BF: '+bf+' | exil: '+z('exile')+' | cim: '+z('graveyard')})()`);
    h.log(label,'exil ->',st());
    h.js(`S.phase='end';fireDelayed('end');pushPending();if(S.stack.length)resolveTop();0`);
    h.log(label,'étape de fin ->',st());
  };
  await run('normal');
  await run('Flickerform détruit',{killForm:true});
  await run('jeton',{token:true});
};
