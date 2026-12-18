// Sylvan Offering : « toi et ce joueur » créent chacun un jeton X/X puis X jetons 1/1 (111.2, 608.2).
module.exports=async(W,h)=>{
  const info=pid=>h.js(`S.perms.filter(p=>p.controller==='${pid}').map(p=>{const o=compute(S).X.objs[p.uid];return o.name+' '+o.p+'/'+o.t}).sort().join(' | ')||'rien'`);
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';0`);
  await h.jsa(`const c=clone(await dbCard('Sylvan Offering'));S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',perm:null,units:[{...unitOf(c.spell,''),targets:[]}],params:{X:2},forced:false});resolveTop();return 1`);
  for(let i=0;i<6&&h.js(`!!pick`);i++)h.js(`answer('p2')`);
  h.js(`for(let i=0;i<5;i++){if(S.pending.length)pushPending();if(S.stack.length)resolveTop();}0`);
  h.log(' p1 :',await info('p1'));
  h.log(' p2 :',await info('p2'));
};
