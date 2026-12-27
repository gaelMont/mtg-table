// Audit oracle : Lackey (tu peux), Crawling Sensation (tu peux, première fois par tour), Lord of the Forsaken (mana du cimetière).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.ts=null;S.active='p1';S.phase='main1';for(const p of S.players){Z(p.id,'hand').length=0;Z(p.id,'graveyard').length=0;}0`);
  reset();await h.add('Goblin Piker','hand','p1');const g=await h.add('Goblin Lackey','battlefield','p1');
  h.js(`S.pending=[];emit({type:'damage',uid:'${g}',src:'${g}',toPlayer:'p2',n:1},compute(S).X);pushPending();resolveTop();0`);
  h.log('Lackey',h.js(`pick?'min '+pick.qs[pick.i].pickMin+' '+pick.qs[pick.i].opts.map(o=>o[1]):'sans question'`));
  h.log(' pile',h.js(`S.stack.length+' '+S.pending.length`),'bf',h.js(`S.perms.map(p=>p.card.name).join()`));h.log(' refus : main',h.js(`Z('p1','hand').map(e=>e.card.name).join()`));
  reset();await h.add('Crawling Sensation','battlefield','p1');for(let i=0;i<3;i++)await h.add('Forest','hand','p1');
  const disc=()=>h.js(`S._zb=(S._zb||0)+1;moveEntry(takeCard(Z('p1','hand')[0].id),'graveyard','p1');const n=S.pending.length;pushPending();S.stack.length`);
  h.log('1er terrain : déclenchements',disc());h.js(`S.stack=[];0`);h.log('2e terrain :',disc());
  reset();await h.add('Forest','hand','p1');await h.add('Forest','hand','p1');disc();await h.add('Crawling Sensation','battlefield','p1');h.log('arrivée après le 1er :',disc());
  reset();const l=await h.add('Lord of the Forsaken','battlefield','p1');
  h.js(`render();doManaAb('${l}',R.X.objs['${l}'].abilities.findIndex(a=>a.kind==='mana'));0`);
  const ok=z=>h.js(`PAYCTX={card:{types:['Creature']},zone:'${z}',ability:false};const r=payable('p1','{1}',0,compute(S).X).ok;PAYCTX=null;r`);
  h.log('mana : main',ok('hand'),'cimetière',ok('graveyard'));
};
