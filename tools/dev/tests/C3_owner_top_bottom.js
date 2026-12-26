module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];0`);
  const cast=(name,tg,pid='p1')=>h.jsa(`const c=clone(await dbCard(${JSON.stringify(name)}));const u='s'+(S.nextId++);S.stack.push({uid:u,kind:'spell',name:c.name,text:'',card:c,controller:'${pid}',owner:'${pid}',src:{controller:'${pid}',colors:c.colors,types:c.types,sub:[],name:c.name,kws:[]},srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:${JSON.stringify(tg)},targets2:[]}],params:{},forced:false,thisAb:null});return u`);
  const asked=[];
  const run=(pickFn)=>{h.js(`resolveTop();0`);for(let i=0;i<6&&h.js(`!!(pick&&pick.mode==='choice')`);i++){const qs=JSON.parse(h.js(`JSON.stringify(pick.qs)`));const A={};for(const q of qs){const o=(q.opts||q.a||[]);A[q.key]=pickFn(q,o);asked.push(o.map(x=>x[1]).join('/'));}h.js(`const A0=${JSON.stringify(A)};pick=null;resolveTop(A0);0`);}};
  const lib=()=>h.js(`'haut='+Z('p2','library')[0]?.card.name+' bas='+Z('p2','library').slice(-1)[0]?.card.name+' cim='+Z('p2','graveyard').map(e=>e.card.name).join(',')+' pile='+S.stack.map(x=>x.name).join(',')`);
  for(let i=0;i<3;i++)await h.add('Forest','library','p2');
  const bear=await h.add('Grizzly Bears','battlefield','p2');
  await cast('Endless Detour',[bear]);run(()=>'bottom');h.log('permanent, dessous :',lib());
  const g=await h.add('Hill Giant','graveyard','p2');
  await cast('Endless Detour',['Z:'+g]);run(()=>'top');h.log('cimetière, dessus :',lib());
  const s=await cast('Lightning Bolt',[],'p2');
  await cast('Endless Detour',['S:'+s]);run(()=>'bottom');h.log('sort, dessous :',lib());
  const land=await h.add('Plains','battlefield','p2');
  const g2=await h.add('Shock','graveyard','p2'),b2=await h.add('Grizzly Bears','battlefield','p2');
  const legal=u=>h.js(`(async()=>0,legalAny('${u}',unitOf(JSON.parse(JSON.stringify(window.__ed)),'').tfilter,{controller:'p1',colors:[],types:[],sub:[],kws:[]},compute(S).X).ok)`);
  await h.jsa(`window.__ed=(await dbCard('Endless Detour')).spell;return 1`);
  h.log('ciblables : créature',legal(b2),'| carte au cimetière',legal('Z:'+g2),'| terrain',legal(land));
};
