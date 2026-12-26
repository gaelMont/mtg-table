module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];0`);
  const cast=(name,tg,pid='p1')=>h.jsa(`const c=clone(await dbCard(${JSON.stringify(name)}));const u='s'+(S.nextId++);S.stack.push({uid:u,kind:'spell',name:c.name,text:'',card:c,controller:'${pid}',owner:'${pid}',src:{controller:'${pid}',colors:c.colors,types:c.types,sub:[],name:c.name,kws:[]},srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:${JSON.stringify(tg)},targets2:[]}],params:{},forced:false,thisAb:null});return u`);
  const asked=[];
  const run=(pickFn)=>{h.js(`resolveTop();0`);for(let i=0;i<6&&h.js(`!!(pick&&pick.mode==='choice')`);i++){const qs=JSON.parse(h.js(`JSON.stringify(pick.qs)`));const A={};for(const q of qs){const o=(q.opts||q.a||[]);A[q.key]=pickFn(q,o);asked.push(o.map(x=>x[1]).join('/'));}h.js(`const A0=${JSON.stringify(A)};pick=null;resolveTop(A0);0`);}};
  const a=await h.add('Grizzly Bears','battlefield','p1'),b=await h.add('Hill Giant','battlefield','p2'),c=await h.add('Llanowar Elves','battlefield','p2');
  const f=await h.add('Forest','battlefield','p1');
  const au=await h.jsa(`const p=addPerm(clone(await dbCard('Pacifism')),'p1');p.attachedTo=${JSON.stringify(a)};render();return p.uid`);
  const host=()=>h.js(`compute(S).X.objs[S.perms.find(p=>p.uid==='${au}').attachedTo].name`);
  await cast('Enchantment Alteration',[au]);run((q,o)=>[o.find(x=>x[0]===c)[0]]);
  h.log('choix proposés',asked.join(' ; '),'| enchante',host());
  h.js(`S.perms=S.perms.filter(p=>!['${a}','${b}'].includes(p.uid));0`);
  await cast('Enchantment Alteration',[au]);run(()=>null);
  h.log('aucune autre créature (la Forêt ne convient pas) :',host());
};
