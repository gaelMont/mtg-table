// « vous pouvez piocher... » : pas de « payer » devant un coût-action (118.12)
module.exports=async(W,h)=>{
  const q=a=>h.js(`(()=>{const c=actCost(${JSON.stringify(a)});return c.q+' ? ['+c.yes+']'})()`);
  h.log(q({cost:'piocher 1 carte',pc:{extra:[{kind:'draw'}]}}));
  h.log(q({cost:'Discard<1/Card>'}));
  h.log(q({cost:'collectEvidence',pc:{extra:[{kind:'collectEvidence',n:4}]}}));
  h.log(q({cost:'PayLife<2>'}));
  h.log(q({cost:'{2}{U}'}));
  h.js(`S.perms=[];S.stack=[];S.pending=[];0`);
  const u=await h.add('Moon-Circuit Hacker','battlefield','p1');
  h.js(`const p=S.perms.find(x=>x.uid==='${u}');S.pending=[{uid:'t1',srcUid:p.uid,src:p,srcName:p.card.name,controller:'p1',ab:p.card.abilities[1],ev:{}}];pushPending();resolveTop();0`);
  h.log('question :',h.js(`pick.qs[pick.i].q`));
};
