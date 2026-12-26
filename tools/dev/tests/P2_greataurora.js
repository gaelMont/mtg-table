// The Great Aurora : main + permanents possédés (jetons compris) dans la bibliothèque, autant de pioches, terrains au choix, sort exilé.
module.exports=async(W,h)=>{
  h.js(`Math.random=()=>0;S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';S.phase='main1';for(const p of S.players){Z(p.id,'library').length=0;Z(p.id,'hand').length=0;Z(p.id,'graveyard').length=0;Z(p.id,'exile').length=0;}0`);
  await h.add('Grizzly Bears','battlefield','p1');await h.add('Forest','hand','p1');await h.add('Lightning Bolt','hand','p1');
  h.js(`addPerm({name:'Soldat',types:['Creature'],sub:['Soldier'],colors:['W'],p:1,t:1,token:true,cost:'',mv:0,abilities:[]},'p1');0`);
  await h.add('Mountain','library','p1');
  await h.add('Hill Giant','battlefield','p2');await h.add('Island','library','p2');
  await h.add('The Great Aurora','hand','p1');
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='The Great Aurora');takeCard(e.id);S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{...e,controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);
  let n=0;while(h.js(`!!(pick&&pick.qs)`)&&n++<4){h.log('question :',h.js(`pick.qs[pick.i].q.slice(0,80)+' | '+pick.qs[pick.i].opts.map(o=>o[1]).join(' ; ')`));h.js(`answer(pick.qs[pick.i].opts.map(o=>o[0]));0`);}
  for(const p of ['p1','p2'])h.log(p,h.js(`'BF '+S.perms.filter(q=>q.owner==='${p}').map(q=>q.card.name).sort().join(',')+' | main '+Z('${p}','hand').map(e=>e.card.name).sort().join(',')+' | bibl. '+Z('${p}','library').length+' | exil '+Z('${p}','exile').map(e=>e.card.name).join(',')`));
};
