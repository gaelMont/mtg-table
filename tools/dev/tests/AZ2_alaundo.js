// Alaundo : pioche, exile avec marqueurs temps = valeur de mana, capacité acquise au dernier marqueur, célérité jusqu'à la fin du tour.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';for(const z of ['hand','exile','library'])Z('p1',z).length=0;0`);
  const u=await h.add('Alaundo the Seer','battlefield','p1');
  await h.add('Island','library','p1');await h.add('Grizzly Bears','hand','p1');
  // une carte déjà en exil avec 1 marqueur et la capacité acquise, une avec 2 marqueurs
  await h.add('Llanowar Elves','exile','p1');await h.add('Shock','exile','p1');
  h.js(`const E=Z('p1','exile');E[0].time=1;E[0].lastTimeCast=1;E[1].time=2;0`);
  h.js(`S.perms[0].sick=false;S.perms[0].enteredTurn=-1;openCheck(null,null,'ability','${u}',0);pick.sel={};render();doStack();0`);
  h.js(`resolveTop();0`);
  let n=0;while(h.js(`!!pick`)&&n++<5){h.js(`const q=pick.qs[pick.i];answer(q.opts?[Z('p1','hand').find(e=>e.card.name==='Grizzly Bears').id]:'yes')`);}
  const ex=()=>h.js(`Z('p1','exile').map(e=>e.card.name+':'+e.time+(e.freeCast?' lançable':'')).join(', ')`);
  h.log('main',h.js(`Z('p1','hand').map(e=>e.card.name).join(',')`));h.log('exil',ex());
  h.log('en attente',h.js(`S.pending.map(t=>t.srcName).join(',')`));
  h.js(`const t=S.pending.shift();runActions(t.ab.do,{controller:'p1',params:{},remembered:[]},compute(S).X,[],{},'t');render();0`);
  h.log('exil',ex());
  const id=h.js(`Z('p1','exile').find(e=>e.card.name==='Llanowar Elves').id`);
  h.js(`openCheck(Z('p1','exile').find(e=>e.id==='${id}').card,'p1','cast',null,null,'${id}');doStack();resolveTop();render();0`);
  h.log('champ',h.js(`S.perms.map(p=>p.card.name+(JSON.stringify(compute(S).X.objs[p.uid]).includes('Haste')?' (célérité)':'')).join(', ')`));
  h.log('effets',h.js(`S.effects.map(e=>e.label+'/'+e.duration).join(',')`));
};
