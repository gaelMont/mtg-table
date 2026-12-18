// The Immortal Sun : personne ne peut activer de capacité de loyauté ; les autres capacités des planeswalkers restent possibles.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  const lil=await h.add('Liliana of the Dark Realms','battlefield','p1');
  const lil2=await h.add('Liliana of the Dark Realms','battlefield','p2');
  const g=(u,p,a)=>h.js(`(()=>{render();return String(actBlocked(R.X.objs['${u}'],'${p}',R.X,false,${a}))})()`);
  h.log('sans Soleil : p1',g(lil,'p1','{loyalty:"+1"}'),'p2',g(lil2,'p2','{loyalty:"+1"}'));
  await h.add('The Immortal Sun','battlefield','p1');
  h.log('avec Soleil, loyauté : p1',g(lil,'p1','{loyalty:"+1"}'),'p2',g(lil2,'p2','{loyalty:"+1"}'));
  h.log('avec Soleil, autre capacité du planeswalker :',g(lil,'p1','{}'));
};
