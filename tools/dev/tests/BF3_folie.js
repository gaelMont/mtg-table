// Welcome to the Fold : endurance vérifiée à la résolution ; 2 ou moins, ou X si le coût de folie est payé (702.35).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;0`);
  const run=async(cre,way,x)=>{
    h.js(`S.perms=[];S.effects=[];S.stack=[];0`);
    const u=await h.add(cre,'battlefield','p2');await h.add('Welcome to the Fold','hand','p1');
    h.js(`const e=Z('p1','hand').find(y=>y.card.name==='Welcome to the Fold');takeCard(e.id);S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{...e,controller:'p1'},srcUid:null,perm:null,way:${JSON.stringify(way)},units:[{...unitOf(e.card.spell,''),targets:['${u}'],targets2:[]}],params:{X:${x}},forced:false,thisAb:null});resolveTop();0`);
    h.log(cre,way||'normal','X='+x,'-> contrôleur',h.js(`compute(S).X.objs['${u}'].controller`));
  };
  await run('Grizzly Bears',null,0);
  await run('Hill Giant',null,0);
  await run('Hill Giant','madness',3);
  await run('Hill Giant','madness',2);
};
