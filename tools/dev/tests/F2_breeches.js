// Breeches : exile le dessus de chaque adversaire blessé, jouable ce tour avec n'importe quel mana
module.exports=async(W,h)=>{
  const b=await h.add('Breeches, Brazen Plunderer','battlefield','p1');
  h.js(`S.players.forEach(p=>Z(p.id,'library').length=0);0`);
  const c=await h.add('Grizzly Bears','library','p2');await h.add('Hill Giant','library','p1');
  h.js(`emit({type:'damagedAll',pairs:[{toPlayer:'p2',sources:['${b}'],combat:true}]},compute(S).X);pushPending();resolveTop({});0`);
  h.log('exil p2',h.js(`Z('p2','exile').map(e=>e.card.name).join()`),'exil p1',h.js(`Z('p1','exile').length`));
  const perm=()=>h.js(`JSON.stringify((q=>q&&{any:q.anyMana||0})(permission(Z('p2','exile')[0].card,Z('p2','exile')[0].id,'exile','p1')))`);
  h.log('permission',perm());h.log('p2',h.js(`String(!!permission(Z('p2','exile')[0].card,Z('p2','exile')[0].id,'exile','p2'))`));
};
