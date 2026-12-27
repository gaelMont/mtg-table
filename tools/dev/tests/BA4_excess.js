// Excédent au contrôleur (120.4a) : Flame Spill, Ram Through ; Aegar ne pioche pas. Excédent multi-sources par lot (Master of the Wild Hunt, 120.10).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.ts={};['p1','p2'].forEach(p=>{P_(p).life=40;for(const z of ['hand','graveyard','library'])Z(p,z).length=0});for(let i=0;i<5;i++)putCard('p1','library',{name:'Forest',types:['Land']});0`);
  const res=()=>h.js(`for(let i=0;i<8&&(S.stack.length||S.pending.length);i++){pushPending();if(S.stack.length)resolveTop();}0`);
  const cast=(n,t,t2)=>h.jsa(`const c=clone(await dbCard(${JSON.stringify(n)}));S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',perm:null,src:{controller:'p1',colors:c.colors,types:c.types,sub:[],name:c.name,isSpell:true,kws:[]},units:[{...unitOf(c.spell,''),targets:['${t}'],targets2:${t2?`['${t2}']`:'[]'}}],params:{},forced:false});resolveTop();return 0`);
  const st=(u)=>h.js(`JSON.stringify([P_('p2').life,Z('p1','hand').length,S.perms.some(p=>p.uid==='${u}')])`);
  for(const n of ['Flame Spill','Lightning Bolt']){await reset();await h.add('Aegar, the Freezing Flame','battlefield','p1');const b=await h.add('Grizzly Bears','battlefield','p2');await cast(n,b);await res();h.log(n,'[PV p2, pioches, ours présent]',await st(b));}
  for(const [n,a] of [['Ram Through','Colossal Dreadmaw'],['Ram Through','Craw Wurm']]){await reset();const s=await h.add(a,'battlefield','p1');const b=await h.add('Grizzly Bears','battlefield','p2');await cast(n,s,b);await res();h.log(n,a,await st(b));}
  await reset();h.js(`window.__ex=[];if(!window.__w){window.__w=1;const e0=emit;emit=(e,X)=>{if(e.type==='excessDamage')window.__ex.push(e.n);return e0(e,X);};}0`);
  const m=await h.add('Master of the Wild Hunt','battlefield','p1');for(let i=0;i<3;i++)await h.add('Grizzly Bears','battlefield','p1');
  h.js(`S.perms.filter(p=>p.card?.name==='Grizzly Bears'||p.name==='Grizzly Bears').forEach(p=>p.sick=false);0`);
  const v=await h.add('Hill Giant','battlefield','p2');
  await h.jsa(`const c=clone(await dbCard('Master of the Wild Hunt'));const act=c.activations[0];act.actions[0].filter={types:['Creature'],controller:'you',other:1};S.stack.push({uid:'w1',kind:'ability',name:c.name,text:act.label,controller:'p1',srcUid:'${m}',src:srcOfObj(compute(S).X.objs['${m}']),units:[{...unitOf(act,''),targets:['${v}'],targets2:[]}],params:{},forced:false});const so=S.stack.at(-1);resolveTop({'wh:0.0:0':'3','wh:0.0:1':'0'});return 0`);
  await res();h.log('Wild Hunt, excédents émis :',h.js(`JSON.stringify(window.__ex)`),h.js(`JSON.stringify([S.perms.find(p=>p.uid==='${v}')?.damage,S.stack.length,S.perms.filter(p=>p.tapped).length])`));
};
