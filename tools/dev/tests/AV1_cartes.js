// Blood of the Martyr (614.9, choix par source et créature), Blood Feud (701.14), Blinding Beam (502.3, ruling : toutes les créatures, aussi celles d'un autre joueur).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';S.players.push({id:'p3',name:'J3',life:40,zones:{hand:[],library:freshLib(),graveyard:[],exile:[]}});0`);
  const cast=(name,units)=>h.js(`(()=>{const e=Z('p1','hand').find(x=>x.card.name===${JSON.stringify(name)});const sp=e.card.spell;S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:${JSON.stringify(units)}.map(([m,t])=>({...unitOf(m==null?sp:sp.modes[m],''),targets:t})),params:{}});resolveTop();})()`);
  const life=()=>h.js(`S.players.map(p=>p.life).join('/')`);
  const dmg=u=>h.js(`(S.perms.find(p=>p.uid===${JSON.stringify(u)})||{}).damage||0`);
  const answer=a=>h.js(`(()=>{const q=pick.qs[0];const done=pick.done;const A={...pick.A,[q.key]:${JSON.stringify(a)}};pick=null;done(A);})()`);
  const asked=()=>h.js(`pick?.mode==='choice'?1:0`);
  const a=await h.add('Craw Wurm','battlefield','p2');
  const b=await h.add('Hill Giant','battlefield','p3');
  await h.add('Blood of the Martyr','hand','p1');await h.add('Blood Feud','hand','p1');
  cast('Blood of the Martyr',[[null,[]]]);
  cast('Blood Feud',[[null,[a,b]]]);
  h.log('question',asked(),'vie',life());
  answer('y');h.log('2e question',asked());
  answer('n');h.log('vie',life(),'blessures',dmg(a),dmg(b));
  // Pariah renvoie au porteur, Martyr renvoie au joueur : pas de boucle (614.5)
  const c=await h.add('Grizzly Bears','battlefield','p1');
  const pa=await h.jsa(`const k=await dbCard('Pariah');const p=addPerm(clone(k),'p1');p.attachedTo=${JSON.stringify(c)};render();return p.uid;`);
  h.js(`topRun(()=>{dealDmg({name:'Test',controller:'p2',colors:[],types:[],kws:[]},'P:p1',1,false,compute(S).X);});0`);
  h.log('Pariah : question',asked());answer('y');h.log('vie',life(),'blessures ours',dmg(c),'question',asked());
  // fin du tour : plus d'effet
  h.js(`S.turn++;topRun(()=>{dealDmg({name:'Test',controller:'p2',colors:[],types:[],kws:[]},${JSON.stringify(a)},1,false,compute(S).X);});0`);
  h.log('tour suivant : question',asked(),'blessures',dmg(a));
  // Blinding Beam, les deux modes (enlacement) puis étape de dégagement du joueur ciblé
  h.js(`S.perms=[];S.stack=[];0`);
  const x=await h.add('Grizzly Bears','battlefield','p2');
  const y=await h.add('Hill Giant','battlefield','p2');
  const l=await h.add('Swamp','battlefield','p2');
  await h.add('Seedborn Muse','battlefield','p3');
  const z=await h.add('Craw Wurm','battlefield','p3');
  await h.add('Blinding Beam','hand','p1');
  cast('Blinding Beam',[[0,[x,y]],[1,['P:p2']]]);
  const t=()=>h.js(`${JSON.stringify([x,y,l,z])}.map(u=>S.perms.find(q=>q.uid===u).tapped?1:0).join('')`);
  h.log('après résolution',t());
  const late=await h.add('Llanowar Elves','battlefield','p2');
  const step=p=>h.js(`S.perms.forEach(q=>q.tapped=true);S.active='${p}';S.stack=[];enterStep('untap');0`);
  step('p2');await h.sleep(50);h.log('1er dégagement p2 (ours, géant, marais, guivre p3)',t(),'arrivé après',h.js(`S.perms.find(q=>q.uid===${JSON.stringify(late)}).tapped?1:0`));
  step('p2');await h.sleep(50);h.log('2e dégagement p2',t());

  // blessures de combat : le choix annule puis rejoue toute l'étape (510.2)
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';pick=null;S.players.forEach(p=>p.life=40);0`);
  const f=await h.add('Craw Wurm','battlefield','p1');const g=await h.add('Hill Giant','battlefield','p2');
  await h.add('Blood of the Martyr','hand','p1');cast('Blood of the Martyr',[[null,[]]]);
  h.js(`S.combat={attackers:{'${f}':'p2'},blockers:{'${g}':'${f}'},blocked:{'${f}':true},assign:{},hadFS:{}};S.phase='cdamage';render();topRun(()=>dealDamage(true));0`);
  h.log('combat : question',asked());answer(h.js(`pick.qs[0].opts.map(o=>o[0])`));h.log('vie',life(),'blessures',dmg(f),dmg(g),'question',asked());
};
