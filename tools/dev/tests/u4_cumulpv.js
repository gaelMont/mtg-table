// Entretien cumulatif avec coût en PV (Forge « PayLife<1> ») : un marqueur d'âge, puis N PV par marqueur, sinon sacrifice (702.24a).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='upkeep';S.players.find(p=>p.id==='p1').life=20;0`);
  const g=await h.add('Gallowbraid','battlefield','p1');
  const st=()=>h.js(`'PV '+S.players.find(p=>p.id==='p1').life+' | âge '+((S.perms.find(p=>p.uid==='${g}')||{counters:{}}).counters?.age||0)+' | '+(S.perms.some(p=>p.uid==='${g}')?'sur le champ':'sacrifié')`);
  const upkeep=(yes)=>{h.js(`emit({type:'step',step:'upkeep',player:'p1'},compute(S).X);pushPending();0`);let n=0;while((h.js(`S.stack.length`)||h.js(`!!pick`))&&n++<8){if(!h.js(`!!pick`))h.js(`resolveTop();0`);let k=0;while(h.js(`!!pick`)&&k++<6){const q=h.js(`pick.qs[pick.i].key`);h.js(q.startsWith('pd:')?(yes?`answer('yes')`:`answer('no')`):`(()=>{const x=pick.qs[pick.i];answer(x.opts?[x.opts[0][0]]:x.a[0][0]);})()`);}}};
  h.log('départ',st());
  upkeep(true);h.log('entretien 1, il paie',st());
  upkeep(true);h.log('entretien 2, il paie (2 PV)',st());
  upkeep(false);h.log('entretien 3, il refuse',st());
};
