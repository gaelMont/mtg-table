// Plusieurs remplacements de pioche (multiplicateur, Eruth, Underrealm Lich, dragage) : le joueur choisit (616.1).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='main1';S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};for(const p of S.players)p.zones={hand:[],library:[],graveyard:[],exile:[]};render();0`);
  const st=()=>h.js(`['hand','exile','graveyard','library'].map(z=>z+':'+Z('p1',z).length).join(' ')`);
  const setup=async()=>{reset();for(let i=0;i<12;i++)await h.add('Island','library','p1');for(const n of ['Thought Reflection','Eruth, Tormented Prophet','Underrealm Lich'])await h.add(n,'battlefield','p1');};
  const run=ans=>h.js(`(()=>{const A=${JSON.stringify(ans)};const snap=JSON.stringify(S);let last=null;DRAWCTX={A,n:0};try{drawP('p1',1);}catch(e){if(!e.__need)throw e;last=e.__need;S=JSON.parse(snap);}DRAWCTX=null;render();return last?last.key+' '+last.opts.map(o=>o[1]).join(' / '):'ok';})()`);
  await setup();h.log('question :',run({}));
  const eru=h.js(`'l'+S.perms.find(p=>p.card.name.startsWith('Eruth')).uid`);
  run({'dro:0':[eru]});h.log('Eruth d\'abord :',st());
  await setup();h.log('doublement, puis :',run({'dro:0':['m']}).slice(0,6));
  // étape de pioche : la question passe par topRun
  await setup();h.js(`topRun(()=>enterStep('draw'));0`);h.log('étape de pioche :',h.js(`pick?pick.qs[0].opts.length+' choix':'aucune question'`));
  h.js(`const d=pick.done,u='l'+S.perms.find(p=>p.card.name.startsWith('Eruth')).uid;const k=pick.qs[0].key;pick=null;d({[k]:[u]});0`);h.log('après choix Eruth :',st());
};
