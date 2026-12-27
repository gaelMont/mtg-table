// Enduring Renewal : « sinon, pioche » est la même tentative de pioche (compteur de première pioche, Hullbreacher, Orcish Bowmasters).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};pick=null;S.active='p1';S.phase='main1';for(const p of ['p1','p2'])for(const z of ['hand','library','graveyard'])Z(p,z).length=0;render();0`);
  for(const [foe,first] of [['Hullbreacher','Island'],['Orcish Bowmasters','Island'],[null,'Grizzly Bears']]){
    reset();await h.add('Enduring Renewal');if(foe)await h.add(foe,'battlefield','p2');await h.add(first,'library');await h.add('Plains','library');
    h.js(`drawP('p1',1);render();0`);
    h.log(foe||'créature révélée',': tentatives',h.js(`S.ts.wd?.p1||0`),'| main',h.js(`Z('p1','hand').length`),'| Trésors',h.js(`S.perms.filter(p=>p.card.name==='Treasure').length`),'| déclenchements',h.js(`S.pending.filter(t=>t.srcName==='Orcish Bowmasters').length`));
  }
};
