// Tezzeret, Betrayer of Flesh : +1 (2 cartes sauf une carte d'artefact), -2 (4/4 sauf Véhicule), réduction de la 1re capacité d'artefact (601.2f, 611.2c, 701.9).
module.exports=async(W,h)=>{
  const ab=async(u,i,tg,ans)=>{h.js(`openCheck(null,null,'ability','${u}',${i});pick.sel=${JSON.stringify(tg?{'0':[tg]}:{})};render();doStack();0`);h.js(`resolveTop();0`);
    for(let g=0;g<8&&h.js(`!!(pick&&pick.qs)`);g++){const q=h.js(`pick.qs[pick.i]`);h.js(q.key.startsWith('du:')?`answer(['${ans}'])`:`answer(${JSON.stringify(q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):q.a?[q.a[0][0]]:'yes')})`);}};
  const pt=u=>{h.js(`render()`);return h.js(`(()=>{const o=R.X.objs['${u}'];return o?o.p+'/'+o.t+' '+(o.types||[]).join(' '):'mort'})()`);};
  const hand=()=>h.js(`Z('p1','hand').map(e=>e.card.name).sort().join(',')`);
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  const tz=await h.add('Tezzeret, Betrayer of Flesh','battlefield','p1');
  h.js(`S.perms.find(p=>p.uid==='${tz}').counters.loyalty=8;0`);
  for(const c of ['Forest','Island','Plains','Swamp'])await h.add(c,'library','p1');
  await h.add('Sol Ring','hand','p1');await h.add('Mountain','hand','p1');
  h.log('A +1, 2 cartes defaussees : main',hand());
  await ab(tz,0,null,'all');h.log(' apres',h.js(`Z('p1','hand').length`),'cartes, defausse',h.js(`Z('p1','graveyard').map(e=>e.card.name).sort().join(',')`));
  h.js(`S.perms.find(p=>p.uid==='${tz}').pwUsed=0;0`);
  await h.add('Sol Ring','hand','p1');
  h.log('B +1, une seule carte d artefact : defausse avant',h.js(`Z('p1','graveyard').length`));
  const h1=h.js(`Z('p1','hand').length`);await ab(tz,0,null,'alt');h.log(' main',h1,'->',h.js(`Z('p1','hand').length`),'defausse apres',h.js(`Z('p1','graveyard').map(e=>e.card.name).sort().join(',')`));
  const sr=await h.add('Sol Ring','battlefield','p1');const cop=await h.add("Smuggler's Copter",'battlefield','p1');
  h.js(`S.perms.find(p=>p.uid==='${tz}').pwUsed=0;0`);
  await ab(tz,1,sr);h.log('C -2 sur Sol Ring :',pt(sr));
  h.js(`S.perms.find(p=>p.uid==='${tz}').pwUsed=0;0`);
  h.log('D -2 sur Vehicule (Copter) :',pt(cop));await ab(tz,1,cop);h.log(' ->',pt(cop));
  // réduction de coût
  const gr=await h.add('Grindstone','battlefield','p1');
  const d=()=>h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${gr}');render();const a=actsOf(p)[0].a;return a.mana+' -> '+costOf0({player:'p1',srcUid:'${gr}',act:a,kind:'act'})})()`);
  h.log('E 1re capacite d artefact :',d());
  h.js(`noteAct('p1','${gr}',false);0`);h.log('F 2e capacite :',d());
};
