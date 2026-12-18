// Gather the Townsfolk : deux jetons, cinq si 5 PV ou moins (Fateful hour)
module.exports=async(W,h)=>{
  const hum=()=>h.js(`S.perms.filter(p=>p.controller==='p1'&&p.card.name==='Human').length`);
  for(const life of [20,6,5,1]){
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';P_('p1').life=${life};0`);
    await h.jsa(`const c=clone(await dbCard('Gather the Townsfolk'));S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:[],targets2:[]}],params:{}});resolveTop();return 0`);
    h.log('PV',life,': jetons Humain',hum());
  }
};
