// Trinisphere : un sort coûte au moins 3 mana tant qu'elle est dégagée (601.2f), appliqué après les augmentations et réductions.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';S.phase='main1';0`);
  const cost=async(n,pid='p1')=>{h.js(`pick=null;0`);const id=await h.add(n,'hand',pid);h.js(`openCheck(Z('${pid}','hand').find(x=>x.card.name===${JSON.stringify(n)}).card,'${pid}','cast',null,null,'${id}');0`);
    const r=h.js(`costOf(pick)+' | '+(pick.costNotes||[]).filter(x=>/601.2f/.test(x)).length+' note'`);h.js(`pick=null;Z('${pid}','hand').length=0;0`);return r;};
  const tri=await h.add('Trinisphere','battlefield','p2');
  h.log('Éclair (1 mana) :',await cost('Lightning Bolt'));
  h.log('Ours (2 mana) :',await cost('Grizzly Bears'));
  h.log('Wrath of God (4 mana) :',await cost('Wrath of God'));
  h.log('Adversaire, Éclair :',await cost('Lightning Bolt','p2'));
  h.log('Ancestral Recall :',await cost('Ancestral Recall'),'; Mana Leak :',await cost('Mana Leak'));
  h.js(`S.perms.find(p=>p.uid===${JSON.stringify(tri)}).tapped=true;render();0`);
  h.log('Trinisphere engagée, Éclair :',await cost('Lightning Bolt'));
  h.js(`S.perms.find(p=>p.uid===${JSON.stringify(tri)}).tapped=false;render();0`);
  await h.add('Sphere of Resistance','battlefield','p1');
  h.log('Avec Sphere of Resistance, Éclair :',await cost('Lightning Bolt'),'; Ours :',await cost('Grizzly Bears'));
  h.js(`S.loop={kind:'freeHand',pid:'p1',castFree:true,castable:[],n:1,zone:'hand',order:['p1'],idx:0};0`);
  const id=await h.add('Lightning Bolt','hand','p1');h.js(`S.loop.castable=[${JSON.stringify(id)}];openCheck(Z('p1','hand').find(x=>x.card.name==='Lightning Bolt').card,'p1','cast',null,null,'${id}');0`);
  h.log('Sort lancé sans payer son coût de mana :',h.js(`costOf(pick)`),'(le coût de {0} devient {3})');
};
