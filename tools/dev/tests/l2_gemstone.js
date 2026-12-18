// Gemstone Caverns : {C} sans marqueur chance, un mana de la couleur de son choix avec (106.1, 103.6a)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.active='p1';S.phase='main1';S.turn=3;0`);
  const pool=()=>h.js(`JSON.stringify(Object.fromEntries(Object.entries(poolOf('p1')).filter(([k,v])=>v)))`);
  const clear=()=>h.js(`for(const k of Object.keys(poolOf('p1')))delete poolOf('p1')[k];0`);
  for(const luck of [0,1]){
    const u=await h.add('Gemstone Caverns','battlefield','p1');
    h.js(`S.perms.forEach(p=>{p.summoningSick=false;p.enteredTurn=1});const p=S.perms.find(x=>x.uid==='${u}');p.counters=p.counters||{};${luck?"p.counters.luck=1":"delete p.counters.luck"};0`);
    clear();h.js(`doManaAb('${u}',0,['R']);0`);
    h.log(luck?'avec marqueur chance :':'sans marqueur :',pool());
    h.js(`S.perms=[];0`);
  }
};
