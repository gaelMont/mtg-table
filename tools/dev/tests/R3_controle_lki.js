// Starke of Rath : le contrôleur du permanent détruit (dernière information connue, 608.2h) prend le contrôle de Starke.
module.exports=async(W,h)=>{
  const run=async(cible,pid)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';0`);
    const st=await h.add('Starke of Rath','battlefield','p1');const t=cible?await h.add(cible,'battlefield',pid):st;
    h.js(`S.perms.find(p=>p.uid==='${st}').sick=false;const u='${st}';S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:'Starke of Rath',srcUid:u,controller:'p1',params:{},text:'t',units:[{parts:[],actions:clone(S.perms.find(p=>p.uid===u).card.activations[0].actions),targets:['${t}']}]});resolveTop();render();0`);
    h.log(cible||'lui-même',pid||'','| cible présente',h.js(`S.perms.some(p=>p.uid==='${t}')`),'| Starke',h.js(`(()=>{render();const o=compute(S).X.objs['${st}'];return o&&S.perms.some(p=>p.uid==='${st}')?o.controller:'parti'})()`));
  };
  await run('Grizzly Bears','p2');
  await run('Sol Ring','p2');
  await run('Darksteel Myr','p2');
  await run('Grizzly Bears','p1');
  await run(null);
};
