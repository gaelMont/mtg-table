// Y'shtola Rhul : exil et retour, puis une étape de fin supplémentaire seulement à la première du tour (500.9, 603.2b).
module.exports=async(W,h)=>{
  const run=async()=>{for(let g=0;g<6;g++){await h.jsa(`pushPending();let n=0;while(pick&&n++<5){const q=pick.qs[pick.i];answer(q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):'yes');}if(S.stack.length)resolveTop();return 0`);}};
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.delayed=[];S.ts={};S.active='p1';S.phase='main2';S.players.forEach(p=>{for(let i=0;i<3;i++)putCard(p.id,'library',{name:'Forest',types:['Land'],sub:['Forest'],abilities:[],cost:'',mv:0,colors:[]})});0`);
  await h.add("Y'shtola Rhul",'battlefield','p1');
  const uid=()=>h.js(`S.perms.filter(p=>p.card.name==="Y'shtola Rhul").map(p=>p.uid).join()`);
  const u0=uid();
  h.js(`nextStep(true);0`);await run();
  const u1=uid();
  h.log('étape',h.js(`S.phase`),'; revenue comme nouvel objet',u0!==u1&&!!u1);
  h.js(`nextStep(true);0`);await run();
  h.log('étape suivante',h.js(`S.phase`),'; redéclenchée et revenue',u1!==uid()&&!!uid());
  h.js(`nextStep(true);0`);
  h.log('puis',h.js(`S.phase`),'; étapes de fin ce tour',h.js(`S.ts.endSteps`));
};
