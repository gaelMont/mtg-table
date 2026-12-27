// Choix d'un nom de carte (201.4b à 201.4f) : faces arrière et moitiés admises, jamais « A // B »
module.exports=async(W,h)=>{
  for(const n of ['Delver of Secrets','Bala Ged Recovery','Fire','Bonecrusher Giant'])await h.add(n,'library','p2');
  const f="{notTypes:['Land','Artifact']}";
  for(const n of ['Delver of Secrets','Insectile Aberration','Bala Ged Recovery','Bala Ged Sanctuary','Fire','Ice','Stomp','Fire // Ice','Forest'])
    h.log(n,':',h.js(`nameAllowed(${JSON.stringify(n)},${f})?'admis':'refusé'`));
  h.log('carte scindée trouvée par « Ice » :',h.js(`hasName(cardAsObj(Z('p2','library').find(e=>e.card.name==='Fire').card,'p2'),'Ice')`));
  h.log('recto verso trouvé par son verso :',h.js(`hasName(cardAsObj(Z('p2','library').find(e=>e.card.name==='Delver of Secrets').card,'p2'),'Insectile Aberration')`));
};
