// The Fallen : à l'entretien, 1 blessure à chaque adversaire et planeswalker qu'elle a blessé durant la partie (120.3).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.dmgGame={};S.active='p1';S.phase='upkeep';0`);
  const f=await h.add('The Fallen','battlefield','p1');
  const w=await h.add('Jace Beleren','battlefield','p2');
  const w2=await h.add('Chandra, Torch of Defiance','battlefield','p2');
  const st=()=>h.js(`'p2 PV '+P_('p2').life+' ; p3 PV '+(P_('p3')?P_('p3').life:'-')+' ; loyauté '+S.perms.filter(p=>p.card.types.includes('Planeswalker')).map(p=>p.card.name.slice(0,4)+p.counters.loyalty).join('/')`);
  const up=()=>{h.js(`emit({type:'step',step:'upkeep',player:S.active});pushPending();for(let i=0;i<5&&S.stack.length;i++)resolveTop();0`);};
  h.log('avant tout blessure :',st());up();h.log('upkeep sans historique :',st());
  h.js(`dealDmg(R.X.objs['${f}'],'P:p2',2,true,compute(S).X);dealDmg(R.X.objs['${f}'],'${w}',1,false,compute(S).X);0`);
  h.log('après blessures (2 au joueur, 1 à un Jace) :',st());
  up();h.log('upkeep : 1 au joueur et au Jace blessé :',st());
  h.js(`S.active='p2';0`);up();h.log('upkeep adverse : rien',st());
};
