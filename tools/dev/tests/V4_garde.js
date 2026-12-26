// Gardes à coût non-mana ou composé (702.21a-b, 118.3) : toutes les cartes de la base, puis un passage complet.
module.exports=async(W,h)=>{
  const fs=require('fs'),path=require('path'),db=path.resolve(__dirname,'../../../www/db');
  const costs=new Map(),vides=[];
  for(const f of fs.readdirSync(db).filter(f=>/^cards_.\.json$/.test(f)))for(const [n,c] of Object.entries(JSON.parse(fs.readFileSync(path.join(db,f))))){
    (function rec(o){if(Array.isArray(o))o.forEach(rec);else if(o&&typeof o==='object'){const m=o.kind==='keyword'&&/^ward\b\s*(.*)$/i.exec(o.name||'');if(m){const k=m[1].replace(/^\((.*)\)$/,'$1');if(!k)vides.push(n);else if(!/^:?\d+$|^(\{[^}]+\})+$/.test(k))costs.set(k,(costs.get(k)||0)+1);}Object.values(o).forEach(rec);}})(c);}
  h.log('gardes sans coût :',vides.join(', ')||'aucune');
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';for(const z of ['hand','graveyard'])Z('p2',z).length=0;const p=P_('p2');p.life=40;p.poison=0;p.experience=0;0`);
  reset();
  for(const n of ['Grizzly Bears','Isamaru, Hound of Konda','Sol Ring','Sol Ring','Darksteel Relic'])await h.add(n,'battlefield','p2');
  for(const n of ['Blood Fountain','Gilded Goose','Forest','Forest','Forest','Forest','Forest','Forest','Forest','Forest'])await h.add(n,'battlefield','p2');
  h.js(`const b=S.perms[0];addPerm(clone({name:'Food',types:['Artifact'],sub:['Food'],abilities:[],colors:[]}),'p2');addPerm(clone({name:'Blood',types:['Artifact'],sub:['Blood'],abilities:[],colors:[]}),'p2');0`);
  for(const n of ['Shivan Dragon','Lightning Bolt','Opt','Serra Angel'])await h.add(n,'hand','p2');
  for(const n of ['Shivan Dragon','Serra Angel'])await h.add(n,'graveyard','p2');
  h.js(`window.__snap=JSON.stringify(S);0`);
  const bad=[];
  for(const k of [...costs.keys()].sort()){
    const r=h.js(`S=JSON.parse(window.__snap);const X=compute(S).X;const so={controller:'p1',srcUid:null,src:{},text:'Garde '};const c=wardNorm(${JSON.stringify(k)},so,X);const r=payCostNow('p2',c,X,0,null,{});({ok:r.ok,man:!!r.manual,approx:/à vérifier/.test(r.txt),c})`);
    if(!r.ok||r.man||r.approx)bad.push(k+' '+JSON.stringify(r));
  }
  h.log('coûts non-mana distincts :',costs.size,'| non automatisés :',bad.join(' ; ')||'aucun');
  // impayable : rien n'est payé, même en partie (118.3)
  h.js(`S=JSON.parse(window.__snap);P_('p2').life=1;0`);
  h.log('2 + 2 PV avec 1 PV :',h.js(`const r=payCostNow('p2','2 PayLife<2>',compute(S).X);[r.ok,S.perms.filter(p=>p.tapped).length,P_('p2').life].join(' ')`));
  h.log('sacrifice légendaire : ',h.js(`ucCands('p2',ucParse('Sac<1/Artifact.Legendary;Creature.Legendary/x>'),compute(S).X).map(x=>x[1]).join(', ')`));
  // parcours complet : ciblage, déclenchement, question, paiement
  const run=async(nom,ans)=>{
    reset();h.js(`Z('p1','graveyard').length=0;0`);
    const u=await h.add(nom,'battlefield','p1');await h.add('Grizzly Bears','battlefield','p2');
    h.js(`S.stack.push({uid:'sx',kind:'spell',name:'Sort test',card:{name:'Sort test',types:['Instant'],colors:[],abilities:[]},controller:'p2',units:[],params:{},src:{}});emit({type:'becomesTarget',uid:'${u}',by:'p2',so:'sx',soName:'Sort test',spell:true},compute(S).X);pushPending();resolveTop();render();0`);
    for(let g=0;g<10&&h.js(`!!pick`);g++){const q=h.js(`pick.qs&&pick.qs[pick.i]`);if(!q)break;h.js(`answer(${JSON.stringify(q.opts?[q.opts[0][0]]:ans)})`);}
    h.log(nom,'|',ans,'| sort restant',h.js(`S.stack.some(t=>t.uid==='sx')`),'| PV',h.js(`P_('p2').life`),'| poison',h.js(`P_('p2').poison||0`),'| -1/-1',h.js(`S.perms.reduce((t,p)=>t+(p.counters?.['-1/-1']||0),0)`));
  };
  await run('The Serpent Society','paid');await run('Auntie Ool, Cursewretch','paid');await run('Gev, Scaled Scorch','paid');await run('Gev, Scaled Scorch','notpaid');await run('Phyrexian Fleshgorger','paid');
};
