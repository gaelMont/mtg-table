// Chains : choix de la carte défaussée même hors action, et ordre avec dragage, Notion Thief, doubleur (616.1).
module.exports=async(W,h)=>{
  const reset=async(extra)=>{h.js(`pick=null;S.perms=[];S.stack=[];S.emblems=[];S.pending=[];S.active='p1';S.phase='main1';S.players.forEach(p=>['hand','library','graveyard'].forEach(z=>Z(p.id,z).length=0));0`);
    await h.add('Chains of Mephistopheles','battlefield','p2');for(const n of ['Forest','Island','Mountain','Swamp','Plains','Forest','Island','Mountain','Swamp'])await h.add(n,'library','p1');for(const n of ['Plains','Island','Forest'])await h.add(n,'library','p2');
    await h.add('Shock','hand','p1');await h.add('Grizzly Bears','hand','p1');for(const [n,z,p] of extra||[])await h.add(n,z,p);h.js(`render();0`);};
  const st=()=>h.js(`['p1','p2'].map(p=>p+' main '+Z(p,'hand').map(e=>e.card.name).sort().join(',')+' cim '+Z(p,'graveyard').map(e=>e.card.name).sort().join(',')).join(' | ')`);
  const drive=(rep)=>{const vu=[];let n=0;while(n++<8&&h.js(`!!pick`)){const q=JSON.parse(h.js(`JSON.stringify(pick.qs[pick.i])`));const o=q.opts||q.a;vu.push(q.key.split(':')[0]);const v=rep(q,o);h.js(`answer(${JSON.stringify(q.pickN?[v]:v)})`);}return vu.join(',');};
  const nom=(o,re)=>(o.find(x=>re.test(x[1]))||o[0])[0];
  await reset();h.js(`drawP('p1',1);0`);h.log('hors action :',drive((q,o)=>nom(o,/Bears/)),'|',st());
  await reset([['Golgari Grave-Troll','graveyard','p1']]);h.js(`topRun(()=>{drawP('p1',1)});0`);h.log('dragage après :',drive((q,o)=>q.key.startsWith('chf')?'autre':q.key.startsWith('dred')||q.key.startsWith('dro')?nom(o,/Drag/):o[0][0]),'|',st());
  await reset([['Golgari Grave-Troll','graveyard','p1']]);h.js(`topRun(()=>{drawP('p1',1)});0`);h.log('dragage refusé :',drive((q,o)=>q.key.startsWith('chf')?'autre':q.key.startsWith('dred')?'draw':nom(o,/Bears/)),'|',st());
  await reset([['Notion Thief','battlefield','p2']]);h.js(`topRun(()=>{drawP('p1',1)});0`);h.log('Thief d\'abord :',drive((q,o)=>q.key.startsWith('chf')?'autre':o[0][0]),'|',st());
  await reset([['Notion Thief','battlefield','p2']]);h.js(`topRun(()=>{drawP('p1',1)});0`);h.log('Chains d\'abord :',drive((q,o)=>q.key.startsWith('chf')?'chains':nom(o,/Bears/)),'|',st());
  await reset([['Thought Reflection','battlefield','p1']]);h.js(`topRun(()=>{drawP('p1',1)});0`);h.log('doubleur d\'abord :',drive((q,o)=>q.key.startsWith('chf')?'autre':nom(o,/Bears/)),'|',st());
};
