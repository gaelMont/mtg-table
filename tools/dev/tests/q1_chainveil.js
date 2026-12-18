// The Chain Veil : une capacité de loyauté de plus par planeswalker (606.3) et perte de 2 PV à la fin du tour sans activation (603.4).
module.exports=async(W,h)=>{
  const ab=async(u,i)=>{h.js(`pick=null;S.stack=[];openCheck(null,null,'ability','${u}',${i});render();0`);if(!h.js(`!!pick.valid`)){h.js(`pick=null;0`);return 'refus';}h.js(`doStack();0`);if(!h.js(`S.stack.length`)){h.js(`pick=null;0`);return 'refus';}h.js(`resolveTop();0`);
    for(let g=0;g<6&&h.js(`!!(pick&&pick.qs)`);g++){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):q.a?[q.a[0][0]]:'yes')})`);}return 'ok';};
  const loy=u=>h.js(`S.perms.find(p=>p.uid==='${u}').counters.loyalty`);
  const pv=()=>h.js(`S.players.find(p=>p.id==='p1').life`);
  const endStep=()=>{h.js(`S.active='p1';emit({type:'step',step:'end',player:'p1'});pushPending();0`);for(let i=0;i<4&&h.js(`S.stack.length`);i++)h.js(`resolveTop();0`);};
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';S.ts.actv=[];0`);
  const cv=await h.add('The Chain Veil','battlefield','p1');
  const tz=await h.add('Tezzeret, Betrayer of Flesh','battlefield','p1');
  h.js(`S.perms.find(p=>p.uid==='${tz}').counters.loyalty=8;0`);
  for(const c of ['Forest','Island','Plains','Swamp'])await h.add(c,'library','p1');
  const v0=pv();
  h.log('A aucune activation : fin de tour');endStep();h.log(' PV',pv()-v0);
  h.log('B +1 :',await ab(tz,0),'loyaute',loy(tz));
  h.js(`S.ts.actv=S.ts.actv||[];0`);
  h.log('C 2e activation sans Veil :',await ab(tz,0),'loyaute',loy(tz));
  h.log('D fin de tour apres une activation');endStep();h.log(' PV',pv()-v0);
  h.js(`runActions([{do:'loyaltyExtra'}],{controller:'p1',srcUid:'${cv}'},compute(S).X,[],{},'k');0`);
  h.log('E apres le Veil : 2e activation',await ab(tz,0),'loyaute',loy(tz));
  h.log('F 3e activation :',await ab(tz,0),'loyaute',loy(tz));
};
