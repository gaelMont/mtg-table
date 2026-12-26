// Oath of Teferi : deux activations de loyauté par tour (non cumulable), trois avec The Chain Veil ; exil puis retour à la prochaine étape de fin.
module.exports=async(W,h)=>{
  const run=()=>{h.js(`pushPending();render();0`);for(let i=0;i<8&&(h.js(`S.stack.length`)||h.js(`!!pick`));i++){if(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.opts?q.opts[0][0]:'yes')});pushPending();render();0`);}else h.js(`resolveTop();0`);}};
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';S.turn=3;0`);
  const l=await h.add('Liliana of the Dark Realms','battlefield','p1');
  const left=()=>{let n=0;h.js(`window.__p=S.perms.find(p=>p.uid==='${l}');window.__s=[__p.pwUsed,__p.pwN];0`);while(n<6&&h.js(`render();!pwBlocked(__p)`)){h.js(`pwMark(__p);0`);n++;}h.js(`__p.pwUsed=__s[0];__p.pwN=__s[1];0`);return n;};
  h.log('sans Oath :',left());
  await h.add('Oath of Teferi','battlefield','p1');h.log('un Oath :',left());
  await h.add('Oath of Teferi','battlefield','p1');h.log('deux Oath :',left());
  h.js(`const p=S.perms.find(p=>p.uid==='${l}');p.pwExtra=S.turn;p.pwExtraN=1;0`);h.log('Oath + Chain Veil :',left());
  h.js(`S.perms=[];S.stack=[];0`);
  const b=await h.add('Grizzly Bears','battlefield','p1');
  const o=await h.add('Oath of Teferi','hand','p1');
  h.js(`const c=takeCard('${o}');cardToBattlefield(c.e,'p1');render();pushPending();0`);run();
  h.log('exilé :',h.js(`Z('p1','exile').map(e=>e.card.name).join(',')`));
  h.js(`S.perms=S.perms.filter(p=>p.card.name!=='Oath of Teferi');S.pending=[];enterStep('end');pushPending();render();0`);run();
  h.log('retour (Oath parti) :',h.js(`S.perms.map(p=>p.card.name).join(',')`));
};
