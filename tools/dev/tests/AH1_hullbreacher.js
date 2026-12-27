// Hullbreacher : les pioches adverses (sauf la première de l'étape de pioche) deviennent un Trésor pour son contrôleur
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p2';S.phase='main1';S.turn=3;0`);
  await h.add('Hullbreacher','battlefield','p1');
  const st=()=>`main p1 ${h.js(`Z('p1','hand').length`)} p2 ${h.js(`Z('p2','hand').length`)} | Trésors p1 ${h.js(`S.perms.filter(p=>p.card.name==='Treasure'&&p.controller!=='p2').length`)}`;
  const d=(p,n)=>h.js(`drawP('${p}',${n});render();0`);
  h.js(`Z('p1','hand').length=0;Z('p2','hand').length=0;0`);
  d('p1',1);h.log('p1 pioche (contrôleur) :',st());
  d('p2',2);h.log('p2 pioche 2 hors étape :',st());
  h.js(`S.phase='draw';0`);d('p2',1);h.log('étape de pioche p2, 1re :',st());
  d('p2',1);h.log('étape de pioche p2, 2e :',st());
  h.js(`S.phase='main1';0`);await h.add('Hullbreacher','battlefield','p1');d('p2',1);h.log('deux Hullbreacher, un seul Trésor :',st());
  await h.add('Thought Reflection','battlefield','p2');d('p2',1);h.log('avec Thought Reflection, sans fenêtre (Hullbreacher d\'abord) :',st());
  h.js(`Z('p2','library').length=0;0`);d('p2',1);h.log('bibliothèque vide : perdu ?',h.js(`!!S.players.find(p=>p.id==='p2').drewEmpty`),st());
  for(const v of ['0','autre']){const n=h.js(`(()=>{S.stack.push({uid:'so'+(S.nextId++),kind:'ability',name:'Pioche test',controller:'p2',src:{name:'Pioche test',controller:'p2',colors:[],types:[],sub:[],super:[],kws:[]},units:[{parts:[],actions:[{do:'draw',who:'you',n:1}],targets:[],targets2:[]}],params:{},forced:false,thisAb:{}});resolveTop();let k=0;while(pick&&pick.mode==='choice'&&k++<5){const A={};for(const q of pick.qs)A[q.key]=['${v}'];pick=null;resolveTop(A);}return k})()`);h.log('choix',v,': questions',n,st());}
};
