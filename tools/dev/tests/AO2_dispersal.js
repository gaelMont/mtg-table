// Dispersal : chaque adversaire choisit, parmi ses non-terrains, un de plus haute valeur de mana (tous ses permanents comptant), puis renvois simultanés et défausses.
module.exports=async(W,h)=>{
  const run=()=>{for(let i=0;i<20&&(h.js(`S.stack.length`)||h.js(`!!pick`));i++){if(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);const v=q.opts?q.opts[q.opts.length-1][0]:q.a[0][0];h.log('  question :',q.q,q.opts?'['+q.opts.map(o=>o[1]).join()+']':'');h.js(`answer(${JSON.stringify(q.pickN?[v]:v)})`);}else h.js(`resolveTop();render();0`);}};
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';if(!P_('p4'))S.players.push({id:'p4',name:'J4',life:40,zones:{hand:[],library:freshLib(),graveyard:[],exile:[]}});for(const p of S.players){Z(p.id,'hand').length=0;}0`);
  h.log('setup');for(const n of ['Sol Ring','Grizzly Bears','Hill Giant','Air Elemental','Forest'])await h.add(n,'battlefield','p2');
  await h.add('Serra Angel','battlefield','p2');
  await h.add('Forest','battlefield','p4');await h.add('Sol Ring','battlefield','p1');await h.add('Shock','hand','p4');
  h.log('cast');await h.jsa(`try{const c=clone((await dbCard('Discovery')).back);S.stack.push({uid:'dp',kind:'spell',name:c.name,text:'',card:c,src:{name:c.name,controller:'p1',colors:c.colors,types:c.types,kws:[]},controller:'p1',owner:'p1',perm:null,units:[{...unitOf(c.spell,''),targets:[],targets2:[]}],params:{},forced:false});render();}catch(e){return e.stack}return 1`).then(r=>h.log(String(r).slice(0,900)));
  try{run();}catch(e){h.log(e.stack.split('\n').slice(0,8).join('\n'));return;}
  h.log('permanents',h.js(`S.perms.map(p=>p.controller+':'+p.card.name).sort().join()`));
  for(const p of ['p1','p2','p4'])h.log(p,'main',h.js(`Z('${p}','hand').map(e=>e.card.name).sort().join()`),'| cimetière',h.js(`Z('${p}','graveyard').map(e=>e.card.name).filter(n=>n!=='Dispersal').sort().join()`));
};
