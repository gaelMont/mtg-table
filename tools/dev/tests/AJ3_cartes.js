// Generous Patron, Generator Servant, Garruk, Unleashed, Frontier Mastodon.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';render();0`);
  const run=()=>{for(let i=0;i<12;i++){if(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.opts?[q.opts[0][0]]:'yes')})`);continue;}if(h.js(`S.stack.length`))h.js(`resolveTop();0`);}};
  const P=(u)=>h.js(`render();(()=>{const o=R.X.objs['${u}'];return o?o.p+'/'+o.t+' '+(o.kws||[]).join(','):'mort'})()`);
  // Frontier Mastodon
  reset();let m=await h.add('Frontier Mastodon');h.log('Mastodon sans grosse créature',P(m));
  reset();await h.add('Colossal Dreadmaw','battlefield','p2');m=await h.add('Frontier Mastodon');h.log('Mastodon, grosse créature adverse',P(m));
  reset();await h.add('Colossal Dreadmaw');m=await h.add('Frontier Mastodon');h.log('Mastodon, ma grosse créature',P(m));
  // Generous Patron
  reset();await h.add('Generous Patron');const a=await h.add('Grizzly Bears','battlefield','p2'),b=await h.add('Grizzly Bears','battlefield','p2'),mine=await h.add('Grizzly Bears');
  const put=(u,by,k='+1/+1')=>h.js(`poserMarqueurs(S.perms.find(p=>p.uid==='${u}'),'${k}',2,'${by}');S.pending.length`);
  h.log('Patron : déclencheurs chez moi',put(mine,'p1'),', posés par l\'adversaire',put(a,'p2'),', sur deux adverses',(put(a,'p1'),put(b,'p1','-0/-1')));
  // Garruk
  const gar=async(opp)=>{reset();const g=await h.add('Garruk, Unleashed');for(let i=0;i<opp;i++)await h.add('Grizzly Bears','battlefield','p2');
    h.js(`openCheck(null,null,'ability','${g}',1);render();doStack();0`);run();return h.js(`(()=>{const g=S.perms.find(p=>p.uid==='${g}');return (g?g.counters.loyalty:'mort')+' loyauté, '+S.perms.filter(p=>p.card.name==='Beast').length+' bête(s)'})()`);};
  for(const n of [0,1,2,3])h.log('Garruk -2, adversaire avec',n,':',await gar(n));
  // Generator Servant
  reset();const s=await h.add('Generator Servant');h.js(`render();doManaAb('${s}',manaAbs(R.X.objs['${s}'])[0].i);0`);
  h.log('Servant : en jeu',h.js(`S.perms.some(p=>p.uid==='${s}')`),', réserve',h.js(`poolText('p1')`));
  // 601/106.12 : le mana réparti entre deux sorts de créature donne la célérité aux deux (ruling)
  for(let i=0;i<2;i++){const c=await h.add('Signal Pest','hand','p1');h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${c}').card,'p1','cast',null,null,'${c}');render();doStack();0`);run();}
  h.log('Signal Pest, célérité',h.js(`(()=>{render();return S.perms.filter(p=>p.card.name==='Signal Pest').map(p=>R.X.objs[p.uid].abilities.some(a=>a.name==='Haste')).join(',')})()`),', réserve',h.js(`poolText('p1')||'vide'`));
  // Garruk -7 : l'emblème cherche une créature à mon étape de fin
  reset();const g=await h.add('Garruk, Unleashed');h.js(`S.perms.find(p=>p.uid==='${g}').counters.loyalty=8;0`);await h.add('Colossal Dreadmaw','library','p1');
  h.js(`openCheck(null,null,'ability','${g}',2);render();doStack();0`);run();
  h.js(`S.phase='end';emit({type:'step',step:'end',player:'p1'});render();0`);
  for(let i=0;i<8;i++){if(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.opts?[q.opts[0][0]]:'yes')})`);}else if(h.js(`S.pending.length`))h.js(`pushPending();0`);else if(h.js(`S.stack.length`))h.js(`resolveTop();0`);}
  h.log('Emblème : Dreadmaw en jeu',h.js(`S.perms.some(p=>p.card.name==='Colossal Dreadmaw')`));
};
