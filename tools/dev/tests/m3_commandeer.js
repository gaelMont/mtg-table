// Commandeer : prend le contrôle d'un sort non créature ; le permanent arrive sous le contrôle de celui qui l'a pris (608.3, 400.7). Une créature n'est pas une cible légale.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library','exile'])Z(p,z).length=0;P_(p).pool=[]});S.active='p2';S.phase='main1';0`);
  for(let i=0;i<7;i++)await h.add('Island','battlefield','p1');
  await h.add('Mountain','battlefield','p2');await h.add('Mountain','battlefield','p2');await h.add('Mountain','battlefield','p2');
  await h.add('Commandeer','hand','p1');
  await h.add('Sol Ring','hand','p2');
  h.js(`render();0`);
  const id=n=>h.js(`Z('p2','hand').find(e=>e.card.name==='${n}').id`);
  h.js(`openCheck(Z('p2','hand').find(e=>e.card.name==='Sol Ring').card,'p2','cast',null,null,'${id('Sol Ring')}');render();doStack();0`);
  h.log('pile',h.js(`S.stack.map(t=>t.name).join()`));
  const su=h.js(`S.stack[0].uid`);
  const cid=h.js(`Z('p1','hand').find(e=>e.card.name==='Commandeer').id`);
  h.js(`openCheck(Z('p1','hand').find(e=>e.card.name==='Commandeer').card,'p1','cast',null,null,'${cid}');pick.sel={'0':['S:${su}']};render();doStack();0`);
  h.log('pile',h.js(`S.stack.map(t=>t.name+'@'+t.controller).join()`));
  h.js(`resolveTop();0`);
  let g=0;while(h.js(`!!pick`)&&g++<6){const q=h.js(`pick.qs[pick.i]`);h.js(q.opts?`answer([pick.qs[pick.i].opts[0][0]])`:`answer('no')`);}
  h.log('pile',h.js(`S.stack.map(t=>t.name+'@'+t.controller).join()`));
  h.js(`resolveTop();0`);
  h.log('Sol Ring',h.js(`S.perms.filter(p=>p.card.name==='Sol Ring').map(p=>p.controller).join()`));
};
