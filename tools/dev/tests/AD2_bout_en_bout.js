// Équiper planeswalker + loyauté, Long Rest lancé avec X, Luminarch Ascension (603.4), Lion's Eye Diamond (602.5e)
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.phase='main1';S.active='p1';S.startLife=40;for(const z of ['hand','graveyard','exile'])for(const e of [...Z('p1',z)])takeCard(e.id);render();0`);
  const drain=()=>h.js(`{let n=0;while((S.stack.length||S.pending.length||pick)&&n++<20){if(pick){if(pick.mode!=='choice')break;const q=pick.qs[pick.i];answer(q.opts?[q.opts[0][0]]:'yes');}else if(S.pending.length){pushPending();}else resolveTop();}render();}0`);
  const floating=()=>h.js(`poolText('p1')`);
  reset();
  const pw=await h.add('Jace Beleren','battlefield','p1'),lx=await h.add("Luxior, Giada's Gift",'battlefield','p1');
  await h.add('Forest');h.js(`openCheck(null,null,'ability','${lx}',0);pick.sel={'0':['${pw}']};render();doStack();0`);drain();
  const o=()=>h.js(`(()=>{render();const o=R.X.objs['${pw}'];return o.types.join(' ')+' '+o.p+'/'+o.t+' loy '+S.perms.find(x=>x.uid==='${pw}').counters.loyalty})()`);
  h.log('équipé :',o(),h.js(`S.perms.find(x=>x.uid==='${lx}').attachedTo==='${pw}'`));
  h.js(`openCheck(null,null,'ability','${pw}',0);render();doStack();0`);drain();h.log('loyauté +2 en créature :',o());
  h.js(`const p=S.perms.find(x=>x.uid==='${pw}');openCheck(null,null,'ability','${pw}',0);render();0`);h.log('2e fois ce tour :',h.js(`pick&&pick.valid?'permise':'refusée'`));
  // Long Rest
  const cast=async(x,names)=>{reset();for(const n of names)await h.add(n,'graveyard','p1');const c=await h.add('Long Rest','hand','p1');for(let i=0;i<x+3;i++)await h.add('Forest');
    h.js(`P_('p1').life=10;openCheck(Z('p1','hand')[0].card,'p1','cast',null,null,'${c}');pick.x=${x};render();const C=Z('p1','graveyard');pick.sel={'0':C.slice(0,${x}).map(e=>'Z:'+e.id)};render();0`);
    const v=h.js(`!!pick.valid`);if(v){h.js(`doStack();0`);drain();}
    h.log('Long Rest X='+x,v?'':'refusé','| main',h.js(`Z('p1','hand').length`),'cim',h.js(`Z('p1','graveyard').length`),'exil',h.js(`Z('p1','exile').map(e=>e.card.name).join(',')`),'PV',h.js(`P_('p1').life`));};
  const mv=['Forest','Llanowar Elves','Grizzly Bears','Centaur Courser','Hill Giant','Craw Wurm','Gigantosaurus','Colossal Dreadmaw'];
  await cast(2,['Grizzly Bears','Runeclaw Bear']);
  await cast(2,['Grizzly Bears','Lightning Bolt']);
  await cast(8,['Forest','Llanowar Elves','Grizzly Bears','Centaur Courser','Hill Giant','Air Elemental','Craw Wurm','Ulamog, the Ceaseless Hunger']);
  await cast(0,['Forest']);
  // Luminarch
  reset();const la=await h.add('Luminarch Ascension','battlefield','p1');
  const q=()=>h.js(`S.perms.find(x=>x.uid==='${la}').counters.quest||0`);
  const end=(who,lost)=>{h.js(`S.active='${who}';S.ts={lifeGained:{},attackers:0,drawn:{},spells:{},lifeLost:{}};${lost?"lifeAdd('p1',-1);":''}S.phase='main2';enterStep('end');render();0`);drain();};
  end('p2',false);h.log('fin adverse sans perte :',q());end('p2',true);h.log('après perte :',q());end('p1',false);h.log('ma fin :',q());
  // LED
  reset();await h.add('Forest','hand','p1');await h.add('Grizzly Bears','hand','p1');const d=await h.add("Lion's Eye Diamond",'battlefield','p1');
  h.js(`S.pool={};const c=Z('p1','hand')[1];openCheck(c.card,'p1','cast',null,null,c.id);render();doManaAb('${d}',0);0`);
  h.log('pendant un lancement :',h.js(`Z('p1','hand').length+' en main, mode '+pick.mode`));
  h.log('paiement auto :',h.js(`manaSources('p1',compute(S).X).some(s=>s.uid==='${d}')`));
  h.js(`pick=null;render();doManaAb('${d}',0);0`);h.log('coût :',h.js(`pick&&pick.mode`));
  h.js(`const b=document.createElement('button');b.dataset.act='manapay';document.body.appendChild(b);b.click();0`);
  h.js(`if(S.manaChoice){const mc=S.manaChoice;mc.units.forEach((u,k)=>mc.picks[k]='R');doManaAb(mc.u,mc.i,mc.picks,mc.paid);}render();0`);
  h.log('après : main',h.js(`Z('p1','hand').length`),'cim',h.js(`Z('p1','graveyard').map(e=>e.card.name).sort().join(',')`),'réserve',floating());
};
