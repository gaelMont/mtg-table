// Satoru Umezawa : ninjutsu donné aux créatures en main ; quand on active un ninjutsu, regarde 3 cartes, en prend 1, le reste dessous ; une fois par tour (603.2, 702.49a)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='block';for(const p of ['p1','p2'])for(const e of [...Z(p,'hand')])takeCard(e.id);0`);
  await h.add('Satoru Umezawa','battlefield','p1');
  const atk=await h.add('Llanowar Elves','battlefield','p1');
  for(let i=0;i<4;i++)await h.add('Plains','battlefield','p1');
  await h.add('Island','battlefield','p1');await h.add('Swamp','battlefield','p1');
  h.js(`S.combat={attackers:{'${atk}':'p2'},blockers:{}};0`);
  h.js(`for(const e of [...Z('p1','library')])takeCard(e.id);0`);
  for(const n of ['Forest','Mountain','Island','Swamp','Plains'])await h.add(n,'library','p1');
  await h.add('Grizzly Bears','hand','p1');await h.add('Hill Giant','hand','p1');
  const st=()=>h.js(`'main '+Z('p1','hand').map(e=>e.card.name).sort().join(',')+' | bib '+Z('p1','library').length+' | pile '+S.stack.length+' | attente '+S.pending.length`);
  h.log('avant',await st());
  h.log('action donnée à la main',h.js(`(Z('p1','hand').find(x=>x.card.name==='Grizzly Bears').card&&gZA(Z('p1','hand').find(x=>x.card.name==='Grizzly Bears').card).length)||0`));
  const nin=async(nom)=>{
    h.js(`openCheck(Z('p1','hand').find(x=>x.card.name==='${nom}').card,'p1','zact',null,0,Z('p1','hand').find(x=>x.card.name==='${nom}').id);0`);
    h.js(`pick.xs={0:['${atk}']};render();doStack();0`);
    h.log('  après activation :',await st());
    h.js(`pushPending();0`);
    h.log('  après déclenchement :',await st());
    h.js(`resolveTop();0`);
    let n=0;while(h.js(`!!pick`)&&n++<6){const q=h.js(`pick.qs?pick.qs[pick.i]:null`);if(!q)break;h.js(`answer(${JSON.stringify(q.opts?[q.opts[0][0]]:'yes')})`);}
    h.log('  après résolution :',await st());
  };
  await nin('Grizzly Bears');
  h.log('main avant le 2e ninjutsu du tour (limite 1 par tour) : ',h.js(`Z('p1','hand').map(e=>e.card.name).join(',')`));
  h.js(`S.combat={attackers:{'${atk}':'p2'},blockers:{}};0`);
  await nin('Hill Giant');
};
