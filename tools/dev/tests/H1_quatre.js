module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.ts={};for(const p of S.players){for(const z of ['hand','library','graveyard'])Z(p.id,z).length=0;}pick=null;0`);
  const run=(acts,ctl,aff,aff2)=>h.js(`(()=>{const so={uid:'sT',kind:'ability',name:'t',text:'',controller:'${ctl}',srcUid:null,params:{},_aff2:${JSON.stringify(aff2||[])},card:{}};render();return runActions(${JSON.stringify(acts)},so,R.X,${JSON.stringify(aff||[])},{},'k').join(' | ')})()`);
  // Arbiter of Knollridge
  reset();h.js(`S.players[0].life=7;S.players[1].life=31;0`);
  const ar=await h.jsa(`return (await dbCard('Arbiter of Knollridge')).abilities[1].do`);
  run(ar,'p1');h.log('arbiter',h.js(`S.players.map(p=>p.life).join()`));
  // Ashiok : l'adversaire ne peut pas chercher via son propre effet ; les autres cas passent
  reset();await h.add('Ashiok, Dream Render','battlefield','p1');
  for(const p of ['p1','p2'])for(let i=0;i<3;i++)await h.add('Forest','library',p);
  const tut=who=>[{do:'chooseFromZone',from:['library'],who,filter:{},n:1,dest:'hand',random:1}];
  run(tut('you'),'p2');h.log('p2 cherche (son effet)',h.js(`Z('p2','hand').length`));
  run(tut('opps'),'p1');h.log('p2 cherche (effet de p1)',h.js(`Z('p2','hand').length`));
  run(tut('you'),'p1');h.log('p1 cherche',h.js(`Z('p1','hand').length`));
  // Arena
  reset();const a=await h.add('Grizzly Bears','battlefield','p1'),b=await h.add('Hill Giant','battlefield','p2');
  const ac=await h.jsa(`return (await dbCard('Arena')).activations[0]`);
  h.log('arena cible2',JSON.stringify(ac.target2),ac.chooser2);
  run(ac.actions,'p1',[a],[b]);h.js(`render();0`);
  h.log('arena',h.js(`S.perms.map(p=>p.card.name+':'+(p.tapped?'T':'-')+':'+(p.damage||0)).join()`));
  // Asmoranomardicadaistinaculdacar : pas de coût, {B/R} seulement après une défausse
  reset();
  for(const zone of ['hand','command']){
    const id=await h.add('Asmoranomardicadaistinaculdacar',zone,'p1');
    const st=d=>h.js(`(()=>{S.ts={discards:{p1:${d}}};const card=Z('p1','${zone}').find(e=>e.id==='${id}').card;const pk={kind:'cast',card,from:'${id}',fromZone:'${zone}',player:'p1'};const W=waysFor(pk);return W.map(x=>x.w.k+':'+(wayCond(x.w,{...pk,way:x.i},R.X)?.ok)).join()+' noCost='+card.noCost})()`);
    h.log(zone,'sans défausse',st(0),'après défausse',st(1));
  }
};
