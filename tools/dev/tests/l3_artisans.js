// Faerie Artisans : copie artefact d'une créature non-jeton d'un adversaire, puis exil des autres jetons créés avec elle (111.1, 707.2)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];0`);
  await h.add('Faerie Artisans','battlefield','p1');
  const toks=()=>h.js(`S.perms.filter(q=>q.card.token).map(q=>q.card.name+'/'+q.controller+'/'+(q.card.types.includes('Artifact')?'art':'-')).sort().join(',')||'aucun'`);
  const enter=async(name,pid)=>{const u=await h.add(name,'battlefield',pid);h.js(`emit({type:'etb',uid:'${u}'});pushPending();0`);for(let i=0;i<6&&h.js(`S.stack.length`);i++){h.js(`resolveTop();0`);while(h.js(`!!pick`))h.js(`answer(pick.qs[pick.i].opts?[pick.qs[pick.i].opts[0][0]]:'yes')`);}return u;};
  await enter('Grizzly Bears','p2');h.log('1re créature adverse',await toks());
  await enter('Hill Giant','p2');h.log('2e créature adverse',await toks());
  await enter('Runeclaw Bear','p1');h.log('créature à moi (aucun effet)',await toks());
};
