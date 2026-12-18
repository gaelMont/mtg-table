// Yusri : nombre choisi de pièces, une carte par tirage gagné, 2 blessures par tirage perdu, sorts gratuits si 5 gagnés (705.2, 118.9)
module.exports=async(W,h)=>{
  const y=await h.add('Yusri, Fortune\'s Flame','battlefield','p1');
  const go=async(num,coinVal)=>{
    h.js(`Z('p1','library').length=0;Z('p1','hand').length=0;P_('p1').life=40;S.ts.freeHand={};S.stack=[];S.pending=[];0`);
    for(let i=0;i<8;i++)await h.add('Forest','library','p1');
    h.js(`window.__r=Math.random;Math.random=()=>${coinVal};S.active='p1';emit({type:'attacks',uid:'${y}'});pushPending();resolveTop();0`);
    for(let i=0;i<4&&h.js(`!!pick`);i++){const q=h.js(`pick.qs[pick.i].key`);h.js(q.startsWith('cp:')?`answer(${num})`:`answer([pick.qs[pick.i].opts[0][0]])`);}
    h.js(`Math.random=window.__r;0`);
    return h.js(`'main '+Z('p1','hand').length+', PV '+P_('p1').life+', gratuit '+!!S.ts.freeHand?.p1`);
  };
  h.log('3 pièces toutes gagnées :',await go(3,0.1));
  h.log('4 pièces toutes perdues :',await go(4,0.9));
  h.log('5 pièces toutes gagnées :',await go(5,0.1));
  h.log('5 pièces toutes perdues :',await go(5,0.9));
  // coût d'un sort de la main quand l'effet est actif
  h.js(`S.ts.freeHand={p1:1};pick=null;0`);
  const id=await h.add('Wrath of God','hand','p1');
  h.js(`openCheck(Z('p1','hand').find(x=>x.card.name==='Wrath of God').card,'p1','cast',null,null,'${id}');0`);
  h.log('Wrath of God, coût :',h.js(`String(costOf(pick))`));
};
