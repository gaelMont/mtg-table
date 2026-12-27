// Ixidron : les autres créatures non-jeton passent face cachée en arrivant ; recto verso exclues (712.16).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';S.turn=5;0`);
  await h.add('Grizzly Bears','battlefield','p1');
  await h.add('Willbender','battlefield','p2');
  await h.add('Delver of Secrets','battlefield','p2');
  const i=await h.add('Ixidron','hand','p1');
  h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${i}').card,'p1','cast',null,null,'${i}');pick.force=true;pick.valid=false;doStack();resolveTop();render();0`);
  h.log(h.js(`Object.values(compute(S).X.objs).map(o=>(o.name||'(cachée)')+' '+o.p+'/'+o.t).join(' ; ')`));
  h.log('retournable',h.js(`S.perms.filter(p=>p.faceDown).map(p=>p.card.name+':'+(p.turnUp?p.turnUp.k:'non')).join(' ')`));
};
