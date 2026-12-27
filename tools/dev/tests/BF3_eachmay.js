// Wernog (alias Will the Wise) : chaque adversaire peut investiguer ; qui refuse perd 1 PV ; vous investiguez 1 + N fois.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.turn=3;S.phase='main1';if(!P_('p3'))S.players.push({id:'p3',name:'J3',life:40,zones:{hand:[],library:freshLib(),graveyard:[],exile:[]}});for(const p of S.players)p.life=40;0`);
  const w=await h.add('Will the Wise','hand','p1');
  const run=async(ans)=>{
    h.js(`for(let i=0;i<6&&(pick||S.stack.length);i++){if(pick){const q=pick.qs[pick.i];answer([/J3/.test(q.q)?'${ans.p3}':'${ans.p2}']);}else resolveTop();}0`);
    h.log('PV',h.js(`S.players.map(p=>p.id+'='+p.life).join(' ')`),'| indices',h.js(`S.players.map(p=>p.id+'='+S.perms.filter(x=>x.controller===p.id&&x.card.name.startsWith('Clue')).length).join(' ')`));
  };
  h.js(`const l=takeCard('${w}');const p=addPerm(l.e.card,'p1');emit({type:'etb',uid:p.uid},compute(S).X);pushPending();0`);
  await run({p2:'yes',p3:'no'});
  h.js(`const u=S.perms.find(x=>x.card.name==='Will the Wise').uid;runActions([{do:'destroy',to:'self'}],{name:'test',controller:'p1',srcUid:u},compute(S).X,[],{},'t');pushPending();0`);h.log('Wernog en jeu',h.js(`S.perms.filter(x=>x.card.name==='Will the Wise').length`),'pile',h.js(`S.stack.length`));
  await run({p2:'no',p3:'no'});
};
