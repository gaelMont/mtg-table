// Warp World : deux Auras « Enchant permanent » arrivent ensemble (même étape) : aucune ne peut enchanter l'autre, les hôtes sont choisis avant l'arrivée (303.4f, 603.6a).
module.exports=async(W,h)=>{
  h.js(`Math.random=()=>0;S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';S.phase='main1';for(const p of S.players){Z(p.id,'library').length=0;Z(p.id,'hand').length=0;Z(p.id,'graveyard').length=0;}0`);
  for(let i=0;i<4;i++)h.js(`addPerm({name:'Soldat',types:['Creature'],sub:['Soldier'],colors:['W'],p:1,t:1,token:true,cost:'',mv:0,abilities:[]},'p1');0`);
  for(const n of ['Grizzly Bears',"Faith's Fetters","Faith's Fetters",'Forest'])await h.add(n,'library','p1');
  await h.add('Warp World','hand','p1');
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Warp World');const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{...e,controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'p1',card:e.card,stackUid:uid});pushPending();resolveTop();0`);
  for(let i=0;i<6&&h.js(`!!(pick&&pick.qs)`);i++){h.log('question',i+1,':',h.js(`pick.qs[pick.i].opts.map(o=>o[1]).join(' ; ')`));h.js(`answer([pick.qs[pick.i].opts[0][0]]);0`);}
  h.log('BF',h.js(`S.perms.filter(q=>q.owner==='p1').map(q=>q.card.name+(q.attachedTo?'>'+(S.perms.find(z=>z.uid===q.attachedTo)?.card.name||q.attachedTo):'')).sort().join(',')`));
};
