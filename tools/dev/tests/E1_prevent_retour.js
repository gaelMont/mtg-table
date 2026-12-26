// Comeuppance : blessures prévenues et renvoyées (créature ou contrôleur de la source), planeswalkers compris, pas tes créatures
module.exports=async(W,h)=>{
  const mine=await h.add('Grizzly Bears','battlefield','p1');const foe=await h.add('Hill Giant','battlefield','p2');const pw=await h.add('Jace Beleren','battlefield','p1');
  h.js(`runActions([{do:'preventForeign'}],{controller:'p1',params:{},remembered:[],name:'Comeuppance',src:{colors:['W']}},compute(S).X,[],{},'t');P_('p1').life=20;P_('p2').life=20;0`);
  const dmg=(src,ctl,types,tgt,n)=>h.js(`dealDmg({uid:${src?`'${src}'`:'undefined'},name:'s',controller:'${ctl}',colors:[],types:${JSON.stringify(types)},kws:[]},'${tgt}',${n},false,compute(S).X);0`);
  const st=()=>h.js(`'p1 '+P_('p1').life+' p2 '+P_('p2').life+' geant '+(S.perms.find(p=>p.uid==='${foe}').damage||0)+' ours '+(S.perms.find(p=>p.uid==='${mine}').damage||0)+' jace '+(S.perms.find(p=>p.uid==='${pw}').counters.loyalty)`);
  h.log('avant',st());
  dmg(foe,'p2',['Creature'],'P:p1',2);h.log('creature',st());
  dmg(null,'p2',['Instant'],pw,3);h.log('ephemere sur jace',st());
  dmg(foe,'p2',['Creature'],mine,1);h.log('sur ours',st());
  dmg(mine,'p1',['Creature'],'P:p1',1);h.log('ma source',st());
  h.js(`S.turn++;0`);dmg(foe,'p2',['Creature'],'P:p1',1);h.log('tour suivant',st());
};
