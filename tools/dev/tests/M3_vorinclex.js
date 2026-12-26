// Vorinclex, Monstrous Raider : mes marqueurs doublés, ceux de l'adversaire divisés par deux (614.1, 122.6a), joueurs compris.
module.exports=async(W,h)=>{
  h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  await h.add('Vorinclex, Monstrous Raider','battlefield','p1');
  const a=await h.add('Grizzly Bears','battlefield','p1'),b=await h.add('Grizzly Bears','battlefield','p2');
  const put=(u,n,by)=>{h.js(`poserMarqueurs(S.perms.find(p=>p.uid==='${u}'),'+1/+1',${n},'${by}');0`);return h.js(`S.perms.find(p=>p.uid==='${u}').counters['+1/+1']||0`);};
  h.log('moi, 2 marqueurs :',put(a,2,'p1'));h.log('adversaire, 3 sur sa créature :',put(b,3,'p2'));h.log('adversaire, 1 de plus :',put(b,1,'p2'));
  h.js(`P_('p2').poison=0;P_('p1').poison=0;poserMarqueurs(P_('p2'),'poison',2,'p1');poserMarqueurs(P_('p1'),'poison',3,'p2');0`);
  h.log('poison p2 (posé par moi) :',h.js(`P_('p2').poison`),'poison p1 (posé par p2) :',h.js(`P_('p1').poison`));
  for(const pid of ['p1','p2']){const j=await h.jsa(`const p=addPerm(clone(await dbCard('Jace Beleren')),'${pid}',{enteredTurn:S.turn});return p.counters.loyalty||0`);h.log('Jace arrive chez',pid,': loyauté',j);}
  // Saga (714) : chez moi 2 marqueurs de savoir (chapitres I et II), chez l'adversaire aucun
  for(const pid of ['p1','p2']){h.js(`S.pending=[];0`);const r=await h.jsa(`const p=addPerm(clone(await dbCard('History of Benalia')),'${pid}',{enteredTurn:S.turn});sagaCheck();return (p.counters.lore||0)+' chapitres '+S.pending.filter(t=>t.srcUid===p.uid).length`);h.log('Saga chez',pid,': savoir',r);}
  await h.add('Doubling Season','battlefield','p1');const c=await h.add('Grizzly Bears','battlefield','p1');
  h.log('avec Doubling Season, 1 marqueur par un effet :',h.js(`const X=compute(S).X;const q=S.perms.find(p=>p.uid==='${c}');poserMarqueurs(q,'+1/+1',counterReps(q.uid,'+1/+1',1,X),'p1');q.counters['+1/+1']`));
};
