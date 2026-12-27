// Volo : copie le sort de créature qui ne partage aucun type avec vos créatures ni les cartes de créature de votre cimetière
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  await h.add('Volo, Guide to Monsters','battlefield','p1');
  await h.add('Llanowar Elves','graveyard','p1');
  const st=()=>h.js(`S.stack.map(x=>x.name+(x.copy?'(copie)':'')).join(',')`)||'vide';
  const cast=async(n)=>{const id=await h.add(n,'hand','p1');h.js(`S.stack=[];S.pending=[];const l=locate('${id}');openCheck(l.e.card,'p1','cast',null,null,'${id}');doStack();pushPending();0`);h.log(n,':',st());};
  await cast('Grizzly Bears');
  h.js(`resolveTop({});0`);h.log('copie créée :',st());
  h.js(`resolveTop({});resolveTop({});0`);
  h.log('ours :',h.js(`S.perms.filter(p=>p.card.name==='Grizzly Bears').map(p=>p.card.token?'jeton':'carte').sort().join()`));
  await cast('Grizzly Bears');          // partage « Bear » avec les ours en jeu
  await cast('Elvish Mystic');          // partage « Elf » avec le cimetière
  await cast('Prodigal Sorcerer');      // Human Wizard comme Volo
  await cast('Woodland Changeling');    // changelin : partage tout
  await cast('Ornithopter');            // Thopter : copié
  h.js(`S.stack=S.stack.filter(x=>x.name!=='Ornithopter');resolveTop({});0`);h.log('sort contrecarré avant résolution :',st());
};
