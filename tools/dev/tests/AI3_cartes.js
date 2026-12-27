module.exports=async(W,h)=>{
  const qs=[];
  const drain=(pref)=>{for(let i=0;i<8&&h.js(`S.stack.length`);i++){h.js(`resolveTop();pushPending();0`);
    for(let j=0;j<12&&h.js(`!!pick`);j++){const q=h.js(`JSON.stringify(pick.qs[pick.i])`);const Q=JSON.parse(q);qs.push(Q.q);h.js(`answer(${JSON.stringify(pref(Q))})`);}}};
  const first=Q=>Q.pickN?Q.opts.slice(0,Q.pickN).map(x=>x[0]):Q.a?Q.a[0][0]:Q.opts?Q.opts[0][0]:'yes';
  const put=async(nm,pid='p1')=>h.jsa(`const c=await dbCard(${JSON.stringify(nm)});return addPerm(clone(c),'${pid}').uid`);
  // Gluntch
  h.js(`S.perms=[];0`);
  const g=await put('Gluntch, the Bestower');const b=await h.add('Grizzly Bears','battlefield','p2');
  for(const p of ['p1','p2'])for(let i=0;i<6;i++)await h.add('Forest','library',p);
  const n=h.js(`S.players.filter(p=>!p.lost).length`);const h1=h.js(`Z('p1','hand').length`);
  h.js(`S.active='p1';emit({type:'step',step:'end',player:'p1'});pushPending();0`);
  drain(Q=>Q.a&&Q.a.some(x=>x[0]==='p2')&&/marqueurs/.test(Q.q)?'p2':first(Q));
  h.log('joueurs',n,'marqueurs',h.js(`S.perms.find(q=>q.uid==='${b}').counters['+1/+1']||0`),'pioche p1',h.js(`Z('p1','hand').length`)-h1,'tresors',h.js(`S.perms.filter(q=>/Treasure|Trésor/.test(q.card.name)).map(q=>q.controller).join(',')`));
  // Gluntch à trois joueurs : le troisième crée deux Trésors
  h.js(`const q=clone(P_('p2'));q.id='p3';q.name='Trois';for(const z in q.zones)q.zones[z]=[];S.players.push(q);S.active='p1';S.turn++;S.phase='end';emit({type:'step',step:'end',player:'p1'});pushPending();0`);
  drain(first);h.log('tresors à 3',h.js(`S.perms.filter(q=>/Treasure|Trésor/.test(q.card.name)).map(q=>q.controller).join(',')`));
  h.js(`S.players=S.players.filter(q=>q.id!=='p3');0`);
  // Rhonas
  h.js(`S.perms=[];S.stack=[];S.effects=[];0`);
  const bear=await h.add('Grizzly Bears','battlefield','p1');
  const r=await put('God-Eternal Rhonas');
  h.js(`emit({type:'etb',uid:'${r}',player:'p1'});pushPending();0`);drain(first);
  const st=u=>h.js(`(()=>{const o=compute(S).X.objs['${u}'];return o.p+'/'+o.t+' vig:'+hasKw(o,'Vigilance')})()`);
  h.log('ours',st(bear),'rhonas',st(r));
  // Gorm : deux bloqueurs exigés, un seul si un seul capable
  for(const nb of [2,1]){h.js(`S.perms=[];S.effects=[];0`);const gm=await put('Gorm the Great');const bl=[];for(let i=0;i<nb;i++)bl.push(await h.add('Grizzly Bears','battlefield','p2'));
    for(let k=0;k<=nb;k++){h.log('bloqueurs',nb,'declares',k,h.js(`(()=>{S.combat={attackers:{'${gm}':'p2'}};for(const x in blkSel)delete blkSel[x];${bl.slice(0,k).map(u=>`blkSel['${u}']='${gm}';`).join('')}return blockIssues(compute(S).X).join(' | ')||'ok'})()`));}}
  // Graven Lore : {S} dépensés
  for(const snow of [0,3]){h.js(`S.perms=[];S.effects=[];S.stack=[];S.combat=null;S.players.forEach(p=>p.pool={});0`);
    const lands=[];for(let i=0;i<5;i++)lands.push(await h.add(i<snow?'Snow-Covered Island':'Island','battlefield','p1'));
    const c=await h.add('Graven Lore','hand','p1');
    const before=h.js(`Z('p1','hand').length`)-1;qs.length=0;
    h.js(`S.active='p1';S.phase='main1';openCheck(locate('${c}').e.card,'p1','cast',null,null,'${c}');render();doStack();0`);
    h.log('sur la pile',h.js(`S.stack.length`),'{S} dépensés',h.js(`S.stack[0]?.snowSpentN||0`));
    drain(first);h.log('neige',snow,'pioche',h.js(`Z('p1','hand').length`)-before,'regard',qs.length?qs[0].slice(0,60):'non');}
};
