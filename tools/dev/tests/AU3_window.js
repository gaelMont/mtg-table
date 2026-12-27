// Boarded Window : -1/-0 sur les créatures qui vous attaquent (pas vos planeswalkers) ; exil à une fin de tour si 4 blessures ou plus subies ce tour.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];pick=null;S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};0`);
  const w=await h.add('Boarded Window','battlefield','p1');
  const pw=await h.add('Jace Beleren','battlefield','p1');
  const a=await h.add('Hill Giant','battlefield','p2');
  const b=await h.add('Grizzly Bears','battlefield','p2');
  h.js(`S.active='p2';S.phase='attack';ensureCombat();S.combat.attackers['${a}']='p1';S.combat.attackers['${b}']='W:${pw}';0`);
  const P=u=>h.js(`compute(S).X.objs['${u}'].p`);
  h.log('force (attaque le joueur, attaque le planeswalker)',P(a),P(b));
  h.js(`S.combat=null;0`);
  const end=()=>h.js(`emit({type:'step',step:'end',player:'p2'});for(let i=0;i<6&&(S.pending.length||S.stack.length);i++){if(S.pending.length)pushPending();else resolveTop();}S.perms.some(p=>p.uid==='${w}')`);
  const hit=n=>h.js(`dealDmg({name:'Test',controller:'p2',colors:[],types:['Instant'],kws:[]},'P:p1',${n},false,compute(S).X);0`);
  hit(3);h.log('3 blessures, reste en jeu',end());
  h.js(`lifeAdd('p1',-5);0`);h.log('perte de vie sans blessure, reste en jeu',end());
  hit(1);h.js(`gainP('p1',10);0`);h.log('4 blessures cumulées malgré un gain de vie, reste en jeu',end());
  h.log('exil',h.js(`Z('p1','exile').some(e=>e.card.name==='Boarded Window')`));
};
