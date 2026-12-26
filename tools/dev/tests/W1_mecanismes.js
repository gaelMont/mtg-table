// Excédent en combat (Rhino's Rampage), partage de type avec la carte exilée (Resplendent Marshal), remplacement d'apprendre (Retriever Phoenix), Reviving Vapors
module.exports=async(W,h)=>{
  const reset=()=>h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.effects=[];S.active='p1';S.phase='main1';for(const p of S.players)for(const z of ['hand','graveyard','library','exile'])p.zones[z]=[];0`);
  const run=()=>h.js(`(()=>{let q=[];for(let i=0;i<8;i++){render();applySBA();pushPending();if(typeof pick!=='undefined'&&pick){q.push('choix:'+(pick.qs?.[pick.i]?.q||pick.mode));break;}if(!S.stack.length)break;resolveTop();}return q.join()})()`);
  const drain=(pref)=>{for(let g=0;g<12;g++){if(!h.js(`!!pick`)){if(!h.js(`S.stack.length||S.pending.length`))break;h.js(`render();applySBA();pushPending();if(!pick&&S.stack.length)resolveTop();0`);continue;}const q=h.js(`pick.qs?pick.qs[pick.i]:null`);if(!q){h.log('pick',h.js(`pick.mode`));break;}const o=pref?q.opts.filter(o=>pref.test(o[1])):[];h.log(' ?',(q.opts||[]).map(o=>o[1].split(' (')[0]).join(' | ').slice(0,200));h.js(`answer(${JSON.stringify((o.length?o:q.opts).slice(0,q.pickN||1).map(o=>o[0]))})`);}};
  const names=z=>h.js(`JSON.stringify(S.players[0].zones['${z}'].map(e=>e.card.name))`);
  const bf=()=>h.js(`(()=>{const X=compute(S).X;return S.perms.map(p=>{const o=X.objs[p.uid];return o.name+(o.types.includes('Creature')?' '+o.p+'/'+o.t:'')}).join(', ')})()`);
  const cast=(n,t1,t2)=>h.jsa(`const c=clone(await dbCard(${JSON.stringify(n)}));S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',srcUid:null,src:{uid:'x',name:c.name,controller:'p1',colors:c.colors,types:c.types,sub:[],super:[],kws:[]},perm:null,units:[{...unitOf(c.spell,''),targets:${t1?`['${t1}']`:'[]'},targets2:${t2?`['${t2}']`:'[]'}}],params:{}});resolveTop();return 0`);
  for(const [a,b] of [['Hill Giant','Runeclaw Bear'],['Runeclaw Bear','Hill Giant'],['Typhoid Rats','Hill Giant'],['Hill Giant','Typhoid Rats']]){
    reset();const x=await h.add(a,'battlefield','p1'),y=await h.add(b,'battlefield','p2');await h.add('Sol Ring','battlefield','p2');await h.add('Gilded Lotus','battlefield','p2');
    await cast("Rhino's Rampage",x,y);h.log(a,'contre',b,'; réflexive :',h.js(`S.pending.length`)?'oui':'non');h.js(`for(const t of S.pending)t.sel=S.perms.filter(p=>p.card.name==='Sol Ring').map(p=>p.uid);pushPending();0`);drain();h.js(`render();applySBA();0`);h.log(' après',bf());
  }
  reset();h.js(`S.players[0].life=20;0`);
  for(const n of ['Forest','Hill Giant','Grizzly Bears','Sol Ring'].reverse())await h.add(n,'library','p1');
  h.js(`S.players[0].zones.library.reverse();0`);
  h.log('bibli',names('library'));
  await cast('Reviving Vapors');drain(/Hill/);h.log('main',names('hand'),'cim',names('graveyard'),'bibli',names('library'),'PV',h.js(`S.players[0].life`));
  reset();await h.add('Retriever Phoenix','graveyard','p1');await h.add('Forest','hand','p1');
  await h.jsa(`S.stack.push({uid:'s'+(S.nextId++),kind:'trigger',name:'Apprendre',text:'learn',card:null,controller:'p1',src:{controller:'p1',colors:[],types:[],kws:[]},units:[{parts:[],actions:[{do:'learn'}],targets:[],affects:null}],params:{},ev:{}});resolveTop();return 0`);
  drain(/renvoyer/);h.log('bf',bf(),'main',names('hand'),'cim',names('graveyard'));
  reset();await h.add('Hill Giant','battlefield','p1');await h.add('Runeclaw Bear','battlefield','p1');await h.add('Serra Angel','battlefield','p1');
  await h.add('Hill Giant','graveyard','p1');
  const m=await h.add('Resplendent Marshal','battlefield','p1');h.js(`emit({type:'etb',uid:'${m}',player:'p1'},compute(S).X);0`);
  drain(/Hill/);h.log('etb : bf',bf(),'exil',names('exile'));
  // à la mort : « une autre carte de créature » exclut le Maréchal lui-même
  h.js(`S.players[0].zones.graveyard=[];0`);await h.add('Grizzly Bears','graveyard','p1');
  h.js(`const p=S.perms.find(x=>x.uid==='${m}');p.damage=20;render();applySBA();pushPending();0`);
  drain(/Resplendent/);h.log('mort : bf',bf(),'cim',names('graveyard'),'exil',names('exile'));
};
