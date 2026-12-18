// Orvar, the All-Form : copie d'un autre permanent ciblé par son sort, et copie d'un permanent quand un adversaire le fait défausser (707.2, 603.4).
module.exports=async(W,h)=>{
  const drain=()=>{for(let i=0;i<6&&h.js(`S.stack.length`);i++){h.js(`resolveTop();pushPending();0`);
    while(h.js(`!!pick`)){h.js(`answer(pick.qs[pick.i].opts?[pick.qs[pick.i].opts[0][0]]:'yes')`);}}};
  const names=()=>h.js(`S.perms.map(q=>q.controller+':'+q.card.name+(q.card.token?'(jeton)':'')).sort().join(' ; ')`);
  h.js(`S.perms=[];S.stack=[];0`);
  const orv=await h.add('Orvar, the All-Form','battlefield','p1');
  const bear=await h.add('Grizzly Bears','battlefield','p1');
  const opp=await h.add('Runeclaw Bear','battlefield','p2');
  await h.add('Giant Growth','hand','p1');
  const cast=(tg)=>h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Giant Growth');const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:${JSON.stringify(tg)},targets2:[]}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'p1',card:e.card,stackUid:uid});pushPending();S.stack.length`);
  h.log('A cible Orvar lui-meme : piles',await cast([orv]));h.js(`S.stack=[];S.pending=[];0`);
  h.log('B cible creature adverse : piles',await cast([opp]));h.js(`S.stack=[];S.pending=[];0`);
  h.log('C cible Grizzly Bears : piles',await cast([bear]));
  h.js(`S.stack=S.stack.filter(x=>x.kind!=='spell');0`);drain();
  h.log(' permanents',await names());
  // D : défausse causée par un adversaire
  await h.add('Orvar, the All-Form','hand','p1');
  h.js(`EFFD=1;CURSO={controller:'p2'};const e=Z('p1','hand').find(x=>x.card.name==='Orvar, the All-Form');const c=e.card;takeCard(e.id);putCard('p1','graveyard',e);discardEv('p1',c);EFFD=0;CURSO=null;pushPending();0`);
  h.log('D defausse par adversaire : piles',h.js(`S.stack.length`),'pick',h.js(`!!pick`));
  drain();h.log(' permanents',await names());
  // E : deux cibles valides, choix du joueur (la seconde)
  const b2=await h.add('Runeclaw Bear','battlefield','p1');await h.add('Giant Growth','hand','p1');
  h.js(`S.stack=[];S.pending=[];0`);await cast([bear,b2]);
  h.js(`S.stack=S.stack.filter(x=>x.kind!=='spell');resolveTop();0`);
  h.log('E choix demande',h.js(`!!pick`),h.js(`pick&&pick.qs[pick.i].opts.length`));
  h.js(`answer(['${b2}'])`);drain();
  h.log(' jetons Runeclaw p1',h.js(`S.perms.filter(q=>q.controller==='p1'&&q.card.token&&q.card.name==='Runeclaw Bear').length`));
};
