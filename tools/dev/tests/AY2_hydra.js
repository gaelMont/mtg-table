// Apocalypse Hydra : X marqueurs +1/+1, et X de plus si X vaut 5 ou plus (614.1c, 614.12)
module.exports=async(W,h)=>{
  for(const x of [0,4,5,7]){
    h.log('X='+x+' :',await h.jsa(`S.perms=[];S.stack=[];const c=clone(await dbCard('Apocalypse Hydra'));const p=addPerm(c,'p1',{x:${x}});return p.counters['+1/+1']||0`));
  }
  h.log('mise en jeu sans être lancée :',await h.jsa(`S.perms=[];const c=clone(await dbCard('Apocalypse Hydra'));const e=putCard('p1','hand',c);cardToBattlefield(takeCard(e.id).e,'p1',{});const p=S.perms.find(q=>q.card.name==='Apocalypse Hydra');return p.counters['+1/+1']||0`));
};
