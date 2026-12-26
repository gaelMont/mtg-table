// Bronze Horse : blessures d'un sort qui le cible prévenues tant qu'on contrôle une autre créature
module.exports=async(W,h)=>{
  h.js(`S.perms.length=0;0`);const ho=await h.add('Bronze Horse','battlefield','p1');
  const d=(tg,spell)=>h.js(`S._resolving={units:[{targets:${tg?`['${ho}']`:'[]'}}]};S.perms.find(p=>p.uid==='${ho}').damage=0;dealDmg({name:'s',controller:'p2',colors:[],types:['Instant'],kws:[],isSpell:${spell}},'${ho}',2,false,compute(S).X);S._resolving=null;S.perms.find(p=>p.uid==='${ho}').damage||0`);
  h.log('seul',d(1,1));await h.add('Grizzly Bears','battlefield','p1');h.log('avec ours, sort ciblant',d(1,1));h.log('sort sans ciblage',d(0,1));h.log('pas un sort',d(1,0));
};
