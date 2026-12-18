// Breena, the Demagogue : « si cet adversaire a plus de PV qu'un autre de tes adversaires » (603.4), l'attaquant pioche, Breena donne deux marqueurs +1/+1 à une créature de son contrôleur
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.delayed=[];S.active='p1';S.phase='attack';S.turn=3;S.players.push({id:'p3',name:'J3',life:40,zones:{hand:[],library:freshLib(),graveyard:[],exile:[]}});0`);
  const br=await h.add('Breena, the Demagogue','battlefield','p1');
  const a1=await h.add('Grizzly Bears','battlefield','p1');
  const a2=await h.add('Grizzly Bears','battlefield','p2');
  const a3=await h.add('Grizzly Bears','battlefield','p3');
  const setLife=(l1,l2,l3)=>h.js(`S.players.find(p=>p.id==='p1').life=${l1};S.players.find(p=>p.id==='p2').life=${l2};S.players.find(p=>p.id==='p3').life=${l3};0`);
  const hand=pid=>h.js(`Z('${pid}','hand').length`);
  const ctrs=u=>h.js(`S.perms.find(p=>p.uid==='${u}').counters['+1/+1']||0`);
  const atk=(who,def,u)=>{h.js(`emit({type:'attackedOne',player:'${who}',defender:'${def}',attackers:['${u}']},compute(S).X);let g=0;while((S.pending.length||S.stack.length)&&g++<10){if(S.pending.length){pushPending();continue;}resolveTop();if(pick&&pick.mode==='choice'){const A={};for(const q of pick.qs)A[q.key]=['${a1}'];pick=null;resolveTop(A);}}0`);};
  const bilan=()=>`mains p1/p2/p3 ${hand('p1')}/${hand('p2')}/${hand('p3')} ; marqueurs Ours p1 ${ctrs(a1)}, Breena ${ctrs(br)}`;
  setLife(40,30,20);
  h.log('départ',bilan());
  atk('p1','p2',a1); h.log('p1 attaque p2 (30 PV, plus que p3 à 20) :',bilan());
  atk('p1','p3',a1); h.log('p1 attaque p3 (20 PV, le moins élevé) :',bilan());
  atk('p2','p3',a2); h.log('p2 attaque p3 (20 PV, pas plus que p2 à 30) :',bilan());
  atk('p3','p2',a3); h.log('p3 attaque p2 (30 PV > p3 20 PV, l\'attaquant compte) :',bilan());
  atk('p2','p1',a2); h.log('p2 attaque p1 (le contrôleur n\'est pas son propre adversaire) :',bilan());
  setLife(40,25,25);
  atk('p1','p2',a1); h.log('égalité 25/25, p1 attaque p2 :',bilan());
};
