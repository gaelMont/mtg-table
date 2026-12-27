// Autonomous Assembler : marqueur +1/+1 sur un Ouvrier-assemblage que tu contrôles seulement
module.exports=async(W,h)=>{
  h.js(`S.active='p1';S.phase='main1';0`);
  const a=await h.add('Autonomous Assembler','battlefield','p1');await h.add('Autonomous Assembler','battlefield','p2');await h.add('Grizzly Bears','battlefield','p1');
  h.log('légales :',h.js(`(()=>{const X=compute(S).X,p=S.perms.find(x=>x.uid==='${a}'),ac=p.card.activations[0];return Object.values(X.objs).filter(x=>match(x,ac.target,X,{controller:'p1',src:'${a}'})).map(x=>x.name+' '+x.controller).join(', ')})()`));
  h.js(`const p=S.perms.find(x=>x.uid==='${a}'),ac=p.card.activations[0];S.stack.push({uid:'s1',kind:'ability',name:p.card.name,text:ac.label,card:p.card,controller:'p1',src:p.card,srcUid:p.uid,actions:ac.actions,targets:['${a}'],units:[{targets:['${a}'],parts:[],actions:ac.actions,target:ac.target,duration:'perm'}],target:ac.target,parts:[],duration:'perm'});resolveTop({});0`);
  h.log('marqueurs :',h.js(`JSON.stringify(S.perms.find(x=>x.uid==='${a}').counters)`));
};
