// Out of Time : dégage puis met hors phase toutes les créatures jusqu'à son départ, marqueurs temps = nombre (702.26, 610.3).
// Ordeal of Purphoros : marqueur à chaque attaque, sacrifice à trois, puis 3 dégâts (603.4, 701.21).
module.exports=async(W,h)=>{
  const drain=()=>{h.js(`pushPending();0`);for(let i=0;i<8&&(h.js(`S.stack.length`)||h.js(`!!pick`));i++){if(h.js(`S.stack.length`)){h.js(`resolveTop();pushPending();0`);}while(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);h.js(q.key==='may'?`answer('yes')`:`answer([pick.qs[pick.i].opts[0][0]])`);}}};
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];pick=null;0`);
  const a=await h.add('Grizzly Bears','battlefield','p1'),b=await h.add('Runeclaw Bear','battlefield','p2');
  h.js(`S.perms.find(p=>p.uid==='${a}').tapped=true;0`);
  const st=()=>h.js(`S.perms.map(p=>p.card.name+(p.phasedOut?' [hors phase]':'')+(p.tapped?' (T)':'')+(p.counters?.time?' temps='+p.counters.time:'')).sort().join(' ; ')`);
  const oot=await h.add('Out of Time','battlefield','p1');
  h.log('A avant :',await st());
  h.js(`emit({type:'etb',uid:'${oot}'},compute(S).X);0`);drain();
  h.log('A apres l arrivee :',await st());
  h.js(`removePerm('${oot}','graveyard',compute(S).X);pushPending();0`);drain();
  h.log('B Out of Time parti (sans phase) :',await st());
  /* créature déjà hors phase : non comptée (702.26d) */
  h.js(`S.perms=[];S.stack=[];S.pending=[];0`);
  const c1=await h.add('Grizzly Bears','battlefield','p1'),c2=await h.add('Runeclaw Bear','battlefield','p1');
  h.js(`phaseOut('${c2}',compute(S).X);0`);
  const o2=await h.add('Out of Time','battlefield','p1');
  h.js(`emit({type:'etb',uid:'${o2}'},compute(S).X);0`);drain();
  h.log('C une creature deja hors phase :',await st());
  /* Ordeal of Purphoros */
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];pick=null;P_('p2').life=20;0`);
  const bear=await h.add('Grizzly Bears','battlefield','p1');
  const ord=await h.jsa(`const c=await dbCard('Ordeal of Purphoros');const p=addPerm(clone(c),'p1',{attachedTo:'${bear}'});return p.uid;`);
  const info=()=>h.js(`(S.perms.find(p=>p.uid==='${bear}')?.counters?.['+1/+1']||0)+' marqueur(s), Ordeal '+(S.perms.some(p=>p.uid==='${ord}')?'present':'au cimetiere')+', degats sur l ours '+(S.perms.find(p=>p.uid==='${bear}')?.damage||0)`);
  for(let i=1;i<=3;i++){
    h.js(`emit({type:'attacks',uid:'${bear}',defender:'p2'},compute(S).X);pushPending();0`);
    drain();
    h.log('D attaque',i,':',await info());
  }
};
