// Temple of the Dragon Queen : couleur puis Dragon révélé ou contrôlé, sinon engagé (614.1c, 614.12).
module.exports=async(W,h)=>{
  const run=async(label,{hand,bf,ans=0}={})=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;pick=null;S.active='p1';S.phase='main1';S.landsPlayed=0;for(const p of S.players){Z(p.id,'hand').length=0;}0`);
    if(bf)await h.add('Shivan Dragon','battlefield',bf);
    if(hand)await h.add(hand,'hand','p1');
    await h.add('Temple of the Dragon Queen','hand','p1');
    h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Temple of the Dragon Queen');const c=takeCard(e.id).e;const p=addPerm(c.card,'p1',{enteredTurn:S.turn});enterWithChoices(p,compute(S).X);0`);
    for(let i=0;i<4&&h.js(`!!(pick&&pick.qs)`);i++){h.log(' question :',h.js(`pick.qs[0].q.slice(27,80)`));h.js(`const q=pick.qs[0];answer(q.key==='cc'?'R':q.a[${ans}][0]);0`);}
    h.log(label,h.js(`const p=S.perms.find(p=>p.card.name==='Temple of the Dragon Queen');(p.tapped?'engagé':'dégagé')+' '+p.params.chosenColor`));
  };
  await run('Dragon révélé :',{hand:'Shivan Dragon'});
  await run('Dragon en main, refus :',{hand:'Shivan Dragon',ans:1});
  await run('sans Dragon :',{hand:'Grizzly Bears'});
  await run('Dragon contrôlé :',{bf:'p1'});
  await run('Dragon adverse :',{bf:'p2'});
};
