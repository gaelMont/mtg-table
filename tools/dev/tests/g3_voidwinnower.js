// Void Winnower : les adversaires ne peuvent ni lancer de sorts de valeur de mana paire (0 compris) ni bloquer avec des créatures de valeur de mana paire.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p2';S.phase='main1';0`);
  const vw=await h.add('Void Winnower','battlefield','p1');
  const can=async(n,pid)=>{h.js(`pick=null;0`);const id=await h.add(n,'hand',pid);const r=h.js(`(()=>{openCheck(Z('${pid}','hand').find(x=>x.card.name===${JSON.stringify(n)}).card,'${pid}','cast',null,null,'${id}');return timing(pick.card,pick.player,pick.kind,pick.act,pick.srcUid).ok;})()`);h.js(`pick=null;Z('${pid}','hand').length=0;0`);return r?'lançable':'interdit';};
  h.log('adversaire, Éclair (1)',await can('Lightning Bolt','p2'),'; Ours (2)',await can('Grizzly Bears','p2'),'; Hill Giant (4)',await can('Hill Giant','p2'),'; Wrath of God (4)',await can('Wrath of God','p2'),'; Ancestral Recall (1)',await can('Ancestral Recall','p2'));
  h.log('adversaire, Black Lotus (0)',await can('Black Lotus','p2'));
  h.js(`S.active='p1';0`);
  h.log('contrôleur, Ours (2)',await can('Grizzly Bears','p1'));
  const blk=async(n)=>{const b=await h.add(n,'battlefield','p2');const a=await h.add('Grizzly Bears','battlefield','p1');
    const r=h.js(`(()=>{const X=compute(S).X;return canBlock(S.perms.find(x=>x.uid==='${b}'),X.objs['${b}'],X.objs['${a}'],X).length})()`);return r?'ne peut pas bloquer':'peut bloquer';};
  h.log('bloqueur adverse Ours (2)',await blk('Grizzly Bears'),'; Elvish Mystic (1)',await blk('Elvish Mystic'));
  h.js(`S.perms=S.perms.filter(p=>p.card.name==='Void Winnower');0`);
  const vo=await h.add('Wall of Omens','battlefield','p1');
  const b3=await h.add('Phyrexian Rager','battlefield','p2');
  h.log('bloqueur adverse Phyrexian Rager (3)',h.js(`(()=>{const X=compute(S).X;return canBlock(S.perms.find(x=>x.uid==='${b3}'),X.objs['${b3}'],X.objs['${vo}'],X).length?'ne peut pas bloquer':'peut bloquer'})()`));
};
