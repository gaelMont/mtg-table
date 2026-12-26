module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];0`);
  const cast=(name,tg,pid='p1')=>h.jsa(`const c=clone(await dbCard(${JSON.stringify(name)}));const u='s'+(S.nextId++);S.stack.push({uid:u,kind:'spell',name:c.name,text:'',card:c,controller:'${pid}',owner:'${pid}',src:{controller:'${pid}',colors:c.colors,types:c.types,sub:[],name:c.name,kws:[]},srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:${JSON.stringify(tg)},targets2:[]}],params:{},forced:false,thisAb:null});return u`);
  const asked=[];
  const run=(pickFn)=>{h.js(`resolveTop();0`);for(let i=0;i<6&&h.js(`!!(pick&&pick.mode==='choice')`);i++){const qs=JSON.parse(h.js(`JSON.stringify(pick.qs)`));const A={};for(const q of qs){const o=(q.opts||q.a||[]);A[q.key]=pickFn(q,o);asked.push(o.map(x=>x[1]).join('/'));}h.js(`const A0=${JSON.stringify(A)};pick=null;resolveTop(A0);0`);}};
  const bear=await h.add('Grizzly Bears','battlefield','p1');
  const act=async(i,tg)=>h.jsa(`const c=clone(await dbCard('Elspeth Resplendent'));const u='s'+(S.nextId++);S.stack.push({uid:u,kind:'ability',name:c.name,text:'',card:c,controller:'p1',src:{controller:'p1',colors:['W'],types:['Planeswalker'],sub:[],name:c.name,kws:[]},srcUid:null,perm:null,units:[{...unitOf(c.activations[${i}],''),targets:${JSON.stringify(tg)},targets2:[]}],params:{},forced:false,thisAb:null});return u`);
  await act(0,[bear]);run(()=>'Lifelink');
  h.log('choix',asked.join(' ; '));
  h.log('marqueurs',h.js(`JSON.stringify(S.perms.find(p=>p.uid==='${bear}').counters)`),h.js(`compute(S).X.objs['${bear}'].abilities.some(a=>a.name==='Lifelink')`));
  asked.length=0;await act(0,[]);run(()=>'Flying');h.log('sans cible, questions :',asked.length);
  for(const n of ['Grizzly Bears','Lightning Bolt','Forest'])await h.add(n,'library','p1');
  h.js(`Z('p1','library').splice(3);0`);
  await act(1,[]);run((q,o)=>[o.find(x=>/Grizzly/.test(x[1]))[0]]);
  h.log('-3 :',h.js(`S.perms.filter(p=>p.counters.shield).map(p=>p.card.name+' bouclier='+p.counters.shield).join(',')`),'bibliothèque',h.js(`Z('p1','library').length`));
};
