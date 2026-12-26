// Superior Spider-Man : copie d'une carte de cimetière (707.2) puis exil réflexif (603.12).
module.exports=async(W,h)=>{
  const g=await h.add('Grizzly Bears','graveyard','p2');
  const s=await h.add('Superior Spider-Man','battlefield','p1');
  h.js(`S.perms.find(p=>p.uid==='${s}').card.abilities;0`);
  h.js(`enterWithChoices(S.perms.find(p=>p.uid==='${s}'),compute(S).X);0`);
  h.log('choix',h.js(`pick?pick.qs[0].opts.map(o=>o[1]).join('|'):'aucun'`));
  h.js(`answer(['${g}']);0`);
  h.log('copie',h.js(`(()=>{const o=compute(S).X.objs['${s}'];return[o.name,o.p,o.t,o.sub.join(' '),o.super.length].join(', ')})()`));
  h.js(`pushPending();resolveTop();0`);
  h.log('cimetière p2',h.js(`Z('p2','graveyard').length`),'exil p2',h.js(`Z('p2','exile').map(e=>e.card.name).join()`));
};
