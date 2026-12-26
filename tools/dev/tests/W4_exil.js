// Pull from Eternity, Runic Repetition : « carte exilée » face visible ciblée directement (115.10, 400.7).
module.exports=async(W,h)=>{
  const clr=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.players.forEach(p=>{for(const z of ['hand','graveyard','library','exile'])Z(p.id,z).length=0});0`);
  const run=`for(let i=0;i<8&&(S.stack.length||S.pending.length);i++){pushPending();if(S.stack.length)resolveTop();}`;
  const cast=async(n)=>{await h.add(n,'hand');h.js(`S.prio=S.active='p1';S.free=1;const e=Z('p1','hand').find(e=>e.card.name===${JSON.stringify(n)});openCheck(e.card,'p1','cast',null,null,e.id);render();0`);};
  const cands=(n)=>h.jsa(`const c=await dbCard(${JSON.stringify(n)});return candidates(c.spell.target,compute(S).X).filter(o=>legalAny(o.uid,c.spell.target,{controller:'p1',colors:[],types:['Instant']},compute(S).X).ok).map(o=>o.name.split(' (')[0]).sort().join(',')`);
  for(const [n,z] of [['Pull from Eternity','graveyard'],['Runic Repetition','hand']]){
    clr();await h.add('Think Twice','exile');await h.add('Think Twice','exile','p2');await h.add('Grizzly Bears','exile','p2');await h.add('Forest','exile');
    h.js("Z('p1','exile')[1].faceDown=true;0");
    h.log(n,'cibles :',await cands(n));
    const uid='Z:'+h.js("Z('p1','exile')[0].id");await cast(n);
    h.js(`pick.sel={'0':['${uid}']};render();0`);h.js(`doStack();0`);h.js(`${run};render();0`);
    h.log('résultat :',h.js(`Z('p1','${z}').map(e=>e.card.name).join()+' | exil p1 : '+Z('p1','exile').map(e=>e.card.name).join()`));
  }
};
