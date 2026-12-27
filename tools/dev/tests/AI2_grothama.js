// Grothama : les autres créatures peuvent se battre avec en attaquant ; à son départ, pioche selon les blessures infligées (701.14, 608.2h)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.delayed=[];S.active='p1';S.phase='main1';S.turn=3;S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library','exile'])Z(p,z).length=0});0`);
  const run=()=>h.js(`let g=0;while((S.pending.length||S.stack.length||pick)&&g++<20){if(pick&&pick.mode==='choice'){const A={};for(const q of pick.qs){const o=q.opts||q.a;A[q.key]=o?[o[0][0]]:['yes'];}const d=pick.done;pick=null;if(d)d(Object.fromEntries(Object.entries(A).map(([k,v])=>[k,v[0]])));else resolveTop(A);continue;}pick=null;if(S.pending.length){pushPending();continue;}if(S.stack.length)resolveTop();}g`);
  for(const p of ['p1','p2'])for(let i=0;i<30;i++)await h.add('Forest','library',p);
  const g=await h.add('Grothama, All-Devouring','battlefield','p1');
  const b=await h.add('Grizzly Bears','battlefield','p2');
  const c=await h.add('Serra Angel','battlefield','p1');
  h.log('capacité accordée',h.js(`[...['${b}','${c}','${g}']].map(u=>compute(S).X.objs[u].abilities.filter(a=>a.granter).length).join(' ')`));
  for(const u of [b,c]){h.js(`emit({type:'attacks',uid:'${u}',player:compute(S).X.objs['${u}'].controller},compute(S).X);0`);run();}
  h.log('blessures sur Grothama',h.js(`S.perms.find(p=>p.uid==='${g}')?.damage`),'; ours en vie',h.js(`!!S.perms.find(p=>p.uid==='${b}')`));
  h.js(`const X=compute(S).X;dealDmg(srcOfObj(X.objs['${c}']),'${g}',20,false,X);applySBA({});0`);run();
  h.log('Grothama parti',h.js(`!S.perms.some(p=>p.uid==='${g}')`));
  h.log('mains p1 p2',h.js(`Z('p1','hand').length+' '+Z('p2','hand').length`));
};
