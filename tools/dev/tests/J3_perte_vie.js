// Wound Reflection : chaque adversaire perd les PV qu'il a perdus ce tour-ci (119.3).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';S.combat=null;S.turn=5;for(const id of ['p3','p4'])if(!P_(id))S.players.push({id,name:'J'+id,life:40,zones:{hand:[],library:freshLib(),graveyard:[],exile:[]}});for(const p of S.players){p.life=40;p.zones.hand=[];}S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};0`);
  await h.add('Wound Reflection','battlefield','p1');
  h.js(`lifeAdd('p1',-2);lifeAdd('p2',-5);lifeAdd('p3',-1);lifeAdd('p3',4);emit({type:'step',step:'end',player:'p1'},compute(S).X);pushPending();for(let i=0;i<4&&S.stack.length;i++)resolveTop();0`);
  h.log('vies p1..p4 :',h.js(`S.players.map(p=>p.id+'='+p.life).join(' ')`));
};
