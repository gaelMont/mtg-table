// Chocobo Camp et Yuna : capacité de mana avec différé (603.7), payée aussi automatiquement ; marqueur à l'arrivée de la créature.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.effects=[];S.active='p1';S.phase='main1';pick=null;S.players.forEach(p=>{for(const z of ['hand','graveyard','library'])Z(p.id,z).length=0});0`);
  const cast=async(n,lands)=>{
    for(const l of lands){await h.add(l);}
    const id=await h.add(n,'hand');
    h.js(`S.perms.forEach(p=>{p.sick=false;p.enteredTurn=-1});render();const e=Z('p1','hand').find(x=>x.id==='${id}');openCheck(e.card,'p1','cast',null,null,e.id);doStack();render();0`);
    h.js(`pushPending();let g=0;while(S.stack.length&&g++<4){resolveTop({});pushPending();}render();0`);
    h.log(n,h.js(`JSON.stringify(S.perms.filter(p=>p.card.name==='${n}').map(p=>p.counters))`),'différées',h.js(`S.delayed.length`),h.js(`toast||''`));
  };
  reset();await cast('Birds of Paradise',['Chocobo Camp']);
  reset();await cast('Grizzly Bears',['Chocobo Camp','Forest']);
  reset();await cast('Grizzly Bears',['Yuna, Grand Summoner','Forest']);
};
