// Karazikar : « chaque fois qu'un adversaire en attaque un autre » (508.1m), l'attaquant et toi piochez et perdez 1 PV
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.delayed=[];S.active='p1';S.phase='attack';S.turn=3;S.players.push({id:'p3',name:'J3',life:40,zones:{hand:[],library:freshLib(),graveyard:[],exile:[]}});0`);
  await h.add('Karazikar, the Eye Tyrant','battlefield','p1');
  const a1=await h.add('Grizzly Bears','battlefield','p1');
  const a2=await h.add('Grizzly Bears','battlefield','p2');
  const a3=await h.add('Grizzly Bears','battlefield','p3');
  const st=()=>['p1','p2','p3'].map(p=>h.js(`Z('${p}','hand').length`)+'/'+h.js(`S.players.find(q=>q.id==='${p}').life`)).join(' ');
  const atk=(who,def,u)=>{h.js(`emit({type:'attackedOne',player:'${who}',defender:'${def}',attackers:['${u}']},compute(S).X);let g=0;while((S.pending.length||S.stack.length)&&g++<10){if(S.pending.length){pushPending();continue;}resolveTop();if(pick&&pick.mode==='choice'){const A={};for(const q of pick.qs)A[q.key]=['${a2}'];pick=null;resolveTop(A);}}0`);};
  h.js(`S.players.forEach(p=>p.life=40);0`);
  h.log('départ (cartes/PV)',st());
  atk('p2','p3',a2); h.log('p2 attaque p3 :',st());
  atk('p3','p2',a3); h.log('p3 attaque p2 :',st());
  atk('p2','p1',a2); h.log('p2 attaque Karazikar (pas « un autre ») :',st());
};
