// Gev : un marqueur +1/+1 en plus par adversaire ayant perdu des PV ce tour-ci (614.1c).
module.exports=async(W,h)=>{
  h.js(`S.players.push({id:'p3',name:'Trois',life:40,zones:{hand:[],library:freshLib(),graveyard:[],exile:[]}});0`);
  await h.add('Gev, Scaled Scorch');
  const n=async()=>{const u=await h.add('Grizzly Bears');return h.js(`S.perms.find(p=>p.uid==='${u}').counters['+1/+1']||0`);};
  h.js('S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};0');h.log('aucune perte :',await n());
  h.js("lifeAdd('p1',-1);0");h.log('seul le contrôleur a perdu :',await n());
  h.js("lifeAdd('p2',-5);0");h.log('un adversaire :',await n());
  h.js("lifeAdd('p3',-1);0");h.log('deux adversaires :',await n());
};
