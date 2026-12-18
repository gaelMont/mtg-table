// Caged Sun : +1/+1 aux créatures de la couleur choisie que tu contrôles ; un mana supplémentaire quand une terre te fait ajouter du mana de cette couleur (605.1b, 106.12a)
module.exports=async(W,h)=>{
  const sun=await h.add('Caged Sun','battlefield','p1');
  h.js(`const p=S.perms.find(x=>x.uid==='${sun}');p.params.chosenColor='G';0`);
  const f1=await h.add('Forest','battlefield','p1');
  const m1=await h.add('Mountain','battlefield','p1');
  const f2=await h.add('Forest','battlefield','p2');
  const b1=await h.add('Grizzly Bears','battlefield','p1');
  const b2=await h.add('Grizzly Bears','battlefield','p2');
  const tap=(u,pid)=>h.js(`(()=>{const o=compute(S).X.objs['${u}'];const i=o.abilities.findIndex(a=>a.kind==='mana');for(const k of Object.keys(poolOf('${pid}')))delete poolOf('${pid}')[k];doManaAb('${u}',i,null,{});return Object.entries(poolOf('${pid}')).map(([k,v])=>k.split('|')[0]+'x'+v).sort().join(',')})()`);
  h.log('ma Forêt (vert choisi)',await tap(f1,'p1'));
  h.log('ma Montagne',await tap(m1,'p1'));
  h.log('Forêt adverse',await tap(f2,'p2'));
  const pt=u=>h.js(`(()=>{const o=compute(S).X.objs['${u}'];return o.p+'/'+o.t})()`);
  h.log('mon Ours vert',await pt(b1));
  h.log('Ours adverse',await pt(b2));
};
