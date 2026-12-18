// Vaevictis Asmadi : chaque joueur sacrifie la cible, puis révèle le dessus et le met sur le champ si c'est un permanent
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];for(const p of S.players){Z(p.id,'library').length=0;Z(p.id,'graveyard').length=0;}0`);
  await h.add('Vaevictis Asmadi, the Dire','battlefield','p1');
  const a=await h.add('Grizzly Bears','battlefield','p1');
  const b=await h.add('Hill Giant','battlefield','p2');
  await h.add('Forest','library','p1');
  await h.add('Lightning Bolt','library','p2');
  h.js(`{const X=compute(S).X;const so={name:'Vaevictis',controller:'p1',srcUid:null,card:{name:'Vaevictis'},params:{},kind:'ability'};const ab=S.perms.find(q=>q.card.name==='Vaevictis Asmadi, the Dire').card.abilities.find(x=>x.kind==='triggered');runActions(ab.do,so,X,['${a}','${b}'],{},'k');}0`);
  const names=pid=>h.js(`S.perms.filter(p=>p.controller==='${pid}').map(p=>p.card.name).sort().join(',')`);
  h.log('p1 champ :',names('p1'));h.log('p2 champ :',names('p2'));
  h.log('p2 dessus bibliothèque :',h.js(`Z('p2','library').map(e=>e.card.name).join(',')`));
  h.log('cimetières :',h.js(`Z('p1','graveyard').length+' '+Z('p2','graveyard').length`));
};
