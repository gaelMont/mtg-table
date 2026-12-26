// The Soul Stone : rien à l'entretien tant qu'elle n'est pas attelée, puis la capacité ∞.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='upkeep';0`);
  const s=await h.add('The Soul Stone','battlefield','p1');
  await h.add('Grizzly Bears','graveyard','p1');
  const up=()=>h.js(`S.pending=[];(()=>{emit({type:'step',step:'upkeep',player:'p1'},compute(S).X);return S.pending.length})()`);
  h.log('non attelée, déclenchements',up());
  h.js(`(()=>{const so={srcUid:'${s}',controller:'p1',name:'x',params:{}};runActions([{do:'harness'}],so,compute(S).X,[],{},'h');return 0})()`);
  h.log('attelée',h.js(`!!S.perms.find(p=>p.uid==='${s}').harnessed`),'déclenchements',up());
};
