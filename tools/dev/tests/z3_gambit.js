// Illusionist's Gambit : attaquants retirés du combat et dégagés, combat supplémentaire, attaque obligatoire mais pas contre son lanceur (506.4, 500.8, 508.1c-d).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];pick=null;S.combat=null;S.turn=5;S.active='p1';S.phase='attack';if(!P_('p3'))S.players.push({id:'p3',name:'J3',life:40,zones:{hand:[],library:freshLib(),graveyard:[],exile:[]}});0`);
  const b=await h.add('Grizzly Bears','battlefield','p1');
  const names=()=>h.js(`Object.keys(S.combat?.attackers||{}).length+' attaquant(s), engagé '+!!S.perms.find(p=>p.uid==='${b}').tapped`);
  h.js(`for(const p of S.perms)p.sick=false;atkSel={'${b}':'p2'};declareAttackers(true);pushPending();0`);
  const can=(who,ph)=>h.jsa(`const c=clone(await dbCard("Illusionist's Gambit"));const o=[S.active,S.phase];S.active='p1';S.phase='${ph}';render();pick={mode:'check',kind:'cast',card:c,player:'${who}',fromZone:'hand',way:null};const t=timing(c,'${who}','cast');pick=null;[S.active,S.phase]=o;return t.ok?'oui':'non'`);
  h.log('lançable : adversaire aux bloqueurs',await can('p2','block'),'| attaquant',await can('p1','block'),'| hors bloqueurs',await can('p2','attack'));
  h.js(`S.phase='block';blkSel={};declareBlockers(true);0`);
  await h.add("Illusionist's Gambit",'hand','p2');
  h.log('avant :',names());
  await h.jsa(`const e=Z('p2','hand').find(x=>x.card.name==="Illusionist's Gambit");takeCard(e.id);const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p2',src:{...e,controller:'p2'},srcUid:null,perm:null,way:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{X:0},forced:false,thisAb:null});resolveTop();render();return 1`);
  h.log('après :',names());
  h.js(`for(let i=0;i<8&&S.phase!=='attack';i++)nextStep();0`);
  if(h.js(`S.phase`)!=='attack')h.js(`for(let i=0;i<8&&S.phase!=='bcombat';i++)nextStep();0`);
  h.js(`pushPending();for(let i=0;i<5&&S.stack.length;i++)resolveTop();render();0`);
  h.log('phase',h.js(`S.phase`),'| effets',h.js(`S.emblems.length`));
  if(h.js(`S.phase`)==='bcombat')h.js(`nextStep();render();0`);
  const iss=(sel)=>h.js(`(()=>{atkSel=${sel};const r=attackIssues(compute(S).X);atkSel={};return r.length?r.join(' ; '):'légal'})()`);
  h.log('contre p2 :',iss(`{'${b}':'p2'}`));
  h.log('contre p3 :',iss(`{'${b}':'p3'}`));
  h.log('sans attaquer :',iss(`{}`));
};
