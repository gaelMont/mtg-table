// Venser : « chaque fois que vous proliférez », modes (jeton The Hollow Sentinel unique, vol et lien de vie)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  await h.add('Venser, Corpse Puppet','battlefield','p1');
  const prolif=()=>h.js(`S.pending=[];runActions([{do:'proliferate'}],{controller:'p1',srcUid:null,name:'t',params:{}},compute(S).X,[],{},'x');0`);
  prolif();h.log('déclenchements',h.js(`S.pending.length`));
  h.js(`pushPending();render();0`);
  for(let g=0;g<4&&h.js(`S.stack.length`);g++)h.js(`resolveTop();0`);
  h.log('jetons',h.js(`S.perms.filter(p=>p.card.token).map(p=>{const o=compute(S).X.objs[p.uid];return o.name+' '+o.p+'/'+o.t+' '+o.types.join(' ')}).join()`));
  h.js(`runActions([S.perms[0].card.abilities[2].modes[0].actions[0]],{controller:'p1',srcUid:null,name:'t',params:{}},compute(S).X,[],{},'y');0`);
  h.log('jetons après 2e fois',h.js(`S.perms.filter(p=>p.card.token).length`));
  prolif();h.js(`const g=S.perms.find(p=>p.card.token).uid;S.pending[0].mode=1;S.pending[0].sel=[g];pushPending();render();0`);
  h.log('pile',h.js(`S.stack.length`),h.js(`const so=S.stack[0];JSON.stringify({m:so.mode,t:(so.units||[]).map(u=>[u.label,u.targets])})`));
  for(let g=0;g<4&&h.js(`S.stack.length`);g++)h.js(`resolveTop();0`);
  h.log('mots-clés',h.js(`(compute(S).X.objs[S.perms.find(p=>p.card.token).uid].abilities||[]).map(a=>a.name).join()`));
};
