// Baral et Kari Zev : filtre « VM inférieure, type partagé » et déclenchement puis jeton Ragavan si rien n'est lancé.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const b=await h.add('Baral and Kari Zev','battlefield','p1');
  for(const n of ['Lightning Bolt','Cancel','Divination','Grizzly Bears','Forest'])await h.add(n,'library','p1');
  const ok=(n)=>h.js(`(()=>{const c=Z('p1','library').find(e=>e.card.name==='${n}').card;const a=S.perms.find(p=>p.uid==='${b}').card.abilities[2].do[0];return match(cardAsObj(c,'p1'),a.filter,compute(S).X,{controller:'p1',ev:{card:{types:['Instant']},spellMv:3}})})()`);
  for(const n of ['Lightning Bolt','Cancel','Divination','Grizzly Bears','Forest'])h.log(n,ok(n));
  h.js(`(()=>{const c=Z('p1','library').find(e=>e.card.name==='Lightning Bolt').card;((S.ts??={}).castL??={}).p1=[c];emit({type:'cast',player:'p1',card:c,spellMv:1},compute(S).X);render();pushPending();return 0})()`);
  h.log('déclenchées :',h.js(`S.stack.concat(S.pending||[]).length`));
  h.js(`resolveTop();render();0`);
  h.log('boucle de lancement :',h.js(`!!S.loop`));
  h.log(h.js(`S.perms.map(p=>p.card.name+(p.card.token?' '+(p.card.sub||[]).join('/'):'')).join(', ')`));
  h.log('célérité :',h.js(`(()=>{render();const p=S.perms.find(q=>q.card.token);return !!p&&hasKw(R.X.objs[p.uid],'Haste')})()`));
  // avec un Éclair en main et un sort de VM 2 : la boucle s'ouvre, sans lancement le jeton arrive quand même
  h.js(`S.perms=S.perms.filter(p=>!p.card.token);S.stack=[];S.pending=[];0`);
  await h.add('Lightning Bolt','hand','p1');
  h.js(`(()=>{const c=Z('p1','library').find(e=>e.card.name==='Cancel').card;S.ts.castL.p1=[c];emit({type:'cast',player:'p1',card:c,spellMv:3},compute(S).X);pushPending();window.__n=S.stack.length;resolveTop();render();return 0})()`);
  h.log('boucle de lancement :',h.js(`!!S.loop`),h.js(`(S.loop?.castable||[]).map(i=>locate(i).e.card.name).join(',')`));
  h.js(`loopStep('loopstop',{});render();0`);
  h.log('jetons :',h.js(`S.perms.filter(p=>p.card.token).length`));
};
