// Storm Elemental : exiler la carte du dessus en coût ; +1/+1 seulement si c'est un terrain neigeux (118.3, 608.2h)
module.exports=async(W,h)=>{
  h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const se=await h.add('Storm Elemental','battlefield','p1');
  const fly=await h.add('Storm Crow','battlefield','p2');
  const pt=()=>h.js(`render();const o=R.X.objs['${se}'];o.p+'/'+o.t`);
  const top=n=>h.add(n,'library','p1').then(id=>h.js(`const L=Z('p1','library');const i=L.findIndex(e=>e.id==='${id}');L.unshift(...L.splice(i,1));0`));
  const act=(i,tg)=>h.js(`S.players[0].pool={U:1};openCheck(null,null,'ability','${se}',${i});${tg?`pick.sel['0']=['${tg}'];`:''}render();doStack();if(S.stack.length)resolveTop();render();0`);
  for(const n of ['Snow-Covered Island','Island']){await top(n);const nl=h.js(`Z('p1','library').length`);act(1);h.log(n,':',pt(),'; bibliothèque -'+(nl-h.js(`Z('p1','library').length`)),'; exil',h.js(`Z('p1','exile').map(e=>e.card.name).join(', ')`));}
  act(0,fly);h.log('Storm Crow engagé :',h.js(`!!S.perms.find(p=>p.uid==='${fly}').tapped`));
  h.js(`Z('p1','library').length=0;pick=null;0`);act(1);h.log('bibliothèque vide, pile :',h.js(`S.stack.length`),pt());
};
