// Ugin, the Ineffable : +1 exile la carte du dessus face cachee et cree un Spirit lie ; quand le jeton part, la carte va en main (603.7). -3 : permanent d'une ou plusieurs couleurs.
module.exports=async(W,h)=>{
  const ab=(u,i,tg)=>{h.js(`openCheck(null,null,'ability','${u}',${i});pick.sel=${JSON.stringify(tg?{'0':[tg]}:{})};render();doStack();0`);h.js(`resolveTop();0`);
    while(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.opts?[q.opts[0][0]]:'yes')})`);}};
  const where=n=>h.js(`(()=>{const r=[];for(const p of S.players)for(const z of ['hand','library','exile'])for(const e of Z(p.id,z))if(e.card.name==='${n}')r.push(p.id+':'+z+(e.faceDown?'(face cachee)':''));return r.join(',')||'-'})()`);
  const resolveAll=()=>{let g=0;while(h.js(`S.stack.length`)&&g++<6){h.js(`resolveTop();0`);let k=0;while(h.js(`!!pick`)&&k++<6){h.js(`answer('yes')`);}}};
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.holds=[];S.active='p1';S.phase='main1';0`);
  const ug=await h.add('Ugin, the Ineffable','battlefield','p1');
  await h.add('Llanowar Elves','library','p1');
  const bear=await h.add('Grizzly Bears','battlefield','p2');const ring=await h.add('Sol Ring','battlefield','p2');
  h.log('avant : Llanowar Elves',where('Llanowar Elves'));
  ab(ug,0);
  h.log('apres +1 : Elves',where('Llanowar Elves'),'| jeton Spirit',h.js(`S.perms.filter(p=>p.card.name==='Spirit').length`),'| liens',h.js(`(S.holds||[]).length`));
  const tk=h.js(`S.perms.find(p=>p.card.name==='Spirit').uid`);
  h.js(`removePerm('${tk}','gy',compute(S).X);pushPending();0`);
  h.log('jeton parti : pile',h.js(`S.stack.map(t=>t.name).join('|')`),'| Elves',where('Llanowar Elves'));
  resolveAll();
  h.log('apres resolution : Elves',where('Llanowar Elves'),'| liens',h.js(`(S.holds||[]).length`));
  const F="{colored:1,notTypes:['Instant','Sorcery']}";
  h.log('-3 : Bears (verte) ciblable',h.js(`legalAny('${bear}',${F},{controller:'p1'},R.X).ok`),'| Sol Ring (incolore) ciblable',h.js(`legalAny('${ring}',${F},{controller:'p1'},R.X).ok`));
};
