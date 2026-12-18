// Caged Sun : toute capacité de terrain qui ajoute du mana de la couleur choisie compte, même sans {T} (Fungal Reaches : retirer des marqueurs). Gauntlet of Power : seulement les terrains de base engagés, pour leur contrôleur (605.1b, 106.12a)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];0`);
  const sun=await h.add('Caged Sun','battlefield','p1');
  h.js(`S.perms.find(x=>x.uid==='${sun}').params.chosenColor='G';0`);
  const fr=await h.add('Fungal Reaches','battlefield','p1');
  h.js(`S.perms.find(x=>x.uid==='${fr}').counters.storage=3;0`);
  const pool=pid=>h.js(`Object.entries(poolOf('${pid}')).map(([k,v])=>k.split('|')[0]+'x'+v).sort().join(',')`);
  const clear=pid=>h.js(`for(const k of Object.keys(poolOf('${pid}')))delete poolOf('${pid}')[k];0`);
  const idx=u=>h.js(`compute(S).X.objs['${u}'].abilities.map((a,i)=>[a,i]).filter(([a])=>a.kind==='mana'&&!/^\\{T\\}/.test(a.text)).map(([,i])=>i)[0]`);
  const i=await idx(fr);h.log('capacité sans {T} trouvée',i!=null);
  await clear('p1');h.js(`poolAdd('p1','W',"",1);doManaAb('${fr}',${i},['G','G'],{x:2});0`);
  h.log('retirer 2 marqueurs, vert',await pool('p1'));
  h.js(`S.perms.find(x=>x.uid==='${fr}').counters.storage=3;0`);
  await clear('p1');h.js(`poolAdd('p1','W',"",1);doManaAb('${fr}',${i},['R','R'],{x:2});0`);
  h.log('retirer 2 marqueurs, rouge',await pool('p1'));
  h.log('marqueurs restants',await h.js(`S.perms.find(x=>x.uid==='${fr}').counters.storage`));
  // Gauntlet of Power (vert) : terrain de base seulement, au profit de son contrôleur
  await h.js(`S.perms=S.perms.filter(p=>p.uid!=='${sun}');0`);
  const g=await h.add('Gauntlet of Power','battlefield','p1');
  h.js(`S.perms.find(x=>x.uid==='${g}').params.chosenColor='G';0`);
  const f1=await h.add('Forest','battlefield','p1'),f2=await h.add('Forest','battlefield','p2');
  const m1=await h.add('Mountain','battlefield','p1');
  const tap=async(u,pid)=>{await clear('p1');await clear('p2');h.js(`doManaAb('${u}',compute(S).X.objs['${u}'].abilities.findIndex(a=>a.kind==='mana'),null,{});0`);return (await pool('p1'))+' | '+(await pool('p2'));};
  h.log('Gauntlet : ma Forêt (p1 | p2)',await tap(f1));
  h.log('Gauntlet : Forêt adverse',await tap(f2));
  h.log('Gauntlet : ma Montagne',await tap(m1));
};
