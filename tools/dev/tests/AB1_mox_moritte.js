// Mox Diamond (défausse à la place, 614.1a) et Moritte of the Frost (copie avec exceptions, 707.9)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];for(const p of ['p1','p2'])for(const e of [...Z(p,'hand')])takeCard(e.id);0`);
  const enter=async n=>h.jsa(`const c=await dbCard(${JSON.stringify(n)});const p=addPerm(clone(c),'p1',{enteredTurn:S.turn});enterWithChoices(p,compute(S).X);render();return p.uid;`);
  const st=()=>h.js(`'bf '+S.perms.map(p=>p.card.name).join(',')+' | main '+Z('p1','hand').map(e=>e.card.name).join(',')+' | cim '+Z('p1','graveyard').map(e=>e.card.name).join(',')`);
  await enter('Mox Diamond');h.log('sans terrain :',await st(),'| choix',h.js(`!!pick`));
  await h.add('Forest','hand','p1');await h.add('Grizzly Bears','hand','p1');
  await enter('Mox Diamond');h.log('options',h.js(`pick.qs[0].opts.map(o=>o[1]).join(',')`));
  h.js(`answer([])`);h.log('refus :',await st());
  await enter('Mox Diamond');h.js(`answer([pick.qs[0].opts[0][0]])`);h.log('défausse :',await st());
  const info=u=>h.js(`(()=>{const o=compute(S).X.objs['${u}'];return o.name+' | '+(o.super||[]).join(' ')+' '+o.types.join(' ')+' '+o.p+'/'+o.t+' | tous types '+o.sub.includes('*ALL')+' | changelin '+o.abilities.some(a=>a.name==='Changeling')})()`);
  const bears=await h.add('Grizzly Bears','battlefield','p1');
  let u=await enter('Moritte of the Frost');h.js(`answer(['${bears}'])`);h.log('Moritte/ours :',await info(u));
  const mox=h.js(`S.perms.find(p=>p.card.name==='Mox Diamond').uid`);
  u=await enter('Moritte of the Frost');h.js(`answer(['${mox}'])`);h.log('Moritte/mox :',await info(u));
};
