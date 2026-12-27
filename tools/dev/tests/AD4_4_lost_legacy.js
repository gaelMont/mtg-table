// Lost Legacy : le nom choisi ne peut être ni un artefact ni un terrain (201.3)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];0`);
  for(const n of ['Sol Ring','Forest','Grizzly Bears'])await h.add(n,'hand','p2');
  const s=await h.add('Lost Legacy','hand','p1');
  await h.jsa(`const l=takeCard('${s}');const c=l.e.card;S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,card:c,controller:'p1',src:{controller:'p1',colors:c.colors,types:c.types},units:[{...c.spell,targets:['P:p2']}],params:{}});resolveTop();render();`);
  for(const n of ['Sol Ring','Forest','Grizzly Bears'])h.log(n,h.js(`(()=>{if(!pick)return 'pas de question';const q=pick.qs[pick.i];if(!q.nameFilter)return 'autre question';const ok=nameAllowed(${JSON.stringify(n)},q.nameFilter);answer(${JSON.stringify(n)});return ok?'accepté':'refusé'})()`));
};
