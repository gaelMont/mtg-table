// Keranos (révélation), Kaya (groupe exilé, copie), Kaya's Wrath, Karn (-1, emblème).
module.exports=async(W,h)=>{
  const clear=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.active='p1';S.phase='main1';S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};for(const p of S.players){p.zones.hand=[];p.zones.graveyard=[];p.zones.exile=[];p.zones.library=[]}pick=null;0`);
  const pend=()=>h.js(`S.pending.map(t=>t.srcName+' : '+t.ab.text.slice(0,50)).join(' | ')`);
  const run=(ans)=>{h.js(`resolveTop();0`);let n=0;while(h.js(`!!pick`)&&n++<8){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(ans(q))})`);}};
  const stackIt=(t)=>h.js(`S.pending[0].sel=['${t}'];pushPending();0`);
  // Keranos
  clear();await h.add('Keranos, God of Storms');await h.add('Forest','library');
  h.js(`drawP('p1',1);0`);h.log('terrain :',pend());
  clear();await h.add('Keranos, God of Storms');await h.add('Grizzly Bears','library');await h.add('Forest','library');h.js(`Z('p1','library').reverse();if(Z('p1','library')[0].card.name!=='Grizzly Bears')Z('p1','library').reverse();drawP('p1',2);0`);h.log('non-terrain puis terrain :',pend());stackIt('P:p2');run(q=>'yes');h.log(' PV adverses',h.js(`S.players[1].life`));
  clear();await h.add('Keranos, God of Storms');await h.add('Forest','library');h.js(`S.active='p2';drawP('p1',1);0`);h.log('tour adverse :',pend()||'rien');
  // Kaya's Wrath
  clear();await h.add('Grizzly Bears');await h.add('Grizzly Bears');await h.add('Darksteel Myr');await h.add('Grizzly Bears','battlefield','p2');
  const wr=await h.add("Kaya's Wrath",'hand');
  h.js(`const c=Z('p1','hand')[0].card;S.stack.push({uid:'w1',kind:'spell',name:c.name,controller:'p1',card:c,src:{controller:'p1',colors:['W','B'],types:['Sorcery'],name:c.name,kws:[]},units:[{...unitOf(c.spell),targets:[],targets2:[]}],params:{},remembered:[]});0`);
  run(q=>'yes');h.log('Wrath : PV',h.js(`S.players[0].life`),'restent',h.js(`S.perms.map(p=>p.card.name).join(',')`));
  // Kaya : une carte de cimetière et une créature exilées
  clear();const ky=await h.add("Kaya, Spirits' Justice");const b=await h.add('Serra Angel');const g=await h.add('Grizzly Bears','graveyard');
  const tok=h.js(`addPerm({...clone(DBTOK['tk:wb_1_1_spirit_flying']||TOKENS['tk:wb_1_1_spirit_flying']),token:true},'p1').uid`);
  h.js(`S._zb=(S._zb||0)+1;const l=takeCard('${g}');moveEntry(l,'exile');removePerm('${b}','exile',compute(S).X);0`);
  h.log('Kaya : déclenchements',h.js(`S.pending.length`),'cartes',h.js(`S.pending[0]?.ev.list.length`));
  stackIt(tok);run(q=>[q.opts.find(o=>o[1]==='Grizzly Bears')[0]]);h.js('render()');
  h.log('jeton :',h.js(`(()=>{const o=R.X.objs['${tok}'];return o.name+' '+o.p+'/'+o.t+' '+o.abilities.map(a=>a.name).join(',')+' jeton='+!!o.token})()`));
  clear();await h.add("Kaya, Spirits' Justice");const e=await h.add('Grizzly Bears','battlefield','p2');h.js(`removePerm('${e}','exile',compute(S).X);0`);h.log('créature adverse exilée :',pend()||'rien');
  // Karn
  clear();const k=await h.add('Karn, Living Legacy');h.js(`S.perms[0].counters.loyalty=9;0`);
  const pw=(i)=>{h.js(`S.perms.find(p=>p.uid==='${k}').pwUsed=0;openCheck(null,null,'ability','${k}',${i});render();doStack();0`);};
  pw(0);run(q=>'yes');h.log('+1 :',h.js(`S.perms.map(p=>p.card.name+(p.tapped?' (engagé)':'')).join(', ')`));
  for(let i=0;i<3;i++)await h.add('Forest');for(const n of ['Grizzly Bears','Serra Angel','Lightning Bolt','Island'])await h.add(n,'library');
  pw(1);run(q=>q.key.startsWith('pam')?['2']:[q.opts[0][0]]);h.log('-1 (payé 2) : main',h.js(`Z('p1','hand').length`),'biblio',h.js(`Z('p1','library').length`),'dégagés',h.js(`S.perms.filter(p=>p.card.name==='Forest'&&!p.tapped).length`));
  pw(1);run(q=>q.key.startsWith('pam')?['0']:[q.opts[0][0]]);h.log('-1 (payé 0) : main',h.js(`Z('p1','hand').length`));
  pw(2);run(q=>'yes');h.log('-7 : emblèmes',h.js(`S.emblems.length`));
  h.js(`S.perms.find(p=>p.card.name==='Powerstone').tapped=false;render();0`);
  h.js(`const em=S.emblems[0];const b=document.querySelector('[data-act="emact"]');b.click();0`);
  h.log('activation :',h.js(`pick?.title`));
  h.js(`pick.sel={'0':['P:p2']};const ps=S.perms.find(p=>p.card.name==='Powerstone').uid;pick.xs={0:[ps]};render();doStack();0`);
  h.log('pile :',h.js(`S.stack.map(s=>s.name).join(',')`),'jeton engagé',h.js(`S.perms.find(p=>p.card.name==='Powerstone').tapped`));run(q=>'yes');h.log('PV adverses',h.js(`S.players[1].life`));
};
const base=module.exports;
module.exports=async(W,h)=>{await base(W,h);
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];for(const p of S.players){p.zones.graveyard=[];p.zones.exile=[]}pick=null;0`);
  await h.add("Kaya, Spirits' Justice");const a=await h.add('Grizzly Bears');await h.add('Rest in Peace');h.js(`S.pending=[];removePerm('${a}','gy',compute(S).X);0`);
  h.log('mort remplacée par l\'exil (Rest in Peace) : déclenchements',h.js(`S.pending.length`));
};
