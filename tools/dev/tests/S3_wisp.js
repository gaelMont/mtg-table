// Slitherwisp : autre sort avec le flash uniquement
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  await h.add('Slitherwisp','battlefield','p1');
  for(const n of ['Ambush Viper','Grizzly Bears']){const c=await h.jsa(`const c=await dbCard(${JSON.stringify('X')}.replace('X',${JSON.stringify(n)}));S.pending=[];emit({type:'cast',player:'p1',card:clone(c),cid:'x'},compute(S).X);return S.pending.length;`);h.log(n,c);}
};
