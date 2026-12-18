// mayLook sur le dessus de la bibliothèque : « regarder » (Lens of Clarity) et « révélée » (Lantern of Insight)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];0`);
  h.js(`Z('p1','library').length=0;Z('p2','library').length=0;0`);
  await h.add('Forest','library','p1');await h.add('Island','library','p2');
  const v=(a,b)=>h.js(`const v=libTopSee('${a}','${b}');v?v.name+(v.pub?' (publique)':' (privée)'):'rien'`);
  h.log('sans règle : p1 voit p1 :',await v('p1','p1'),'; p2 voit p1 :',await v('p1','p2'));
  const lens=await h.add('Lens of Clarity','battlefield','p1');
  h.log('Lens of Clarity : p1 voit p1 :',await v('p1','p1'),'; p2 voit p1 :',await v('p1','p2'),'; p1 voit p2 :',await v('p2','p1'));
  h.log('note p1 :',h.js(`libTopNote('p1','p1').replace(/<[^>]+>/g,'')`));
  h.js(`S.perms=S.perms.filter(x=>x.uid!=='${lens}');0`);
  await h.add('Lantern of Insight','battlefield','p2');
  h.log('Lantern : p1 voit p1 :',await v('p1','p1'),'; p2 voit p1 :',await v('p1','p2'),'; p1 voit p2 :',await v('p2','p1'));
  h.log('note p2 :',h.js(`libTopNote('p1','p2').replace(/<[^>]+>/g,'')`));
};
