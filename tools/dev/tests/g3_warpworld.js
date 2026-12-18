// Warp World : chaque joueur mélange ses permanents (jetons compris) dans sa bibliothèque, révèle autant de cartes, met artefacts/créatures/terrains puis enchantements sur le champ de bataille, le reste au-dessous (Math.random figé pour un résultat stable).
module.exports=async(W,h)=>{
  h.js(`Math.random=()=>0;S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';S.phase='main1';for(const p of S.players){Z(p.id,'library').length=0;Z(p.id,'hand').length=0;Z(p.id,'graveyard').length=0;}0`);
  await h.add('Forest','battlefield','p1');await h.add('Forest','battlefield','p1');
  h.js(`addPerm({name:'Soldat',types:['Creature'],sub:['Soldier'],colors:['W'],p:1,t:1,token:true,cost:'',mv:0,abilities:[]},'p1');0`);
  for(const n of ['Forest','Forest','Forest','Lightning Bolt','Mountain'])await h.add(n,'library','p1');
  await h.add('Grizzly Bears','battlefield','p2');
  for(const n of ['Pacifism','Doom Blade','Wrath of God','Forest'])await h.add(n,'library','p2');
  await h.add('Warp World','hand','p1');
  const cast=()=>h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Warp World');const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{...e,controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'p1',card:e.card,stackUid:uid});pushPending();resolveTop();0`);
  const st=p=>h.js(`'BF '+S.perms.filter(q=>q.owner==='${p}').map(q=>q.card.name+(q.attachedTo?'>'+(S.perms.find(z=>z.uid===q.attachedTo)?.card.name||q.attachedTo):'')).sort().join(',')+' | bibl. '+Z('${p}','library').length+' ('+Z('${p}','library').map(e=>e.card.name).join(',')+')'`);
  h.log('avant p1',await st('p1'));h.log('avant p2',await st('p2'));
  cast();
  h.log('après p1',await st('p1'));h.log('après p2',await st('p2'));
  h.log(h.js(`(S.log||[]).filter(l=>/révèle|bibliothèque et la mélange/.test(String(l.t||l))).map(l=>String(l.t||l)).join(' / ')`));
  // Aura révélée : arrive avec un objet légal à enchanter, sinon elle reste et va au-dessous de la bibliothèque
  const sc=async(label,bf,lib)=>{h.js(`S.perms=[];S.stack=[];for(const p of S.players){Z(p.id,'library').length=0;Z(p.id,'hand').length=0;}0`);
    for(const n of bf)await h.add(n,'battlefield','p1');for(const n of lib)await h.add(n,'library','p1');await h.add('Warp World','hand','p1');cast();h.log(label,await st('p1'));};
  await sc('Aura seule avec une créature',['Grizzly Bears'],['Pacifism']);
  await sc('Aura, créature et terrain',['Grizzly Bears','Forest'],['Pacifism']);
  await sc('Aura sans rien à enchanter',['Forest'],['Pacifism']);
  // plusieurs objets possibles : le joueur choisit ce que l'Aura enchante (303.4f)
  await sc('Aura avec deux créatures (choix en attente)',['Grizzly Bears','Hill Giant','Forest'],['Pacifism']);
  h.log(' question :',h.js(`pick&&pick.qs?pick.qs[pick.i].q.slice(0,70)+' | '+pick.qs[pick.i].opts.map(o=>o[1]).join(' ; '):'aucune'`));
  if(h.js(`!!(pick&&pick.qs)`)){h.js(`answer([pick.qs[pick.i].opts[1][0]]);0`);for(let i=0;i<4&&h.js(`!!pick`);i++)h.js(`answer([pick.qs[pick.i].opts[0][0]]);0`);h.log(' après le choix :',await st('p1'));}
};
