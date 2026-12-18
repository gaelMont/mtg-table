// Archangel of Tithes : coût {1} par attaquant contre son contrôleur tant qu'elle est dégagée (508.1h) ; {1} par bloqueur tant qu'elle attaque (509.1d).
module.exports=async(W,h)=>{
  const tax=sel=>h.js(`(()=>{const X=compute(S).X;atkSel=${sel};return taxTotal(X).cost||'aucun'})()`);
  const btax=sel=>h.js(`(()=>{const X=compute(S).X;blkSel=${sel};return JSON.stringify(blockTaxes(X).map(t=>t.pid+':'+t.gen))})()`);
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='attack';S.turn=3;S.combat=null;0`);
  const ar=await h.add('Archangel of Tithes','battlefield','p2');
  const a1=await h.add('Grizzly Bears','battlefield','p1'),a2=await h.add('Grizzly Bears','battlefield','p1');
  h.log('2 attaquants, Archangel dégagé :',await tax(`{'${a1}':'p2','${a2}':'p2'}`));
  h.js(`S.perms.find(p=>p.uid==='${ar}').tapped=true;0`);
  h.log('Archangel engagé :',await tax(`{'${a1}':'p2','${a2}':'p2'}`));
  h.js(`S.perms.find(p=>p.uid==='${ar}').tapped=false;0`);
  h.log('1 attaquant contre p1 (pas son contrôleur) :',await tax(`{'${a1}':'p1'}`));
  h.js(`S.perms.forEach(p=>p.tapped=false);S.active='p2';0`);
  const d1=await h.add('Grizzly Bears','battlefield','p1'),d2=await h.add('Grizzly Bears','battlefield','p1');
  h.log('Archangel n\'attaque pas, 2 bloqueurs :',await btax(`{'${d1}':'${a1}','${d2}':'${a2}'}`));
  h.js(`atkSel={'${ar}':'p1'};declareAttackers(true);0`);
  h.log('Archangel attaque, 2 bloqueurs :',await btax(`{'${d1}':'${ar}','${d2}':'${ar}'}`));
};
