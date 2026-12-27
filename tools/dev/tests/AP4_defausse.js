// Défausses contournant discardMove : coût payé pendant la capacité d'un adversaire (ward, 702.21) et processus en boucle ; pas pour ses propres coûts.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;pick=null;for(const p of S.players){p.zones.hand.length=0;p.zones.graveyard.length=0;}S.active='p1';S.phase='main1';0`);
  const answerAll=()=>{let g=0;while(h.js(`!!pick&&!!pick.qs`)&&g++<9){const q=h.js(`pick.qs[pick.i]`);const v=q.opts?JSON.stringify(q.opts.slice(0,q.pickN||1).map(o=>o[0])):`'paid'`;h.js(`answer(${v})`);}};
  const ou=()=>h.js(`S.perms.some(p=>p.card.name==='Obstinate Baloth')?'en jeu':Z('p1','graveyard').some(e=>e.card.name==='Obstinate Baloth')?'cimetière':'main'`);
  reset();const t=await h.add('Graveyard Trespasser','battlefield','p2');await h.add('Obstinate Baloth','hand','p1');const s=await h.add('Shock','hand','p1');
  h.js(`openCheck(Z('p1','hand').find(x=>x.id==='${s}').card,'p1','cast',null,null,'${s}');pick.sel={'0':['${t}']};render();doStack();pushPending();0`);answerAll();
  h.js(`resolveTop();0`);answerAll();h.log('ward adverse, Baloth défaussé :',ou());
  for(const who of ['p2','p1']){reset();await h.add('Obstinate Baloth','hand','p1');
    h.js(`runActions([{do:'discard',who:'you',n:1,mode:'all'}],{controller:'${who==='p1'?'p1':'p2'}',name:'T',params:{}},compute(S).X,[],{},'t');0`);
    if(who==='p2')h.js(`const e=Z('p1','graveyard').pop();if(e)Z('p1','hand').push(e);runActions([{do:'discard',who:'opps',n:9,mode:'all'}],{controller:'p2',name:'T',params:{}},compute(S).X,[],{},'t2');0`);
    h.log('effet de',who,':',ou());}
  reset();await h.add('Obstinate Baloth','hand','p1');
  h.js(`EFFD=1;CURSO={controller:'p2'};const l=takeCard(Z('p1','hand')[0].id);discardMove(l,'p1',{cost:1});EFFD=0;CURSO=null;0`);h.log('coût pendant un effet adverse :',ou());
  reset();await h.add('Obstinate Baloth','hand','p1');
  h.js(`const l=takeCard(Z('p1','hand')[0].id);discardMove(l,'p1',{cost:1});0`);h.log('mon propre coût :',ou());
  reset();await h.add('Obstinate Baloth','hand','p1');
  h.js(`S.loop={causeCtl:'p2',kind:'x',pid:'p1'};const l=takeCard(Z('p1','hand')[0].id);discardMove(l,'p1');S.loop=null;0`);h.log('processus adverse :',ou());
};
