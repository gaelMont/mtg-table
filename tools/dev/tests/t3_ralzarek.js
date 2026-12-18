// Ral Zarek -7 : cinq pièces, un tour supplémentaire par face (pièce truquée : F,P,F,F,P => 3 faces).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.extraTurns=[];S.active='p1';S.phase='main1';0`);
  const r=await h.add('Ral Zarek','battlefield','p1');
  h.js(`S.perms.find(p=>p.uid==='${r}').counters.loyalty=7;0`);
  h.js(`globalThis.__seq=[.1,.9,.2,.3,.8];globalThis.__r=Math.random;Math.random=()=>__seq.length?__seq.shift():.9;0`);
  h.js(`openCheck(null,null,'ability','${r}',2);pick.sel={};render();doStack();0`);
  h.js(`resolveTop();0`);
  while(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.a?q.a[0][0]:'yes')})`);}
  h.js(`Math.random=__r;0`);
  h.log('tours supplémentaires',h.js(`(S.extraTurns||[]).join(',')`),'loyauté',h.js(`S.perms.find(p=>p.uid==='${r}')?.counters.loyalty??'mort'`));
};
