// Greymond / Rick : deux capacités choisies en arrivant pour les Humains, +2/+2 avec quatre Humains (614.12, 613)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.delayed=[];S.active='p1';S.phase='main1';S.turn=3;S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library','exile'])Z(p,z).length=0});0`);
  const run=()=>h.js(`let g=0;while((S.pending.length||S.stack.length||pick)&&g++<20){if(pick&&pick.mode==='choice'){const A={};for(const q of pick.qs){const o=q.opts||q.a;A[q.key]=o?[o[0][0]]:['yes'];}const d=pick.done;pick=null;if(d)d(Object.fromEntries(Object.entries(A).map(([k,v])=>[k,v[0]])));else resolveTop(A);continue;}pick=null;if(S.pending.length){pushPending();continue;}if(S.stack.length)resolveTop();}g`);
  const u=await h.add('Rick, Steadfast Leader','battlefield','p1');
  const hs=[];for(let i=0;i<2;i++)hs.push(await h.add('Thraben Inspector','battlefield','p1'));
  const st=()=>h.js(`(()=>{const o=compute(S).X.objs['${hs[0]}'];return o.p+'/'+o.t+' '+o.abilities.filter(a=>a.kind==='keyword').map(a=>a.name).join(',')})()`);
  for(const m of ['FSVig','VigLif','FSLif']){h.js(`S.perms.find(p=>p.uid==='${u}').params={chosenMode:'${m}'};0`);h.log(m,st());}
  await h.add('Thraben Inspector','battlefield','p1');h.log('quatre humains',st());
  h.js(`S.perms=[];pick=null;const c=DBCH.x;0`);
  h.log('choix en arrivant',h.js(`(()=>{const c=S.perms;return 1})()`)&&await h.jsa(`const c=await dbCard('Rick, Steadfast Leader');const p=addPerm(c,'p1');enterWithChoices(p,compute(S).X);return pick?pick.qs[0].a.map(x=>x[1]).join(' | '):'aucun'`));
};
