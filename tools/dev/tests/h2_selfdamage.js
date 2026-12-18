// Stuffy Doll : se blesse elle-même (indestructible), puis inflige autant de blessures au joueur choisi (120.3, 603.2).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';0`);
  const d=await h.add('Stuffy Doll','battlefield','p1');
  h.js(`for(let i=0;i<3&&pick;i++)answer('p2');const p=S.perms.find(x=>x.card.name==='Stuffy Doll');p.params={...(p.params||{}),chosenPlayer:'p2'};0`);
  const life=()=>h.js(`S.players.find(x=>x.id==='p2').life`);
  h.log(' vie p2 avant :',life());
  const act=()=>h.jsa(`const p=S.perms.find(x=>x.card.name==='Stuffy Doll');const c=p.card;const ab=c.activations[0];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:c.name,text:ab.label,card:c,controller:'p1',owner:'p1',srcUid:p.uid,units:[{...unitOf(ab,''),targets:[],targets2:[]}],params:{}});resolveTop();for(let i=0;i<6;i++){while(pick)answer([]);if(S.pending.length)pushPending();if(S.stack.length)resolveTop();applySBA();}return 0`);
  await act();
  h.log(' apres 1 activation, vie p2 :',life(),'| Poupee presente :',h.js(`S.perms.some(x=>x.card.name==='Stuffy Doll')`));
  await act();
  h.log(' apres 2 activations, vie p2 :',life(),'| blessures sur la poupee :',h.js(`S.perms.find(x=>x.card.name==='Stuffy Doll')?.damage`));
};
