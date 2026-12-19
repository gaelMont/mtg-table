// Phylactery Lich : en arrivant, marqueur phylactery sur un artefact que tu contrôles (614.12) ; sans permanent marqué, sacrifice (603.8).
module.exports=async(W,h)=>{
  const ctr=u=>h.js(`S.perms.find(x=>x.uid==='${u}')?.counters?.phylactery||0`);
  const lichIn=()=>h.js(`S.perms.some(x=>x.card.name==='Phylactery Lich')`);
  const settle=()=>h.js(`stateTriggers();pushPending();let n=0;while(S.stack.length&&n++<6)resolveTop();render();0`);
  // 1) avec deux artefacts (un à toi, un adverse) : seul le tien est proposé
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';S.phase='main1';0`);
  const a1=await h.add('Sol Ring','battlefield','p1');const a2=await h.add('Sol Ring','battlefield','p2');
  const l=await h.add('Phylactery Lich','battlefield','p1');
  h.js(`pick=null;enterWithChoices(S.perms.find(x=>x.uid==='${l}'),compute(S).X);0`);
  h.log('choix proposés :',h.js(`pick?pick.qs[0].a.length:0`));
  h.js(`pick.A.cc='${a1}';pick.done(pick.A);pick=null;render();0`);settle();
  h.log('marqueur sur mon artefact',await ctr(a1),'sur l\'artefact adverse',await ctr(a2),'; Lich présent',await lichIn());
  // 2) l'artefact marqué quitte le champ de bataille : Lich sacrifié
  h.js(`removePerm0('${a1}','gy',compute(S).X);render();0`);settle();
  h.log('artefact marqué parti : Lich présent',await lichIn());
  // 3) aucun artefact à marquer : Lich sacrifié
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;0`);
  const l2=await h.add('Phylactery Lich','battlefield','p1');
  h.js(`enterWithChoices(S.perms.find(x=>x.uid==='${l2}'),compute(S).X);render();0`);settle();
  h.log('sans artefact : Lich présent',await lichIn());
};
