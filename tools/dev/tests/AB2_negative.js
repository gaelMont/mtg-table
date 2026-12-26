// Mister Negative : échange de PV, pioche égale aux PV perdus (701.12).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.combat=null;S.loop=null;pick=null;atkSel={};S.active='p1';S.phase='main1';S.players.forEach(p=>{p.life=40;for(const z of ['hand','graveyard','exile','library'])Z(p.id,z).length=0});render();0`);
  const run=(want)=>{h.js(`pushPending();render();0`);for(let i=0;i<12&&(h.js(`S.stack.length`)||h.js(`!!pick`));i++){if(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);const o=(q.opts||[]).map(x=>x[0]);const v=o.find(x=>want.includes(x))??o[0]??'yes';h.js(`answer(${JSON.stringify(v)});pushPending();render();0`);}else h.js(`resolveTop();0`);}};
  for(const [a,b] of [[30,12],[10,25]]){reset();for(let i=0;i<25;i++)await h.add('Mountain','library','p1');h.js(`S.players[0].life=${a};S.players[1].life=${b};render();0`);
    const e=await h.add('Mister Negative','hand','p1');h.js(`const c=takeCard('${e}');cardToBattlefield(c.e,'p1');render();0`);run(['P:p2','yes']);
    h.log(a+'/'+b,'→',h.js(`S.players.slice(0,2).map(p=>p.life).join('/')`),'| main',h.js(`Z('p1','hand').length`));}
};
