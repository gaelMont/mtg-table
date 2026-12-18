// Wedding Ring : jeton copie pour l'adversaire ciblé ; pioche et gain de vie de l'adversaire pendant son tour (condition « contrôle un artefact nommé »)
module.exports=async(W,h)=>{
  for(let i=0;i<5;i++){await h.add('Plains','library','p1');await h.add('Plains','library','p2');}
  const hd=(p)=>h.js(`Z('${p}',  'hand').length`);
  h.js(`for(const p of ['p1','p2'])for(const e of Z(p,'hand').slice())takeCard(e.id);0`);
  const rid=await h.add('Wedding Ring','hand','p1');
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Wedding Ring');takeCard(e.id);S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:true,owner:'p1',fromZone:'hand',fromHand:true,units:[{...unitOf({duration:'eot',parts:[],actions:[]},''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);
  h.log('en attente',h.js(`S.pending.length+' '+JSON.stringify((S.pending[0]||{}).sel||null)+' '+Object.keys(S.pending[0]||{}).join(',')`));
  h.js(`S.pending[0].sel=['P:p2'];pushPending();0`);
  h.log('pile',h.js(`S.stack.length+' '+S.stack.map(x=>x.name).join(',')`));
  h.js(`while(S.stack.length)resolveTop();0`);
  const own=()=>h.js(`S.perms.filter(p=>p.card.name==='Wedding Ring').map(p=>p.controller+(p.card.token?' (jeton)':'')).join(' ; ')`);
  h.log('permanents',own());
  const hand=()=>h.js(`'p1 '+Z('p1','hand').length+' ; p2 '+Z('p2','hand').length`);
  const life=()=>h.js(`'p1 '+S.players[0].life+' ; p2 '+S.players[1].life`);
  const drain=()=>h.js(`for(let i=0;i<8&&(S.pending.length||S.stack.length);i++){if(S.pending.length)pushPending();else resolveTop();}0`);
  // pioche de p2 pendant son tour : p1 pioche
  h.js(`S.active='p2';drawP('p2',1);0`);await drain();
  h.log('p2 pioche à son tour',await hand());
  // pioche de p2 pendant le tour de p1 : rien
  h.js(`S.active='p1';drawP('p2',1);0`);await drain();
  h.log('p2 pioche pendant le tour de p1',await hand());
  // gain de vie de p2 à son tour : p1 gagne autant
  h.js(`S.active='p2';gainP('p2',3);0`);await drain();
  h.log('p2 gagne 3 PV à son tour',await life());
  h.js(`S.active='p1';gainP('p2',2);0`);await drain();
  h.log('p2 gagne 2 PV pendant le tour de p1',await life());
  // le jeton disparaît : plus aucun déclencheur
  h.js(`const t=S.perms.find(p=>p.card.token&&p.card.name==='Wedding Ring');removePerm(t.uid,'gy',compute(S).X);0`);
  h.js(`S.active='p2';drawP('p2',1);0`);await drain();
  h.log('sans jeton, p2 pioche à son tour',await hand());
};
