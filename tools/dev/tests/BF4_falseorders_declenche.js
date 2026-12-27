// False Orders : le blocage imposé déclenche « bloque » (509.3a) ; « devient bloquée » seulement si l'attaquant ne l'était pas (509.3c)
module.exports=async(W,h)=>{
  const run=async(deja)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;pick=null;S.active='p1';S.phase='block';0`);
    const mk=(nom,pid,on)=>h.js(`addPerm({name:'${nom}',types:['Creature'],sub:[],colors:[],p:2,t:2,abilities:[{kind:'triggered',text:'${nom}',on:{event:'${on}',who:'self'},do:[{do:'gainLife',who:'you',n:1}]}]},'${pid}',{}).uid`);
    const A=mk('Attaquant','p1','becomesBlocked'),B=mk('Autre','p1','attacks'),b1=mk('Premier','p2','dies'),b2=mk('Deplace','p2','blocks');
    h.js(`S.combat={attackers:{'${A}':'p2','${B}':'p2'},blockers:{'${b2}':'${B}'${deja?`,'${b1}':'${A}'`:''}},blocked:{'${B}':true${deja?`,'${A}':true`:''}},declaredA:true,declaredB:true,fsDone:false,dmgDone:false,hadFS:{},assign:{}};0`);
    await h.add('False Orders','hand','p1');
    h.js(`const e=Z('p1','hand').find(x=>x.card.name==='False Orders');S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{...e,controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:['${b2}'],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);
    for(let i=0;i<3&&h.js(`!!pick`);i++)h.js(`answer(['${A}'])`);
    h.log(deja?'attaquant déjà bloqué':'attaquant non bloqué','| déclenchements :',h.js(`S.pending.map(t=>t.srcName).concat(S.stack.map(x=>x.name)).sort().join(', ')||'aucun'`));
    h.js(`for(const p of S.players)for(const z of ['hand','graveyard'])Z(p.id,z).length=0;0`);
  };
  await run(false);await run(true);
};
