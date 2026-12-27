// Light Up the Night : flashback avec X au moins 1 (107.1b) ; Karplusan Minotaur : entretien cumulatif à pile ou face (702.24a)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  await h.add('Jace Beleren','battlefield','p1');
  h.js(`const p=S.perms[0];p.counters.loyalty=3;0`);
  for(let i=0;i<4;i++)await h.add('Mountain','battlefield','p1');
  const id=await h.add('Light Up the Night','graveyard','p1');
  for(const x of [0,2]){h.js(`pick=null;S.stack=[];const l=locate('${id}');openCheck(l.e.card,'p1','cast',null,'graveyard','${id}');pick.x=${x};pick.sel={'0':['P:p2']};render();0`);
    h.log('X =',x,':',h.js(`document.querySelector('.verdict')?.textContent`));}
  h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];0`);
  const m=await h.add('Karplusan Minotaur','battlefield','p1');
  h.js(`emit({type:'step',step:'upkeep',player:'p1'});pushPending();0`);
  h.log('déclencheur :',h.js(`S.stack.map(s=>s.ab?.text||s.text||s.name).join(' / ').slice(0,60)`));
  h.js(`let n=0;resolveTop({});while(pick&&pick.done&&n++<5){const A=Object.assign({},pick.A);for(const q of pick.qs)A[q.key]=q.a?q.a[0][0]:(q.opts||[]).slice(0,q.pickN).map(x=>x[0]);const d=pick.done;pick=null;d(A);}render();0`);
  h.log('marqueurs âge :',h.js(`S.perms.find(p=>p.uid==='${m}')?.counters.age||0`),'; pièce lancée :',h.js(`/lance|pile|face/i.test(JSON.stringify(S.log||[]).slice(-3000))`),'; en jeu :',h.js(`!!S.perms.find(p=>p.uid==='${m}')`));
};
