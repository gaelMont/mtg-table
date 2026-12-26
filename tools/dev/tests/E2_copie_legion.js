// Clone Legion : un jeton par créature du joueur ciblé, tous en même temps (707.2, 603.6a) ; Circuit Mender (603.6c)
module.exports=async(W,h)=>{
  const clr=`for(const q of ['library','graveyard','hand','exile'])for(const p of ['p1','p2'])Z(p,q).splice(0,Z(p,q).length);S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.active='p1';S.phase='main1';0`;
  await h.js(clr);
  await h.add('Soul Warden','battlefield','p2');await h.add('Grizzly Bears','battlefield','p2');await h.add('Runeclaw Bear','battlefield','p1');
  for(let i=0;i<9;i++)await h.add('Island','battlefield','p1');
  const id=await h.add('Clone Legion','hand','p1');
  await h.js(`const l=locate('${id}');openCheck(l.e.card,'p1','cast',null,0,'${id}');render();0`);
  await h.js(`pick.sel={'0':['P:p2']};render();doStack();0`);
  let g=0;while(g++<20&&(await h.js(`S.stack.length||S.pending.length`)))await h.js(`pushPending();resolveTop();0`);
  h.log('p1',await h.js(`S.perms.filter(q=>q.controller==='p1'&&!q.card.types.includes('Land')).map(q=>q.card.name+(q.card.token?'*':'')).sort().join('/')`));
  h.log('PV',await h.js(`S.players.map(p=>p.life).join(' ')`));
  await h.js(clr);
  const m=await h.add('Circuit Mender','battlefield','p1');await h.add('Forest','library','p1');
  const u=await h.add('Unsummon','hand','p1');await h.add('Island','battlefield','p1');
  await h.js(`const l=locate('${u}');openCheck(l.e.card,'p1','cast',null,0,'${u}');render();0`);
  await h.js(`pick.sel={'0':['${m}']};render();doStack();0`);
  g=0;while(g++<8&&(await h.js(`S.stack.length||S.pending.length`)))await h.js(`pushPending();resolveTop();0`);
  h.log('Mender main',await h.js(`Z('p1','hand').map(e=>e.card.name).sort().join('/')`));
};
