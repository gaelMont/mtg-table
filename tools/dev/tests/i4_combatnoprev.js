// Questing Beast : les blessures de combat infligées par les créatures de son contrôleur ne peuvent pas être prévenues (615, 120).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='combat';S.turn=5;0`);
  const q=await h.add('Questing Beast','battlefield','p1');
  const a=await h.add('Grizzly Bears','battlefield','p1');
  const b=await h.add('Grizzly Bears','battlefield','p2');
  const t=(u,combat)=>h.js(`(()=>{const X=compute(S).X;return cantPrev(srcOfObj(X.objs['${u}']),'P:p2',X,${combat})?'non prévenable':'prévenable'})()`);
  h.log('Ours allié, combat :',await t(a,true));
  h.log('Ours allié, hors combat :',await t(a,false));
  h.log('Ours adverse, combat :',await t(b,true));
  h.log('Bête, combat :',await t(q,true));
};
