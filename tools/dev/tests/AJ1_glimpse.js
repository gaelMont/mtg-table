// Glimpse of Tomorrow : mélange ses permanents (jetons compris), révèle autant de cartes, permanents non-Aura puis Auras, le reste au-dessous (702.62, 303.4f).
module.exports=async(W,h)=>{
  h.js(`Math.random=()=>0;shuffleLib=pid=>{const o=['Pacifism','Grizzly Bears','Lightning Bolt','Sol Ring'];const k=e=>{const i=o.indexOf(e.card.name);return i<0?9:i};Z(pid,'library').sort((a,b)=>k(a)-k(b));};S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';S.phase='main1';for(const p of S.players){Z(p.id,'library').length=0;Z(p.id,'hand').length=0;Z(p.id,'graveyard').length=0;}0`);
  await h.add('Forest','battlefield','p1');await h.add('Forest','battlefield','p1');await h.add('Forest','battlefield','p1');
  h.js(`addPerm({name:'Soldat',types:['Creature'],sub:['Soldier'],colors:['W'],p:1,t:1,token:true,cost:'',mv:0,abilities:[]},'p1');0`);
  await h.add('Hill Giant','battlefield','p2');
  for(const n of ['Grizzly Bears','Pacifism','Lightning Bolt','Sol Ring','Mountain','Doom Blade'])await h.add(n,'library','p1');
  await h.add('Glimpse of Tomorrow','hand','p1');
  h.js(`const e=Z('p1','hand')[0];Z('p1','hand').length=0;const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{...e,controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);
  for(let i=0;i<4&&h.js(`!!pick`);i++)h.js(`answer([pick.qs[pick.i].opts[0][0]]);0`);
  for(const p of ['p1','p2'])h.log(p,h.js(`'BF '+S.perms.filter(q=>q.owner==='${p}').map(q=>q.card.name+(q.attachedTo?'>'+(S.perms.find(z=>z.uid===q.attachedTo)?.card.name||q.attachedTo):'')).sort().join(',')+' | bibl. '+Z('${p}','library').map(e=>e.card.name).sort().join(',')`));
};
