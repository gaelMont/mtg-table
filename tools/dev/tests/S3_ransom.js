// Soul Ransom : un adversaire défausse deux cartes, le contrôleur sacrifie l'aura et pioche deux cartes
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p2';S.phase='main1';Z('p1','hand').length=0;Z('p2','hand').length=0;0`);
  const b=await h.add('Grizzly Bears','battlefield','p2');
  const r=await h.jsa(`const c=await dbCard('Soul Ransom');const p=addPerm(clone(c),'p1');p.attachedTo='${b}';render();return p.uid;`);
  for(const x of ['Swamp','Island'])await h.add(x,'hand','p2');for(const x of ['Plains','Forest','Mountain'])await h.add(x,'library','p1');
  h.log('avant contrôle',h.js(`R.X.objs['${b}'].controller`));
  h.js(`document.getElementById('forP').value='p2';openCheck(null,null,'ability','${r}',0);render();0`);
  h.js(`pick.xs={0:Z('p2','hand').map(e=>e.id)};render();doStack();resolveTop();render();0`);
  h.log('pile',h.js(`S.stack.length`),'aura',h.js(`S.perms.some(p=>p.uid==='${r}')`),'contrôle',h.js(`R.X.objs['${b}'].controller`),'main p1',h.js(`Z('p1','hand').length`),'main p2',h.js(`Z('p2','hand').map(e=>e.card.name).join()`),'cim p2',h.js(`Z('p2','graveyard').map(e=>e.card.name).join()`),'main p1',h.js(`Z('p1','hand').map(e=>e.card.name).join()`));
};
