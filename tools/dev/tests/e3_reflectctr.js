// Incubation Druid : un mana de n'importe quel type qu'un terrain contrôlé pourrait produire, trois s'il porte un marqueur +1/+1 (106.7)
module.exports=async(W,h)=>{
  await h.add('Forest','battlefield','p1');
  await h.add('Island','battlefield','p1');
  await h.add('Mountain','battlefield','p2');
  const id=await h.add('Incubation Druid','battlefield','p1');
  const act=(picks)=>h.js(`(()=>{const u=${JSON.stringify(id)};const p=S.perms.find(x=>x.uid===u);const o=compute(S).X.objs[u];const i=o.abilities.findIndex(a=>a.kind==='mana');p.tapped=false;p.sick=false;delete S.manaChoice;for(const k of Object.keys(poolOf('p1')))delete poolOf('p1')[k];doManaAb(u,i,${JSON.stringify(picks)},{});return (S.manaChoice?'choix ':'')+(p.tapped?'engagé ':'')+Object.entries(poolOf('p1')).map(([k,v])=>k.split('|')[0]+'x'+v).sort().join(',')})()`);
  h.log('sans marqueur, choix U', await act(['U']));
  h.log('sans marqueur, sans choix', await act(null));
  h.js(`S.perms.find(x=>x.uid===${JSON.stringify(id)}).counters['+1/+1']=3;0`);
  h.log('avec marqueurs, choix G', await act(['G']));
  h.log('avec marqueurs, sans choix', await act(null));
  h.log('types possibles', await h.js(`(()=>{const X=compute(S).X;const o=X.objs[${JSON.stringify(id)}];return reflectTypes(o,o.abilities.find(a=>a.kind==='mana').reflect,X).join('')})()`));
};
