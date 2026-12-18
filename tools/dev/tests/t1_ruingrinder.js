// Ruin Grinder : à sa mort, chaque joueur peut défausser sa main et piocher sept cartes (701.9, 121.2)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';for(const p of ['p1','p2'])for(const e of [...Z(p,'hand')])takeCard(e.id);0`);
  for(let i=0;i<10;i++){await h.add('Plains','library','p1');await h.add('Plains','library','p2');}
  const g=await h.add('Ruin Grinder','battlefield','p1');
  for(let i=0;i<2;i++)await h.add('Forest','hand','p1');
  for(let i=0;i<3;i++)await h.add('Island','hand','p2');
  const st=()=>h.js(`['p1','p2'].map(p=>p+' main '+Z(p,'hand').length+' cimetière '+Z(p,'graveyard').length+' bib '+Z(p,'library').length).join(' ; ')`);
  h.log('avant',st());
  h.js(`destroyPerm('${g}',compute(S).X);0`);
  h.log('pile',h.js(`S.stack.length+' / en attente '+S.pending.length+' / pick '+!!pick`));h.js(`pushPending();0`);h.log('pile',h.js(`S.stack.length+' / en attente '+S.pending.length`));h.js(`resolveTop();0`);
  let n=0;
  while(h.js(`!!pick`)&&n++<10){const q=h.js(`pick.qs[pick.i]`);const oui=q.q.startsWith('Toi');h.log('question :',q.q.replace(/\s+/g,' ').slice(0,90));h.js(`answer('${oui?'0':'1'}')`);}
  h.log('après (p1 accepte, p2 refuse)',st());
};
