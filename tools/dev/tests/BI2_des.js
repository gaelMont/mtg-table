// Vexing Puzzlebox : capacité de mana qui lance un d20 (605.3b, 706), activée à la main ou payée automatiquement.
module.exports=async(W,h)=>{
  h.js('S.perms=[];S.mpool={};0');const u=await h.add('Vexing Puzzlebox','battlefield','p1');
  const ctr=()=>h.js(`S.perms.find(p=>p.uid==='${u}').counters.charge||0`);
  const res=()=>h.js(`for(let i=0;i<5&&(S.stack.length||S.pending.length);i++){pushPending();if(S.stack.length)resolveTop();}0`);
  h.js(`window.__r=Math.random;Math.random=()=>0.6;S.prio='p1';0`);
  h.js(`doManaAb('${u}',compute(S).X.objs['${u}'].abilities.findIndex(a=>a.kind==='mana'),['G'])`);await res();
  h.log('à la main',ctr(),h.js(`S.perms.find(p=>p.uid==='${u}').tapped`));
  h.js(`S.perms.find(p=>p.uid==='${u}').tapped=false;0`);
  h.js(`S.mpool={};const X=compute(S).X;const r2=payable('p1','{1}',0,X,null,'',[]);autoPay('p1',r2,X);window.__p=[r2.ok,(r2.sources||[]).map(s=>[s.name,s.roll])];0`);h.log(h.js('JSON.stringify(window.__p)'));await res();
  h.log('paiement auto',ctr());
  h.js(`Math.random=window.__r;0`);
};
