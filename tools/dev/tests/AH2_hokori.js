// Hokori : les terrains ne se dégagent pas ; à son entretien, le joueur actif en dégage un de son choix.
module.exports=async(W,h)=>{
  h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.active='p2';S.phase='untap';0`);
  await h.add('Hokori, Dust Drinker','battlefield','p1');
  const a=await h.add('Forest','battlefield','p2'),b=await h.add('Island','battlefield','p2'),c=await h.add('Swamp','battlefield','p1');
  h.js(`for(const p of S.perms)p.tapped=true;render();0`);
  const etat=()=>h.js(`S.perms.map(p=>p.card.name.split(',')[0]+(p.tapped?' engagé':' dégagé')).join(', ')`);
  h.js(`emit({type:'step',step:'upkeep',player:'p2'},compute(S).X);pushPending();render();resolveTop();render();0`);
  if(h.js(`!!pick?.qs`)){const q=h.js(`pick.qs[pick.i]`);h.log('question :',q.q,'|',q.opts.map(o=>o[1]).join('/'));h.js(`answer(['${b}'])`);}
  h.log(etat());
  h.js(`emit({type:'step',step:'upkeep',player:'p1'},compute(S).X);pushPending();render();resolveTop();render();0`);
  h.log(h.js(`!!pick?.qs`)?'question (inattendue)':'un seul terrain engagé, sans question',':',etat());
};
