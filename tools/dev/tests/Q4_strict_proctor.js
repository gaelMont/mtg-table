// Strict Proctor : déclencheur causé par une arrivée, contrecarré sauf paiement de {2} (603.3b).
module.exports=async(W,h)=>{
  await h.add('Strict Proctor','battlefield','p1');
  const e=await h.add('Voldaren Epicure','battlefield','p2');
  h.js(`S.pending=[];emit({type:'etb',uid:'${e}',player:'p2'});0`);
  h.log('en attente',h.js(`S.pending.map(t=>t.srcName).join(' | ')`));
  h.js(`pushPending();0`);
  h.log('pile (haut en dernier)',h.js(`S.stack.map(x=>x.name).join(' | ')`));
  h.js(`resolveTop();0`);
  for(let g=0;g<4&&h.js(`!!pick`);g++){h.js(`answer(['notpaid']);0`);}
  h.log('pile après',h.js(`S.stack.length`),'sang',h.js(`S.perms.filter(p=>p.card.name==='Blood').length`),'vie p1',h.js(`P_('p1').life`));
  await h.add('Island','battlefield','p2');await h.add('Island','battlefield','p2');h.js(`S.stack=[];S.pending=[];emit({type:'etb',uid:'${e}',player:'p2'});pushPending();resolveTop();0`);for(let g=0;g<4&&h.js(`!!pick`);g++){h.js(`answer(['paid']);0`);}
  h.js(`resolveTop();0`);h.log('payé : sang',h.js(`S.perms.filter(p=>p.card.name==='Blood').length`));
};
