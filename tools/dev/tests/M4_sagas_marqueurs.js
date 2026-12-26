// Sagas : les marqueurs d'arrivée passent par les remplacements (714.3a) ; le marqueur de la phase principale n'est pas « un effet » (714.3b)
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.priority='p1';S.phase='draw';pick=null;0`);
  const add=n=>h.jsa(`const p=addPerm(await dbCard(${JSON.stringify(n)}),'p1');render();sagaCheck();render();return p.uid`);
  const st=u=>h.js(`JSON.stringify({lore:S.perms.find(p=>p.uid==='${u}')?.counters.lore,chap:S.pending.length+S.stack.length})`);
  for(const rep of [null,'Doubling Season','Vorinclex, Monstrous Raider']){
    reset();if(rep)await add(rep);
    const u=await add('History of Benalia');h.log(rep||'sans',"arrivée",st(u));
    h.js(`S.pending=[];S.stack=[];enterStep0('main1');render();0`);h.log(' phase principale',st(u));
  }
};
