// The Temporal Anchor : « en dessous en regardant » déclenche l'exil d'autant de cartes du dessous ; jouables pendant ton tour.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='upkeep';Z('p1','library').length=0;Z('p1','exile').length=0;0`);
  for(const n of ['Sol Ring','Island','Lightning Bolt','Grizzly Bears','Forest'])await h.add(n,'library','p1');
  await h.add('The Temporal Anchor','battlefield','p1');
  const run=async(k)=>{
    h.js(`emit({type:'step',step:'upkeep',player:'p1'},compute(S).X);0`);
    await h.sleep(20);
    h.js(`for(let i=0;i<8&&(pick||S.pending.length||S.stack.length);i++){if(pick){const q=pick.qs[0];answer(q.pickN?(q.opts||q.a).slice(0,${k}).map(x=>x[0]):'');}else if(S.pending.length)pushPending();else resolveTop();}0`);
    h.log('en dessous',k,'exil',await h.js(`Z('p1','exile').map(e=>e.card.name).join(', ')||'vide'`),'| bibliothèque',await h.js(`Z('p1','library').length`));
  };
  await run(0);await run(1);
  h.log('jouable',await h.js(`Z('p1','exile').every(e=>!!permission(e.card,e.id,'exile','p1'))`));
};
