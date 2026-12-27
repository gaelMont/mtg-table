// Unmoored Ego (quatre cartes au plus, pioche pour celles de la main), Unidentified Hovership (607.2a, 701.62), Unlucky Witness (une seule des deux, jusqu'à la prochaine étape de fin).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='main1';S.turn=3;S.landsPlayed=0;for(const p of S.players){p.life=20;for(const z of ['hand','library','graveyard','exile'])Z(p.id,z).length=0;}render();0`);
  const answerAll=f=>{for(let g=0;g<10&&h.js(`!!pick?.qs`);g++){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(f(q))})`);}};
  // Unmoored Ego
  const ego=async(setup,pickf)=>{reset();for(const [n,z] of setup)await h.add(n,z,'p2');
    const s=await h.add('Unmoored Ego','hand','p1');
    await h.jsa(`const c=Z('p1','hand')[0].card;takeCard('${s}');S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,card:c,controller:'p1',src:{controller:'p1',colors:['U','B'],types:['Sorcery']},units:[{...c.spell,targets:['P:p2'],tfilter:c.spell.target}],params:{}});`);
    h.js(`resolveTop();0`);answerAll(q=>q.input?'Lightning Bolt':q.opts.slice(0,pickf(q)).map(o=>o[0]));h.log('ego :',h.js(`'exil '+Z('p2','exile').length+', cimetière '+Z('p2','graveyard').length+', main '+Z('p2','hand').length+', bibliothèque '+Z('p2','library').length`));};
  const many=[['Lightning Bolt','graveyard'],['Lightning Bolt','hand'],['Lightning Bolt','hand'],['Grizzly Bears','library'],['Grizzly Bears','library'],['Grizzly Bears','library'],['Lightning Bolt','library'],['Lightning Bolt','library']];
  await ego(many,q=>q.pickN||1);
  await ego(many,q=>q.opts.some(o=>o[1]==='Lightning Bolt')&&/main/.test(q.q)?1:0);
  // Unidentified Hovership
  const ship=async(victim)=>{reset();for(const n of ['Forest','Mountain','Island'])await h.add(n,'library','p2');
    const v=await h.add(victim,'battlefield','p2');const s=await h.add('Unidentified Hovership','battlefield','p1');
    h.js(`emit({type:'etb',uid:'${s}'},compute(S).X);pushPending();S.stack[S.stack.length-1].units[0].targets=['${v}'];0`);return s;};
  const run=()=>{h.js(`pushPending();resolveTop();0`);answerAll(q=>q.opts.slice(0,q.pickN||1).map(o=>o[0]));};
  const bf=()=>h.js(`S.perms.map(p=>(p.faceDown?'face cachée':p.card.name)+' ('+p.controller+')').join(', ')`);
  const leave=s=>h.js(`{const X=compute(S).X;removePerm('${s}','graveyard',X);}pushPending();0`);
  let s=await ship('Grizzly Bears');run();h.log('vaisseau : exil p2',h.js(`Z('p2','exile').map(e=>e.card.name).join(',')`),'| pile',h.js(`S.stack.length`));
  leave(s);run();h.log('départ :',bf(),'| cimetière p2',h.js(`Z('p2','graveyard').length`),'bibliothèque',h.js(`Z('p2','library').length`));
  s=await ship('Grizzly Bears');run();h.js(`{const l=takeCard(Z('p2','exile')[0].id);putCard('p2','graveyard',l.e.card);}0`);leave(s);run();h.log('carte sortie de l\'exil :',bf()||'rien','| bibliothèque',h.js(`Z('p2','library').length`));
  s=await ship('Grizzly Bears');leave(s);run();run();h.log('parti avant l\'arrivée :',bf()||'rien','| exil',h.js(`Z('p2','exile').length`),'bibliothèque',h.js(`Z('p2','library').length`));
  // Unlucky Witness
  const witness=async()=>{const w=await h.add('Unlucky Witness','battlefield','p1');h.js(`{const X=compute(S).X;destroyPerm('${w}',X);}pushPending();resolveTop();0`);};
  const perm=n=>h.js(`(()=>{const e=Z('p1','exile').find(x=>x.card.name===${JSON.stringify(n)});if(!e)return 'absente';return permission(e.card,e.id,'exile','p1')?'oui':'non'})()`);
  const endStep=turn=>h.js(`S.turn=${turn};S.stack=[];S.pending=[];enterStep('end');S.emblems.length`);
  reset();await h.add('Mountain','library','p1');await h.add('Grizzly Bears','library','p1');await witness();
  h.log('témoin :',perm('Mountain'),perm('Grizzly Bears'));
  h.js(`{const e=Z('p1','exile').find(x=>x.card.name==='Mountain');openCheck(e.card,'p1','land',null,null,e.id);doStack();}0`);
  h.log('terrain joué, l\'autre :',perm('Grizzly Bears'));
  h.log('effets durables',h.js(`S.emblems.length`));
  // créé pendant mon tour : fin à l'étape de fin ; créé pendant cette étape : jusqu'à la suivante
  reset();await h.add('Mountain','library','p1');await h.add('Grizzly Bears','library','p1');await witness();h.log('avant la fin',perm('Grizzly Bears'));endStep(3);h.log('étape de fin :',perm('Grizzly Bears'));
  reset();h.js(`S.phase='end';0`);await h.add('Mountain','library','p1');await h.add('Grizzly Bears','library','p1');await witness();h.js(`S.active='p2';0`);endStep(4);h.log('étape de fin adverse :',perm('Grizzly Bears'));h.js(`S.active='p1';0`);endStep(5);h.log('ma suivante :',perm('Grizzly Bears'));
};
