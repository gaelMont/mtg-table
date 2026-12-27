// Initiative : le vol par blessures de combat est une capacité déclenchée sur la pile (726.2), une seule par joueur attaquant.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p2';S.phase='combat';S.initiative='p1';render();0`);
  const a=await h.add('Grizzly Bears','battlefield','p2');const b=await h.add('Serra Angel','battlefield','p2');
  h.js(`const X=compute(S).X;dmgBatch={};dealDmg(srcOfObj(X.objs['${a}']),'P:p1',2,true,X);dealDmg(srcOfObj(X.objs['${b}']),'P:p1',4,true,X);flushBatch(X);render();0`);
  const st=()=>`initiative ${h.js('S.initiative')}, en attente ${h.js(`S.pending.filter(t=>t.srcName==='Initiative').map(t=>t.controller).join()`)||'rien'}`;
  h.log('après les blessures :',st());
  h.js(`pushPending();resolveTop();render();0`);h.log('après résolution :',st());
  h.log(h.js(`S.log.filter(l=>/initiative/.test(l)).slice(-3).join(' // ')`).slice(0,300));
};
