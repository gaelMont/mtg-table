// Basalt Ravager (blessures) et White Lotus Tile (X manas d'une seule couleur) : type de créature le plus nombreux
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.pending=[];S.stack=[];for(const p of S.players)for(const z in p.zones)p.zones[z]=[];0`);
  await h.add('Llanowar Elves','battlefield','p1');await h.add('Elvish Mystic','battlefield','p1');await h.add('Grizzly Bears','battlefield','p1');
  const t=await h.add('White Lotus Tile','battlefield','p1');
  h.js(`S.perms.forEach(p=>p.tapped=false);S.pending=[];0`);
  const pay=c=>h.js(`(()=>{S.perms.filter(p=>p.card.name!=='White Lotus Tile').forEach(p=>p.tapped=true);const r=payable('p1','${c}',0,compute(S).X);return r.ok+' '+(r.ok?r.colorsSpent.join(''):'')})()`);
  h.log('{G}{G}',pay('{G}{G}'),'| {G}{U}',pay('{G}{U}'),'| {1}{G}',pay('{1}{G}'));
  h.js(`S.perms.forEach(p=>p.tapped=false);0`);
  await h.add('Basalt Ravager','battlefield','p1');
  await h.jsa(`const c=await dbCard('Basalt Ravager');const ab=c.abilities[0];const p=S.perms.find(x=>x.card.name==='Basalt Ravager');S.pending=[];S.stack=[];const X=compute(S).X;runActions(ab.do,{name:c.name,controller:'p1',srcUid:p.uid,src:srcOfCard(c,'p1'),units:[],params:{}},X,['P:p2'],{},'k');render();return 0`);
  h.log('PV p2',h.js(`P_('p2').life`));
};
