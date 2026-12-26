// Mishra's Command lancé par le flux normal : modes défausse + blessures, X=2, question posée au joueur ciblé.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';for(const p of ['p1','p2'])for(const e of Z(p,'hand').slice())takeCard(e.id);0`);
  const b=await h.add('Grizzly Bears','battlefield','p2');
  for(const n of ['Grizzly Bears','Hill Giant','Shock'])await h.add(n,'hand','p2');
  await h.add("Mishra's Command",'hand','p1');
  h.js(`openCheck(Z('p1','hand')[0].card,'p1','cast',null,null,Z('p1','hand')[0].id);pick.x=2;pick.modeSel=[0,1];pick.sel={'0':['P:p2'],'1':['${b}']};render();doStack();resolveTop();0`);
  for(let g=0;g<4&&h.js(`!!pick&&pick.mode==='choice'`);g++){const q=h.js(`pick.qs[pick.i]`);h.log(' ?',q.q);h.js(`answer(${JSON.stringify(q.opts.slice(0,q.pickN).map(o=>o[0]))})`);}
  h.log(h.js(`'p2 main '+Z('p2','hand').length+' cim '+Z('p2','graveyard').length+' | bears '+S.perms.some(p=>p.uid==='${b}')+' dmg '+(S.perms.find(p=>p.uid==='${b}')?.damage||0)+' gy '+Z('p2','graveyard').map(e=>e.card.name).join(',')+' log '+(S.log||[]).slice(-4).map(l=>l.t||l.msg||l).join(' / ')`));
};
