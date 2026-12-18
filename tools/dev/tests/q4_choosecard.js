// forEachPlayer + chooseCard : le choix est restreint aux permanents du joueur itéré (Chaos Defiler, Mythos of Snapdax).
module.exports=async(W,h)=>{
  const names=p=>h.js(`S.perms.filter(x=>x.controller==='${p}').map(x=>x.card.name).sort().join(', ')||'rien'`);
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.active='p1';S.phase='main1';0`);
  const answers=()=>{const qs=[];for(let k=0;k<12&&h.js(`!!pick`);k++){const q=h.js(`pick.qs[pick.i]`);qs.push(q.q);h.js(`answer(${JSON.stringify(q.opts?[q.opts[0][0]]:'yes')})`);}return qs;};
  // Chaos Defiler : seul permanent non indestructible choisi, donc détruit sans hasard
  reset();
  h.js(`if(!S.players.some(p=>p.id==='p3'))S.players.push({id:'p3',name:'J3',life:40,zones:{hand:[],library:freshLib(),graveyard:[],exile:[]}});0`);
  await h.add('Chaos Defiler','battlefield','p1');
  await h.add('Grizzly Bears','battlefield','p2');await h.add('Plains','battlefield','p2');await h.add('Darksteel Colossus','battlefield','p3');
  await h.add('Grizzly Bears','battlefield','p1');
  const ab=h.js(`(S.perms.find(p=>p.card.name==='Chaos Defiler')||{}).uid`);
  h.log('Chaos Defiler en jeu :',!!ab);
  h.js(`const p=S.perms.find(p=>p.card.name==='Chaos Defiler');emit({type:'etb',uid:p.uid,card:p.card,controller:'p1'});pushPending();for(let i=0;i<5&&S.stack.length;i++){resolveTop();}0`);
  const q=answers();
  for(let i=0;i<5&&h.js(`S.stack.length`);i++)h.js(`resolveTop();0`);
  h.log('questions :',q.length,'; p2 :',await names('p2'),'; p3 :',await names('p3'),'; p1 :',await names('p1'));
  // Mythos of Snapdax sans BR : chacun choisit pour soi
  reset();
  for(const n of ['Grizzly Bears','Runeclaw Bear','Sol Ring','Mind Stone'])await h.add(n,'battlefield','p1');
  for(const n of ['Hill Giant','Grizzly Bears','Sol Ring'])await h.add(n,'battlefield','p2');
  await h.add('Mythos of Snapdax','hand','p1');
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Mythos of Snapdax');const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});pushPending();resolveTop();0`);
  h.log('pick après lancement :',h.js(`!!pick`));
  const q2=answers();
  h.log('Mythos : questions',q2.length,'; p1 garde :',await names('p1'),'; p2 garde :',await names('p2'));
  // avec {B}{R} dépensés : le lanceur choisit pour chaque joueur (question posée au lanceur, parmi les permanents du joueur itéré)
  reset();
  for(const n of ['Grizzly Bears','Runeclaw Bear','Sol Ring','Mind Stone'])await h.add(n,'battlefield','p1');
  for(const n of ['Hill Giant','Grizzly Bears','Sol Ring','Mind Stone'])await h.add(n,'battlefield','p2');
  await h.add('Mythos of Snapdax','hand','p1');
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Mythos of Snapdax');const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{},colorsSpent:['B','R'],forced:false,thisAb:null});pushPending();resolveTop();0`);
  const q3=answers();
  h.log('Mythos BR : questions',q3.length,'; toutes posées à',[...new Set(q3.map(x=>x.split(' ')[0]))].join(','),'; p2 garde :',await names('p2'));
};
