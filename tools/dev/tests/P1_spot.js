// The Spot : exile un permanent et une carte d'un cimetière ; à sa mort, va au-dessous de la bibliothèque et les cartes reviennent en main.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  await h.add('Swamp','library','p1');
  const o=await h.add('Grizzly Bears','battlefield','p2');await h.add('Colossal Dreadmaw','graveyard','p2');
  const s=await h.add('The Spot, Living Portal','battlefield','p1');
  const g=h.js(`'Z:'+Z('p2','graveyard')[0].id`);
  await h.jsa(`const c=await dbCard('The Spot, Living Portal');const so={srcUid:'${s}',controller:'p1',name:c.name,params:{},_aff2:['${g}']};runActions(c.abilities[0].do,so,compute(S).X,['${o}'],{},'e');return 0`);
  const st=()=>h.js(`['p1','p2'].map(p=>p+' '+['hand','graveyard','exile','library'].map(z=>z+':'+Z(p,z).map(e=>e.card.name).filter(n=>n!=='Carte inconnue').join('/')).join(' ')).join(' | ')`);
  h.log(st());
  h.js(`S.pending=[];removePerm('${s}','gy',compute(S).X);0`);
  h.log('déclenchements',h.js(`S.pending.length`));
  h.js(`(()=>{const t=S.pending[0];const so={srcUid:t.srcUid,srcName:t.srcName,name:t.srcName,controller:'p1',params:{},ev:t.ev,remembered:[]};runActions(t.ab.do,so,compute(S).X,[],{},'d');return 0})()`);
  h.log(st());
};
