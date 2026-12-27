// Contamination : un terrain engagé pour du mana produit un seul {B} (106.12b, 614.1a)
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.mpool={};S.manaChoice=null;S.active='p1';S.phase='main1';pick=null;0`);
  const tap=(u)=>{h.js(`render();{const o=compute(S).X.objs['${u}'];doManaAb('${u}',o.abilities.findIndex(a=>a.kind==='mana'));}render();0`);if(h.js('!!S.manaChoice?.ord'))h.js(`{const mc=S.manaChoice;delete S.manaChoice;doManaAb(mc.u,mc.i,mc.picks,{ord:0});}render();0`);if(h.js('!!S.manaChoice'))h.log('choix demandé');return h.js(`poolText('p1')`);};
  reset();await h.add('Contamination','battlefield','p2');
  for(const n of ['Plains','Shivan Reef','Azorius Chancery','Sol Ring']){const u=await h.add(n);h.js(`S.mpool={};S.perms.find(x=>x.uid==='${u}').tapped=false;0`);h.log(n,'->',tap(u));}
  reset();await h.add('Contamination','battlefield','p2');await h.add('Mana Reflection');
  let u=await h.add('Forest');h.log('avec Mana Reflection ->',tap(u));
  reset();await h.add('Contamination','battlefield','p2');
  const az=await h.add('Azorius Chancery');await h.add('Forest');h.js(`S.perms.find(x=>x.uid==='${az}').tapped=false;0`);
  h.log('paiement auto {B}{B} :',h.js(`payable('p1','{B}{B}',0,compute(S).X).ok`),'; {W} :',h.js(`payable('p1','{W}',0,compute(S).X).ok`),'; {3} :',h.js(`payable('p1','{3}',0,compute(S).X).ok`));
  reset();await h.add('Contamination','battlefield','p2');await h.add('Plains','battlefield','p2');
  const st=await h.add('Fellwar Stone');h.log('Fellwar Stone ->',tap(st));
};
