// Recherche dans un « si » rempli seulement à la résolution, et blessures au joueur de l'événement.
module.exports=async(W,h)=>{
  const res=(acts,ev)=>h.js(`S.stack=[{uid:'s1',kind:'trigger',name:'t',controller:'p1',srcUid:null,src:{name:'t',controller:'p1',colors:[],types:[],sub:[],kws:[]},params:{},ev:${JSON.stringify(ev||{})},units:[{label:'',targets:[],parts:[],duration:'eot',actions:${JSON.stringify(acts)}}]}];resolveTop();0`);
  h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.players.forEach(p=>['hand','library','graveyard','exile'].forEach(z=>Z(p.id,z).length=0));S.players.forEach(p=>p.life=20);0`);
  await h.add('Forest','library','p1');await h.add('Plains','library','p1');
  res([{do:'token',name:'tk:w_1_1_human',n:1},{do:'if',cond:{count:{of:{types:['Creature']},min:1}},then:[{do:'chooseFromZone',who:'you',from:['library'],filter:{subtypes:['Plains']},n:1,dest:'hand'}]}]);
  h.log('question',h.js(`!!pick`));
  if(h.js(`!!pick`))h.js(`const q=pick.qs[pick.i];answer([q.opts[0][0]]);0`);
  h.log('main',h.js(`Z('p1','hand').map(e=>e.card.name).join()||'-'`));
  res([{do:'damage',n:3,to:'eventPlayer'},{do:'damage',n:1,to:'opps'}],{type:'cast',player:'p2'});
  h.log('PV',h.js(`S.players.map(p=>p.life).slice(0,2).join('/')`));
};
