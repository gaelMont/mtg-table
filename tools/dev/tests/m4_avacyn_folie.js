// Avacyn's Judgment : 2 blessures réparties, ou X si la folie est payée (702.35, 601.2d)
module.exports=async(W,h)=>{
  h.js(`S.stack=[];S.pending=[];0`);
  const bear=await h.add('Grizzly Bears','battlefield','p2');
  const run=async(way,x)=>{
    await h.add("Avacyn's Judgment",'hand','p1');
    h.js(`const e=Z('p1','hand').find(x=>x.card.name==="Avacyn's Judgment");takeCard(e.id);const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{...e,controller:'p1'},srcUid:null,perm:null,way:${JSON.stringify(way)},units:[{...unitOf(e.card.spell,''),targets:['${bear}','P:p2'],targets2:[]}],params:{X:${x}},forced:false,thisAb:null});resolveTop();0`);
  };
  const life0=h.js(`S.players.find(p=>p.id==='p2').life`);
  await run(null,0);
  h.log('sans folie : PV p2',life0-h.js(`S.players.find(p=>p.id==='p2').life`),'; ours',h.js(`'dégâts '+((S.perms.find(p=>p.uid==='${bear}')||{}).damage??'?')`));
  const l1=h.js(`S.players.find(p=>p.id==='p2').life`);
  h.js(`S.stack=[];0`);
  await run('madness',5);
  h.log('folie X=5 : PV p2',l1-h.js(`S.players.find(p=>p.id==='p2').life`),'; ours',h.js(`'dégâts '+((S.perms.find(p=>p.uid==='${bear}')||{}).damage??'?')`));
};
