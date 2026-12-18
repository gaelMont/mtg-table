// Mind Bomb : chaque joueur peut défausser jusqu'à trois cartes, puis subit 3 moins le nombre défaussé (701.9, 120.3)
module.exports=async(W,h)=>{
  const clr=`for(const q of ['library','graveyard','hand'])for(const p of ['p1','p2'])Z(p,q).splice(0,Z(p,q).length);S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`;
  await h.js(clr);
  await h.add('Island','battlefield','p1');
  const id=await h.add('Mind Bomb','hand','p1');
  for(let i=0;i<2;i++)await h.add('Plains','hand','p1');
  for(let i=0;i<4;i++)await h.add('Forest','hand','p2');
  const l0=await h.js(`P_('p1').life+','+P_('p2').life`);
  await h.js(`const l=locate('${id}');openCheck(l.e.card,'p1','cast',null,0,'${id}');render();doStack();pushPending();0`);
  await h.js(`resolveTop();0`);
  let g=0;
  while(await h.js(`!!pick`)&&g++<6){
    const q=await h.js(`pick.qs[pick.i].key+'|'+pick.qs[pick.i].q.slice(0,40)`);
    const key=q.split('|')[0];
    const o=await h.js(`pick.qs[pick.i].opts.map(x=>x[0])`);
    // p1 défausse 2 cartes, p2 aucune (prend 3)
    const n=key.endsWith(':p1')?2:0;
    h.log(' question',q.split('|')[1]);
    await h.js(`answer(${JSON.stringify(o.slice(0,n))})`);
  }
  const l1=await h.js(`P_('p1').life+','+P_('p2').life`);
  h.log('vies avant',l0,'après',l1);
  h.log('mains',await h.js(`Z('p1','hand').length+','+Z('p2','hand').length`));
  h.log('cimetières',await h.js(`Z('p1','graveyard').length+','+Z('p2','graveyard').length`));
};
