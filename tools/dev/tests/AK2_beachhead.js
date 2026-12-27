// Fortified Beachhead : arrive engagé sauf Soldat révélé ou contrôlé (614.1c, 614.12).
module.exports=async(W,h)=>{
  const run=async(label,{hand,bf,ans}={})=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;pick=null;S.active='p1';S.phase='main1';S.landsPlayed=0;for(const p of S.players){Z(p.id,'hand').length=0;}0`);
    if(bf)await h.add('Elite Vanguard','battlefield',bf);
    if(hand)await h.add(hand,'hand','p1');
    const id=await h.add('Fortified Beachhead','hand','p1');
    h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Fortified Beachhead');const c=takeCard(e.id).e;const p=addPerm(c.card,'p1',{enteredTurn:S.turn});enterWithChoices(p,compute(S).X);0`);
    if(h.js(`!!(pick&&pick.qs)`)){h.log(' question :',h.js(`pick.qs[0].q.slice(0,80)+' ['+pick.qs[0].a.map(o=>o[1]).join(' ; ')+']'`));h.js(`answer(pick.qs[0].a[${ans||0}][0]);0`);}
    h.log(label,h.js(`S.perms.find(p=>p.card.name==='Fortified Beachhead').tapped?'engagé':'dégagé'`));
  };
  await run('Soldat en main, révélé :',{hand:'Elite Vanguard'});
  await run('Soldat en main, refus :',{hand:'Elite Vanguard',ans:1});
  await run('sans Soldat :',{hand:'Grizzly Bears'});
  await run('Soldat contrôlé :',{bf:'p1'});
  await run('Soldat adverse :',{bf:'p2'});
};
