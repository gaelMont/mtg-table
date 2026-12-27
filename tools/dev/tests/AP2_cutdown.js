// Cut Down : la somme force + endurance (modifiée) doit être 5 ou moins, au ciblage et à la résolution (608.2b).
const RESET=`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';S.turn=3;0`;
const CAST=(n,u,way)=>`const c=clone(await dbCard('${n}'));S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',perm:null,srcUid:null,src:{controller:'p1',colors:c.colors,types:c.types,name:c.name,uid:null,kws:[]},way:${way},units:[{...unitOf(c.spell,''),targets:${u}}],params:{},forced:false});return 1`;
module.exports=async(W,h)=>{
  h.js(RESET);
  const a=await h.add('Grizzly Bears','battlefield','p2');
  const b=await h.add('Serra Angel','battlefield','p2');
  for(const [n,u] of [['Ours 2/2',a],['Ange 4/4',b]])h.log(n,'ciblable',h.js(`(()=>{const X=compute(S).X;return match(X.objs['${u}'],{types:['Creature'],ptSumMax:5},X,{controller:'p1'})})()`));
  await h.jsa(CAST('Cut Down',`['${a}']`));h.js(`resolveTop();0`);
  h.log('ours détruit',!h.js(`S.perms.some(p=>p.uid==='${a}')`));
  const c=await h.add('Grizzly Bears','battlefield','p2');
  await h.jsa(CAST('Cut Down',`['${c}']`));
  h.js(`S.perms.find(p=>p.uid==='${c}').counters={'+1/+1':1};resolveTop();0`);
  h.log('ours devenu 3/3 en réponse, survit',h.js(`S.perms.some(p=>p.uid==='${c}')`));
};
