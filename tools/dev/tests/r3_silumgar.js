// Silumgar : chaque Dragon qui attaque donne -1/-1 aux créatures du joueur défenseur seulement (508.1, 611.2c).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];0`);
  const sil=await h.add('Silumgar, the Drifting Death','battlefield','p1');
  const d=await h.add('Grizzly Bears','battlefield','p2');
  const e=await h.add('Hill Giant','battlefield','p1');
  h.js(`S.active='p1';S.phase='attack';S.stack=[];S.pending=[];0`);
  const pt=u=>h.js(`(()=>{const o=compute(S).X.objs['${u}'];return o.p+'/'+o.t})()`);
  h.log('avant',await pt(d),await pt(e));
  h.js(`atkSel={'${sil}':'p2'};exSel={};declareAttackers(true);0`);
  h.js(`pushPending();0`);
  h.js(`for(let i=0;i<5&&S.stack.length;i++)resolveTop();0`);
  h.log('après 1 attaque : défenseur',await pt(d),'; allié',await pt(e));
};
