// Unstoppable Slasher : meurt sans marqueur, revient engagée avec 2 marqueurs étourdissement ; avec un marqueur, reste au cimetière
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];0`);
  const kill=(u)=>{h.js(`{const X=compute(S).X;destroyPerm&&0;}0`);};
  const run=async(withCtr)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];Z('p1','graveyard').length=0;0`);
    const u=await h.add('Unstoppable Slasher','battlefield','p1');
    if(withCtr)h.js(`S.perms.find(p=>p.uid==='${u}').counters['+1/+1']=1;0`);
    h.js(`{const X=compute(S).X;const so={name:'t',controller:'p2',srcUid:null,card:{name:'t'},params:{},kind:'spell'};runActions([{do:'destroy',to:'self'}],{...so,srcUid:'${u}'},X,[],{},'k');}0`);
    h.js(`pushPending();0`);h.js(`for(let i=0;i<5&&S.stack.length;i++){resolveTop();pushPending();}0`);
    return h.js(`(()=>{const p=S.perms.find(x=>x.card.name==='Unstoppable Slasher');return p?('champ de bataille, '+(p.tapped?'engagée':'dégagée')+', étourdissement '+(p.counters.stun||0)):'cimetière : '+Z('p1','graveyard').filter(e=>e.card.name==='Unstoppable Slasher').length})()`);
  };
  h.log('sans marqueur :',await run(false));
  h.log('avec un marqueur :',await run(true));
};
