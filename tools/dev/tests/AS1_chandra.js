// Chandra, Awakened Inferno (-X : exil au lieu de mourir, planeswalker compris) et Chandra's Regulator (copie de loyauté, même si l'originale est contrée ; défausse Montagne ou carte rouge).
module.exports=async(W,h)=>{
  const run=()=>{h.js(`resolveTop();0`);let n=0;while(h.js(`!!pick`)&&n++<8){const q=h.js(`pick.qs[pick.i]`);
    if(q.key.startsWith('nt:'))h.js(`answer([pick.qs[pick.i].a?pick.qs[pick.i].a[0][0]:pick.qs[pick.i].opts[pick.qs[pick.i].opts.length-1][0]])`);
    else h.js(`answer(${q.opts?JSON.stringify([q.opts[0][0]]):"'yes'"})`);}};
  const act=(u,i,x,tg)=>h.js(`openCheck(null,null,'ability','${u}',${i});if(${x!=null})pick.x=${x};pick.sel=${JSON.stringify(tg?{'0':[tg]}:{})};render();doStack();0`);
  const loy=u=>h.js(`S.perms.find(p=>p.uid==='${u}').counters.loyalty`);
  const dmg=u=>h.js(`S.perms.find(p=>p.uid==='${u}')?.damage??'parti'`);
  h.js(`S.perms=[];S.stack=[];S.emblems=[];S.active='p1';S.phase='main1';0`);
  const c=await h.add('Chandra, Awakened Inferno','battlefield','p1');
  const lil=await h.add('Liliana of the Dark Realms','battlefield','p2');
  h.js(`S.perms.find(p=>p.uid==='${c}').counters.loyalty=9;S.perms.find(p=>p.uid==='${lil}').counters.loyalty=3;render();0`);
  act(c,2,3,lil);run();h.js(`applySBA();render();0`);
  h.log('-3 sur Liliana : cimetière',h.js(`Z('p2','graveyard').length`),'exil',h.js(`Z('p2','exile').map(e=>e.card.name).join(',')`),'loyauté Chandra',loy(c));
  await h.add("Chandra's Regulator",'battlefield','p1');
  await h.add('Mountain','battlefield','p1');await h.add('Mountain','battlefield','p1');
  const bear=await h.add('Colossal Dreadmaw','battlefield','p2');
  const go=async(tg,counter)=>{h.js(`S.perms.find(p=>p.uid==='${c}').pwUsed=0;render();0`);act(c,2,1,tg);h.js(`pushPending();0`);if(counter)h.js(`S.stack.splice(0,1);0`);
    let n=0;while(h.js(`S.stack.length`)&&n++<5)run();};
  await go(bear,false);h.log('copie + originale (X=1) : blessures',dmg(bear),'loyauté',loy(c),'terrains engagés',h.js(`S.perms.filter(p=>p.card.name==='Mountain'&&p.tapped).length`));
  const b2=await h.add('Colossal Dreadmaw','battlefield','p2');await go(b2,true);h.log('originale contrée : blessures',dmg(b2),'(copie seule)');
  h.js(`Z('p1','hand').length=0;0`);for(const n of ['Island','Mountain','Shock'])await h.add(n,'hand','p1');
  const r=h.js(`S.perms.find(p=>p.card.name==="Chandra's Regulator").uid`);
  h.log('défaussables',h.js(`(()=>{render();const f=S.perms.find(p=>p.uid==='${r}').card.activations[0].extra[0].filter;return Z('p1','hand').filter(e=>match(cardAsObj(e.card,'p1'),f,R.X,{})).map(e=>e.card.name).join(',')})()`));
};
