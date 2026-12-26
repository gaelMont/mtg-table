// « Chaque fois que tu gagnes un pile ou face » (705.2).
module.exports=async(W,h)=>{
  for(const n of ['Tavern Scoundrel','Zndrsplt, Eye of Wisdom','Okaun, Eye of Chaos','Chance Encounter','Toothy and Zndrsplt','Setzer, Wandering Gambler'])await h.add(n);
  const trig=(acts)=>h.js(`(()=>{S.pending=[];let i=0;Math.random=()=>[0.1,0.1,0.9][i++%3];runActions(${JSON.stringify(acts)},{controller:'p1',name:'t',params:{}},compute(S).X,[],{},'t');return S.pending.map(t=>t.srcName.split(',')[0]).sort().join(' / ')||'-';})()`);
  h.log('deux gagnés puis perdu',trig([{do:'flipCoin',untilLose:1}]));
  h.log('pile ou face sans vainqueur',trig([{do:'flipCoin',heads:[],tails:[]}]));
};
