// Wolverine (blessures doublées, marqueur en fin), Wolf Strike (nuit), Wojek Apothecary (rayonnement)
module.exports=async(W,h)=>{
  const wo=await h.add('Wolverine, Best There Is');const bear=await h.add('Grizzly Bears','battlefield','p2');
  const marq=()=>h.js(`S.perms.find(p=>p.uid==='${wo}').counters['+1/+1']||0`);
  const fin=()=>h.js(`emit({type:'step',step:'end',player:S.active},compute(S).X);pushPending();for(let i=0;i<5&&S.stack.length;i++)resolveTop();0`);
  h.js(`S.ts.dmgOtherCre={};dealDmg(srcOfObj(compute(S).X.objs['${wo}']),'P:p2',1,false,compute(S).X);0`);fin();h.log('joueur seul : marqueurs',marq());
  h.js(`dealDmg(srcOfObj(compute(S).X.objs['${wo}']),'${wo}',1,false,compute(S).X);0`);fin();h.log('lui-même : marqueurs',marq());
  h.js(`dealDmg(srcOfObj(compute(S).X.objs['${wo}']),'${bear}',1,false,compute(S).X);0`);h.log('blessures sur ours (doublées)',h.js(`S.perms.find(p=>p.uid==='${bear}')?.damage||0`));fin();h.log('créature : marqueurs',marq());
  const cast=(n,a,b)=>h.jsa(`const c=await dbCard('${n}');const so={controller:'p1',params:{},remembered:[],name:c.name,card:c,src:c,units:[{targets:['${a}'],targets2:['${b}']}]};S._resolving=so;so._aff2=['${b}'];runActions(c.spell.actions,so,compute(S).X,['${a}'],{},'w'+(S.nextTs++));S._resolving=null;return 0;`);
  for(const nuit of ['day','night']){const m=await h.add('Grizzly Bears');const f=await h.add('Hill Giant','battlefield','p2');h.js(`S.dayNight='${nuit}';0`);await cast('Wolf Strike',m,f);h.log(nuit,h.js(`'force '+compute(S).X.objs['${m}'].p+' blessures '+(S.perms.find(p=>p.uid==='${f}').damage||0)`));}
  const g1=await h.add('Grizzly Bears');const g2=await h.add('Grizzly Bears','battlefield','p2');const r=await h.add('Hill Giant');const art=await h.add('Ornithopter');const art2=await h.add('Ornithopter','battlefield','p2');
  const sh=u=>h.js(`S.perms.find(p=>p.uid==='${u}').shield||0`);
  await h.jsa(`const c=await dbCard('Wojek Apothecary');runActions(c.activations[0].actions,{controller:'p1',params:{},remembered:[],name:c.name,src:c},compute(S).X,['${art}'],{},'z');return 0;`);
  h.log('incolore : ciblé',sh(art),'autre',sh(art2),'vert',sh(g1));
  await h.jsa(`const c=await dbCard('Wojek Apothecary');runActions(c.activations[0].actions,{controller:'p1',params:{},remembered:[],name:c.name,src:c},compute(S).X,['${g1}'],{},'y');return 0;`);
  h.log('verts',sh(g1),sh(g2),'rouge',sh(r));
  h.js(`dealDmg({name:'s',controller:'p2',colors:[],types:['Instant'],kws:[]},'${g2}',2,false,compute(S).X);0`);h.log('ours adverse blessé de 2 :',h.js(`S.perms.find(p=>p.uid==='${g2}')?.damage||0`));
};
