// River of Tears : {U}, ou {B} si le contrôleur a joué un terrain ce tour-ci
module.exports=async(W,h)=>{
  const id=await h.add('River of Tears','battlefield','p1');
  const u=()=>h.js(`(()=>{const p=S.perms.find(x=>x.uid===${JSON.stringify(id)});const a=p.card.abilities.find(x=>x.kind==='mana');return manaUnits(a,compute(S).X,'p1',p.uid,null).join(',')})()`);
  h.log('aucun terrain joué',await u());
  h.js(`((S.ts??={}).landsBy??={}).p2=1;0`);
  h.log('l\'adversaire a joué un terrain',await u());
  h.js(`S.ts.landsBy.p1=1;0`);
  h.log('p1 a joué un terrain',await u());
  h.js(`newTurn();0`);
  h.log('nouveau tour',await u());
};
