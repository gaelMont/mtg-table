// Thousand-Year Elixir : les créatures qu'on contrôle activent leurs capacités {T} comme si elles avaient la célérité (302.6)
module.exports=async(W,h)=>{
  const can=(uid,pid)=>h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${uid}');const c=p.card;const act=c.activations[0];S.active='${pid}';S.phase='main1';S.stack=[];pick={mode:'ability',card:c,player:'${pid}',srcUid:'${uid}',act};const t=timing(c,'${pid}','ability',act,'${uid}');pick=null;return t.ok?'autorisé':'interdit : '+t.L.filter(x=>x[0]==='no').map(x=>x[1].slice(0,45)).join('|')})()`);
  const sick=(uid)=>h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${uid}');p.ctlSince={[compute(S).X.objs[p.uid].controller]:S.turn};p.tapped=false;return 0})()`);
  const a=await h.add('Prodigal Sorcerer','battlefield','p1');
  const b=await h.add('Prodigal Sorcerer','battlefield','p2');
  sick(a);sick(b);
  h.log('sans Elixir, sorcier de p1 :',can(a,'p1'));
  const e=await h.add('Thousand-Year Elixir','battlefield','p1');
  h.log('avec Elixir, sorcier de p1 :',can(a,'p1'));
  h.log('avec Elixir, sorcier de p2 :',can(b,'p2'));
  h.log('Elixir lui-même (artefact) peut s\'engager :',can(e,'p1'));
};
