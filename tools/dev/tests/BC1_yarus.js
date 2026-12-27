// Yarus : la carte de permanent morte face cachée revient puis est retournée ; un éphémère reste au cimetière ; pioche une fois par joueur blessé (708.3, 708.8, 400.7).
module.exports=async(W,h)=>{
  const clr=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.delayed=[];S.combat=null;S.ts={};pick=null;S.active='p1';S.phase='main1';S.players.forEach(p=>{for(const z of ['hand','graveyard','library','exile'])Z(p.id,z).length=0;});0`);
  const man=async n=>{await h.add(n,'library','p1');return h.js(`(()=>{const l=takeCard(Z('p1','library')[0].id);l.e.owner='p1';return cardToBattlefield(l.e,'p1',manifestOpts(l.e.card)).uid})()`);};
  const run=()=>h.js(`(()=>{let g=0;pushPending();const ans=()=>{let n=0;while(pick&&n++<9){const q=pick.qs[pick.i];answer(q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):'yes');}};ans();while(S.stack.length&&g++<8){resolveTop();ans();pushPending();ans();}return 0})()`);
  const st=()=>h.js(`(()=>{const X=compute(S).X;return 'champ '+S.perms.map(p=>p.faceDown?'(face cachée)':p.card.name+' '+X.objs[p.uid].p+'/'+X.objs[p.uid].t).sort().join(', ')+' ; cimetière '+Z('p1','graveyard').map(e=>e.card.name).sort().join(', ')+' ; main '+Z('p1','hand').length})()`);
  const kill=(...u)=>h.js(`(()=>{const X=compute(S).X;for(const u of ${JSON.stringify(u)})destroyPerm(u,X);return 0})()`);
  clr();
  await h.add('Yarus, Roar of the Old Gods','battlefield','p1');
  const a=await man('Grizzly Bears'),b=await man('Lightning Bolt');
  kill(a,b);run();
  h.log(st());
  clr();
  const y=await h.add('Yarus, Roar of the Old Gods','battlefield','p1');
  const c=await man('Hill Giant');
  kill(y,c);run();
  h.log('mort simultanée :',st());
  clr();
  await h.add('Yarus, Roar of the Old Gods','battlefield','p1');
  const d=await man('Grizzly Bears'),e=await man('Hill Giant');await h.add('Forest','library','p1');await h.add('Forest','library','p1');
  h.js(`for(const p of S.perms)p.sick=false;S.phase='attack';atkSel={'${d}':'p2','${e}':'p2'};declareAttackers(true);0`);run();
  h.js(`S.phase='block';S.combat.declaredB=true;enterStep('damage');0`);
  h.js(`if(!S.combat.dmgDone)dealDamage(true);0`);run();
  h.log('blessures de combat, main :',h.js(`Z('p1','hand').length`));
};
