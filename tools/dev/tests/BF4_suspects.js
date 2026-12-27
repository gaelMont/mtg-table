// Suspects d'oracle (Decree of Savagery à Fall of Gil-galad) : X = 0 permis, « une autre » cible au chapitre III de Fall of Gil-galad
module.exports=async(W,h)=>{
  const raz=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.choice=null;S.active='p1';S.phase='main1';P_('p1').life=40;P_('p2').life=40;0`);
  raz();for(const l of ['Swamp','Swamp','Swamp'])await h.add(l,'battlefield','p1');
  const u=await h.add('Devouring Greed','hand','p1');
  h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${u}').card,'p1','cast',null,null,'${u}');pick.sel={'0':['P:p2']};render();doStack();0`);
  for(let i=0;i<5&&h.js(`!!pick||S.stack.length>0`);i++)h.js(`if(pick){const q=pick.qs&&pick.qs[pick.i];if(q)answer(q.opts?[]:q.a[0][0]);else pick=null;}else resolveTop();render();0`);
  h.log('Devouring Greed sans Esprit :',h.js(`'vie '+P_('p1').life+'/'+P_('p2').life`));
  raz();const a=(await h.add('Colossal Dreadmaw','battlefield','p1')),b=await h.add('Grizzly Bears','battlefield','p2');
  await h.add('Fall of Gil-galad','battlefield','p1');
  const f=h.js(`S.pending=[];S.stack=[];const ab=S.perms.find(x=>x.card.name==='Fall of Gil-galad').card.abilities.find(x=>x.on?.n===3);JSON.stringify([tcWhy(ab.target2.tc,['${a}'],['${a}'],['${a}'],compute(S).X)!=='',tcWhy(ab.target2.tc,['${b}'],['${a}'],['${a}'],compute(S).X)===''])`);
  h.log('III : même créature refusée, autre créature acceptée',f);
  h.js(`const p=S.perms.find(x=>x.card.name==='Fall of Gil-galad');emit({type:'chapter',uid:p.uid,n:3},compute(S).X);for(const t of S.pending){t.sel=['${a}'];t.sel2=['${b}'];}pushPending();resolveTop();render();0`);
  h.log('III résolu :',h.js(`S.perms.filter(p=>p.card.types.includes('Creature')).map(p=>{const o=R.X.objs[p.uid];return o.name+' d'+p.damage+((o.abilities||[]).some(x=>x.kind==='triggered'&&/draw two/.test(x.text))?' (pioche à la mort)':'')}).join(' | ')`));
};
