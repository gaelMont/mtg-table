// Moonmist (transformation des Humains, prévention des blessures de combat) et Moon-Circuit Hacker (« sauf si arrivé ce tour-ci »)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';for(const p of ['p1','p2'])for(const e of [...Z(p,'hand')])takeCard(e.id);for(const e of [...Z('p1','library')])takeCard(e.id);0`);
  const delver=await h.add('Delver of Secrets','battlefield','p1');
  await h.add('Elite Vanguard','battlefield','p1');
  const bear=await h.add('Grizzly Bears','battlefield','p1');
  const wolf=await h.add('Young Wolf','battlefield','p1');
  await h.add('Moonmist','hand','p1');
  h.js(`const c_=Z('p1','hand')[0].card;const so={uid:'s1',name:'Moonmist',controller:'p1',card:c_,params:{},remembered:[]};runActions(c_.spell.actions,so,compute(S).X,[],{},'mm').forEach(t=>logm(t));0`);
  h.log('noms',h.js(`S.perms.map(p=>compute(S).X.objs[p.uid].name).join(', ')`));
  h.js(`S.phase='attack';for(const p of S.perms)p.sick=false;atkSel={'${bear}':'p2','${wolf}':'p2'};declareAttackers(true);S.pending=[];S.phase='block';blkSel={};declareBlockers(true);S.pending=[];S.phase='damage';0`);
  const l0=h.js(`P_('p2').life`);h.js(`dealDamage(true);0`);h.log('PV perdus (ours empêché, loup non) :',l0-h.js(`P_('p2').life`));
  h.js(`S.perms=[];S.combat=null;S.prevNext=[];pick=null;0`);
  for(const n of ['Forest','Island','Swamp'])await h.add(n,'library','p1');
  await h.add('Mountain','hand','p1');
  const run=async(label,turn,gone)=>{
    const u=await h.add('Moon-Circuit Hacker','battlefield','p1');
    h.js(`S.phase='attack';S.pending=[];S.stack=[];S.combat=null;const q=S.perms.find(p=>p.uid==='${u}');q.sick=false;atkSel={'${u}':'p2'};declareAttackers(true);S.pending=[];S.phase='block';blkSel={};declareBlockers(true);S.pending=[];S.phase='damage';q.enteredTurn=${turn};dealDamage(true);0`);
    h.js(`pushPending();0`);if(gone)h.js(`removePerm('${u}','gy',compute(S).X);0`);
    h.js(`resolveTop();0`);
    let n=0;while(h.js(`!!pick`)&&n++<5){const q=h.js(`pick.qs?pick.qs[pick.i]:null`);if(!q)break;h.log('  question',q.q.slice(0,70));h.js(`answer(${JSON.stringify(q.opts?[q.opts[0][0]]:'yes')})`);}
    h.log(label,': main',h.js(`Z('p1','hand').length`),'cim',h.js(`Z('p1','graveyard').filter(e=>e.card.name!=='Moon-Circuit Hacker').length`));
    h.js(`S.perms=[];0`);
  };
  await run('arrivé ce tour (pas de défausse)',`S.turn`);
  await run('arrivé avant (défausse)',`S.turn-1`);
  await run('arrivé ce tour puis parti (pas de défausse)',`S.turn`,true);
};
