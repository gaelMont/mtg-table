// Steward of Solidarity : épuiser en coût d'activation (701.43a, 701.43b)
module.exports=async(W,h)=>{
  h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const sw=await h.add('Steward of Solidarity','battlefield','p1');
  h.js(`S.perms.find(p=>p.uid==='${sw}').sick=false;openCheck(null,null,'ability','${sw}',0);render();doStack();if(S.stack.length)resolveTop();render();0`);
  const st=()=>h.js(`const p=S.perms.find(x=>x.uid==='${sw}');(p.tapped?'engagé':'dégagé')+(p.noUntapNext?'+épuisé':'')+' ; jetons '+S.perms.filter(x=>x.card.token).map(x=>x.card.name).join(', ')`);
  h.log(st());
};
