// Soul Transfer : les deux modes seulement si artefact et enchantement contrôlés au lancement
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  const id=await h.add('Soul Transfer','hand','p1');
  const n=()=>h.js(`chooseN(Z('p1','hand').find(e=>e.id==='${id}').card.spell,{player:'p1'})`);
  h.log('rien',n());await h.add('Sol Ring','battlefield','p1');h.log('artefact seul',n());
  await h.add('Glorious Anthem','battlefield','p1');h.log('les deux',n(),'min',h.js(`chooseMinN(Z('p1','hand').find(e=>e.id==='${id}').card.spell,{player:'p1'})`));
};
