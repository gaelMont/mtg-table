// Silent-Blade Oni : à chaque blessure de combat à un joueur, regarde sa main et lance gratuitement un sort non-terrain parmi ces cartes (601.2, 608.2g)
module.exports=async(W,h)=>{
  await h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';S.players.forEach(p=>{Z(p.id,'hand').length=0});0`);
  const oni=await h.add('Silent-Blade Oni','battlefield','p1');
  await h.add('Forest','hand','p2');await h.add('Shock','hand','p2');await h.add('Lightning Bolt','hand','p1');
  await h.jsa(`const p=S.perms.find(x=>x.uid===${JSON.stringify(oni)});const X=compute(S).X;dealDmg({uid:p.uid,name:p.card.name,controller:p.controller,colors:[],types:['Creature'],kws:[]},'P:p2',6,true,X);pushPending();let g=0;while((S.stack.length||S.pending.length)&&!S.loop&&g++<6){pushPending();resolveTop();}return 1`);
  h.log('lançable :',await h.js(`S.loop?S.loop.castable.map(id=>locate(id).e.card.name).join(','):'aucune'`));
  h.log('zone :',await h.js(`S.loop?locate(S.loop.castable[0]).pid+'/'+locate(S.loop.castable[0]).z:'-'`));
  h.log('gratuit :',await h.js(`S.loop?String(S.loop.castFree):'-'`));  await h.js(`const id0=S.loop.castable[0];openCheck(locate(id0).e.card,'p1','cast',null,null,id0);0`);await h.js(`doStack();0`);
  h.log('pile :',await h.js(`S.stack.map(s=>(s.card?.name||s.name)+' ('+s.controller+')').join(',')`));
};
