// Contraintes d'oracle oubliées : « à moins que », « vous pouvez », « jusqu'à », évasion, valeur de mana totale.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.effects=[];S.active='p1';S.phase='main1';for(const p of S.players){p.life=40;Z(p.id,'library').length=0;Z(p.id,'hand').length=0;Z(p.id,'graveyard').length=0;Z(p.id,'exile').length=0;}0`);
  const state=()=>h.js(`(()=>{const P=S.perms.map(p=>p.card.name).join(', ');return 'champ ['+P+'] main ['+Z('p1','hand').map(e=>e.card.name).join()+'] cim ['+Z('p1','graveyard').map(e=>e.card.name).join()+']'})()`);
  // résout les actions d'une carte ; rep(q) donne la réponse à chaque question
  const run=async(name,pickActs,rep,extra='{}')=>{
    await h.jsa(`const c=await dbCard(${JSON.stringify(name)});const a=${pickActs};S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:c.name,text:'',controller:'p1',srcUid:null,src:{uid:'x',name:c.name,controller:'p1',colors:[],types:[],sub:[],super:[],kws:[]},units:[{actions:clone(a),targets:${extra}.t||[],targets2:[],parts:[]}],params:{}});resolveTop();return 0`);
    for(let i=0;i<6&&h.js(`!!pick`);i++){const q=h.js(`(()=>{const Q=pick.qs[pick.i];return {n:Q.pickN||0,min:Q.pickMin,o:(Q.opts||Q.a).map(o=>o[1])}})()`);const r=rep(q,i);h.log('  question',q.n?`${q.min}..${q.n}`:'',q.o.join(' / '),'->',JSON.stringify(r));h.js(`const Q=pick.qs[pick.i];const O=Q.opts||Q.a;const r=${JSON.stringify(r)};answer(Array.isArray(r)?r.map(j=>O[j][0]):O[r][0]);0`);}
  };
  const none=()=>[],first=q=>q.n?[0]:0;
  for(const [name,card] of [['Thirst for Knowledge','Sol Ring'],['Compulsive Research','Forest']]){
    reset();for(const n of ['Grizzly Bears','Hill Giant','Craw Wurm'])await h.add(n,'library');await h.add(card,'hand');
    await run(name,'c.spell.actions.map(x=>({...x,who:"you"}))',q=>q.n?[0]:0);h.log(name,state());
  }
  for(const name of ['Kaalia of the Vast','Elvish Piper','Sneak Attack','Terrain Generator','Master Transmuter']){
    reset();await h.add(name==='Terrain Generator'?'Forest':name==='Master Transmuter'?'Sol Ring':'Shivan Dragon','hand');
    await run(name,'(c.activations?.[0]?.actions||c.abilities.find(x=>x.do).do)',none);h.log(name,state());
  }
  reset();await h.add('Sol Ring','hand');await run('Ugin, the Spirit Dragon','c.activations[2].actions.slice(2)',none);h.log('Ugin',state());
  for(const [name] of [['Uro, Titan of Nature\'s Wrath'],['Kroxa, Titan of Death\'s Hunger'],['Phlage, Titan of Fire\'s Fury']])for(const way of ['','escape']){
    reset();await h.jsa(`const c=await dbCard(${JSON.stringify(name)});const p=addPerm(clone(c),'p1');wayOnEnter({way:'${way}',controller:'p1',src:{}},p);const a=c.abilities.find(x=>/unless it escaped/.test(x.text||''));S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:c.name,text:'',controller:'p1',srcUid:p.uid,src:srcOfObj(compute(S).X.objs[p.uid]),units:[{actions:clone(a.do),targets:[],targets2:[],parts:[]}],params:clone(p.params||{})});resolveTop();return 0`);
    h.log(name.split(',')[0],way||'normal',h.js(`S.perms.length?'reste':'sacrifié'`));
  }
  reset();for(const n of ['Craw Wurm','Grizzly Bears','Hill Giant','Llanowar Elves'])await h.add(n,'library');
  await run('Protean Hulk','c.abilities.find(x=>x.do).do',q=>q.o.map((o,i)=>i).filter(i=>/Grizzly|Hill/.test(q.o[i])));h.log('Hulk',state());
  reset();for(const n of ['Craw Wurm','Grizzly Bears','Hill Giant'])await h.add(n,'library');
  await h.jsa(`const c=await dbCard('World Shaper');return c.abilities.find(x=>x.do&&x.do[0].do==='mill').may`).then(v=>h.log('World Shaper may',v));
  await h.jsa(`const c=await dbCard('Hullbreaker Horror');const a=c.abilities.find(x=>x.modes);return [a.choose,a.chooseMin].join()`).then(v=>h.log('Hullbreaker modes choose,min',v));
  await h.jsa(`const c=await dbCard('Oblivion Sower');return c.abilities.find(x=>x.do).do[1].optional`).then(v=>h.log('Oblivion Sower optional',v));
};
