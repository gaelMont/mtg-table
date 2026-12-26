// Mains des adversaires : Wolfcaller's Howl (4 cartes ou plus) et Wojek Investigator (plus que toi) (608.2h, 701.16).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';S.combat=null;S.turn=5;for(const id of ['p3','p4'])if(!P_(id))S.players.push({id,name:'J'+id,life:40,zones:{hand:[],library:freshLib(),graveyard:[],exile:[]}});for(const p of S.players){p.life=40;p.zones.hand=[];}S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};0`);
  for(const n of ["Wolfcaller's Howl",'Wojek Investigator'])await h.add(n,'battlefield','p1');
  for(const [p,n] of [['p1',2],['p2',5],['p3',3],['p4',2]])for(let i=0;i<n;i++)await h.add('Forest','hand',p);
  h.js(`emit({type:'step',step:'upkeep',player:'p1'},compute(S).X);pushPending();0`);
  h.js(`for(let i=0;i<4;i++){if(pick)break;if(S.stack.length)resolveTop();}0`);
  h.log('jetons',h.js(`Object.values(compute(S).X.objs).filter(o=>(o.sub||[]).some(s=>s==='Wolf'||s==='Clue')).map(o=>o.sub[0]+':'+o.controller).sort().join(' ')`));
  h.log('enquêtes',h.js(`JSON.stringify(S.ts.investigates||{})`));
};
