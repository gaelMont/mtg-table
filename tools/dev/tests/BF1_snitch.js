// Whispering Snitch : « pour la première fois ce tour-ci » (compte les surveillances faites avant son arrivée).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.ts={spells:{},cast:[]};0`);
  const sv=()=>h.js(`emit({type:'surveil',player:'p1',n:1},compute(S).X);let g=0;const k=S.pending.length;while((S.pending.length||S.stack.length)&&g++<20){if(S.pending.length)pushPending();else resolveTop();}k`);
  const pv=()=>h.js(`S.players.map(p=>p.id+':'+p.life).join(' ')`);
  await h.add('Whispering Snitch');h.log('avant :',pv());
  h.log('1re surveillance, déclenchements',sv(),':',pv());
  h.log('2e surveillance, déclenchements',sv(),':',pv());
  h.js(`S.perms=[];S.ts={spells:{},cast:[]};0`);sv();await h.add('Whispering Snitch');
  h.log('arrivé après la 1re, déclenchements',sv(),':',pv());
};
