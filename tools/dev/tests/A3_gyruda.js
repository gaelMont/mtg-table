// Gyruda : chaque joueur meule 4, puis une carte de créature de valeur de mana paire parmi elles arrive sous ton contrôle.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';S.players.forEach(p=>{Z(p.id,'graveyard').length=0;Z(p.id,'library').length=0});render();0`);
  await h.add('Grizzly Bears','graveyard','p1');
  for(const n of ['Island','Island','Island','Hill Giant'])await h.add(n,'library','p1');
  for(const n of ['Island','Island','Island','Wall of Stone'])await h.add(n,'library','p2');
  await h.add('Island','library','p1');
  await h.jsa(`const c=clone(await dbCard('Gyruda, Doom of Depths'));const a=c.abilities.find(a=>a.kind==='triggered');S.stack.push({uid:'gy',kind:'ability',name:c.name,text:a.text,card:c,controller:'p1',srcUid:null,perm:null,units:[{...unitOf({actions:a.do},''),targets:[]}],params:{},forced:false});resolveTop();return 1`);
  h.js(`for(let i=0;i<4&&pick;i++)answer([pick.q?.opts?.[0]?.[0]]);0`);
  h.log(' en jeu :',h.js(`S.perms.map(p=>p.card.name+' ('+p.controller+')').join(', ')||'rien'`));
  h.log(' cimetières :',h.js(`S.players.slice(0,2).map(p=>Z(p.id,'graveyard').length).join('/')`));
};
