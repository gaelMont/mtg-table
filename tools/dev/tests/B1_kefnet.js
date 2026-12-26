// God-Eternal Kefnet : première pioche du tour révélée, copie lançable à {2} de moins ; un renvoi en main ne déclenche pas la remise en bibliothèque
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';for(const p of S.players){for(const z of Object.keys(p.zones))p.zones[z]=[];}0`);
  const k=await h.add('God-Eternal Kefnet','battlefield','p1');
  await h.add('Divination','library','p1');
  h.js(`S.ts.wd={};S.ts.drawn={};drawP('p1',1);pushPending();0`);
  for(let g=0;g<8;g++){
    if(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);h.log(' ?',q.q.replace(/\s+/g,' ').slice(0,50),JSON.stringify(q.a||q.opts));h.js(`answer(${JSON.stringify(q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):q.a[0][0])})`);}
    else if(h.js(`!S.loop&&S.pending.length`))h.js(`pushPending();0`);else if(h.js(`S.stack.length&&!S.loop`))h.js(`resolveTop();pushPending();0`);else break;
    await h.sleep(20);
  }
  h.log('boucle',await h.js(`S.loop?S.loop.kind+' / '+S.loop.castable.map(id=>{const e=locate(id).e;return e.card.name+' -'+e.castLess+' '+locate(id).z}).join(','):'aucune'`));
  h.log('main',await h.js(`Z('p1','hand').map(e=>e.card.name).join(',')`));
  h.log('coût de la copie',await h.js(`(()=>{const id=S.loop.castable[0];return JSON.stringify(costOf0({card:locate(id).e.card,player:'p1',kind:'cast',from:id,fromZone:'exile',sel:{},xs:{},way:-1}))})()`));
  h.js(`pick=null;S.loop=null;S.stack=[];S.pending=[];removePerm('${k}','hand',compute(S).X);0`);
  h.log('renvoi en main : déclencheurs',await h.js(`S.pending.length`));
  const k2=await h.add('God-Eternal Kefnet','battlefield','p1');
  h.js(`removePerm('${k2}','exile',compute(S).X);0`);
  h.log('exil : déclencheurs',await h.js(`S.pending.length`));
  h.js(`pushPending();0`);
  for(let g=0;g<6;g++){if(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.opts?q.opts.slice(0,1).map(o=>o[0]):q.a[0][0])})`);}else if(h.js(`S.stack.length`))h.js(`resolveTop();0`);else break;}
  h.log('bibliothèque',await h.js(`Z('p1','library').map(e=>e.card.name).join(',')+' ; exil '+Z('p1','exile').map(e=>e.card.name).join(',')`));
  h.js(`Z('p1','library').length=0;Z('p1','exile').length=0;0`);for(const n of ['Island','Forest','Plains'])await h.add(n,'library','p1');
  const k3=await h.add('God-Eternal Kefnet','battlefield','p1');
  h.js(`removePerm('${k3}','gy',compute(S).X);pushPending();0`);
  for(let g=0;g<6;g++){if(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.opts?q.opts.slice(0,1).map(o=>o[0]):q.a[0][0])})`);}else if(h.js(`S.stack.length`))h.js(`resolveTop();0`);else break;}
  h.log('mort : bibliothèque',await h.js(`Z('p1','library').map(e=>e.card.name).join(',')`));
};
