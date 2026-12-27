// Elspeth Conquers Death (chapitres, marqueur au choix), Ellywick Tumblestrum (donjons de noms différents), Elder Cathar (Humain : deux marqueurs)
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];pick=null;S.phase='main1';S.active='p1';for(const p of ['p1','p2'])for(const z of ['hand','graveyard','exile'])for(const e of [...Z(p,z)])takeCard(e.id);P_('p1').dungeonsDone=[];render();0`);
  let asked=[],want={};
  const drain=()=>{let n=0;while(n++<20&&h.js(`!!(S.stack.length||S.pending.length||pick)`)){
    if(h.js(`!!pick`)){const m=h.js(`pick.mode`);if(m!=='choice'){h.js(`render();doStack();0`);if(h.js(`!!pick`)){h.log('bloqué',m);h.js(`pick=null;0`);}continue;}
      const q=JSON.parse(h.js(`JSON.stringify(pick.qs[pick.i])`));const o=(q.opts||q.a||[]);const v=want[q.q]??Object.entries(want).find(([k])=>q.q.includes(k))?.[1];asked.push(q.q);
      h.js(`answer(${JSON.stringify(v??(Array.isArray(o)&&o.length?o[0][0]:'yes'))});0`);}
    else if(h.js(`!!S.pending.length`))h.js(`pushPending();0`);else h.js(`resolveTop();0`);}h.js(`render();0`);};
  const cnt=u=>h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${u}');return p?JSON.stringify(p.counters):'absent'})()`);
  const byName=n=>h.js(`S.perms.find(p=>p.card.name===${JSON.stringify(n)})?.uid||''`);

  // Elder Cathar
  for(const n of ['Elite Vanguard','Grizzly Bears']){reset();const t=await h.add(n),c=await h.add('Elder Cathar');
    h.js(`destroyPerm('${c}',compute(S).X);0`);drain();h.log('Cathar ->',n,cnt(t));}

  // Ellywick : emblème
  reset();const e=await h.add('Ellywick Tumblestrum'),b=await h.add('Grizzly Bears'),ob=await h.add('Grizzly Bears','battlefield','p2');
  h.js(`S.perms.find(p=>p.uid==='${e}').counters.loyalty=7;render();openCheck(null,null,'ability','${e}',2);render();doStack();0`);drain();
  const pt=u=>h.js(`(()=>{const o=compute(S).X.objs['${u}'];return o.p+'/'+o.t+' '+o.abilities.filter(a=>a.kind==='keyword').map(a=>a.name).sort().join(',')})()`);
  h.log('emblème, 0 donjon :',pt(b));
  h.js(`P_('p1').dungeonsDone=['A','A'];render();0`);h.log('même donjon deux fois :',pt(b));
  h.js(`P_('p1').dungeonsDone=['A','A','B'];render();0`);h.log('deux noms :',pt(b),'| adverse',pt(ob));
  // Ellywick : -2 sur une créature légendaire puis non légendaire
  for(const n of ['Isamaru, Hound of Konda','Grizzly Bears']){reset();const w=await h.add('Ellywick Tumblestrum');await h.add('Forest','library');await h.add(n,'library');
    h.js(`P_('p1').life=20;openCheck(null,null,'ability','${w}',1);render();doStack();0`);asked=[];drain();h.log('-2',n,': main',h.js(`Z('p1','hand').map(x=>x.card.name).join(',')`),'PV',h.js(`P_('p1').life`));}

  // Elspeth
  for(const [ret,kind] of [['Grizzly Bears','P1P1'],['Jace Beleren','loyalty']]){reset();await h.add('Hill Giant','battlefield','p2');await h.add('Llanowar Elves','battlefield','p2');await h.add(ret,'graveyard');
    const s=await h.add('Elspeth Conquers Death');want={'quel marqueur':kind};
    const lore=(first)=>{if(!first)h.js(`poserMarqueurs(S.perms.find(p=>p.uid==='${s}'),'lore',1,'p1');S.perms.find(p=>p.uid==='${s}')._newLore='ra';0`);h.js(`sagaCheck();render();0`);drain();};
    lore(true);h.log('I : exil',h.js(`Z('p2','exile').map(x=>x.card.name).join(',')`),'| reste',h.js(`S.perms.filter(p=>p.controller==='p2').map(p=>p.card.name).join(',')`));
    lore();const c=await h.add('Lightning Bolt','hand','p2'),g=await h.add('Grizzly Bears','hand','p2');
    const cost=id=>h.js(`(()=>{S.active='p2';const e=Z('p2','hand').find(x=>x.id==='${id}');openCheck(e.card,'p2','cast',null,null,e.id);render();const r=costOf(pick);pick=null;S.active='p1';render();return r})()`);
    h.log('II : coûts adverses Bolt',cost(c),'Ours',cost(g));
    asked=[];lore();const u=byName(ret);h.log('III :',ret,cnt(u),'| choix posé',asked.some(q=>q.includes('quel marqueur')),'| saga',h.js(`S.perms.some(p=>p.uid==='${s}')`));}
};
