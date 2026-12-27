// Zellix : une créature meulée donne un jeton Horreur, un seul par meule et par joueur ; sans créature, rien (701.17).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';['p1','p2'].forEach(p=>{Z(p,'library').length=0;Z(p,'graveyard').length=0});0`);
  const z=await h.add('Zellix, Sanity Flayer','battlefield','p1');
  const n=()=>h.js(`S.perms.filter(p=>p.card.token).length`);
  for(const c of ['Grizzly Bears','Serra Angel','Island','Island','Island','Island'])await h.add(c,'library','p2');
  const mill=()=>h.js(`S.perms.find(p=>p.uid==='${z}').tapped=false;S.perms.find(p=>p.uid==='${z}').sick=false;poolAdd('p1','C','',1);R={X:compute(S).X};openCheck(null,null,'ability','${z}',0);pick.sel={0:['P:p2']};render();doStack();resolveTop();render();0`);
  const run=()=>h.js(`pushPending();for(let i=0;i<6&&S.stack.length;i++){resolveTop();pushPending();render();}0`);
  mill();run();h.log('meulées',h.js(`Z('p2','graveyard').map(e=>e.card.name).sort().join(',')`),'jetons',n());
  mill();run();h.log('meulées',h.js(`Z('p2','graveyard').length`),'jetons',n());
};
