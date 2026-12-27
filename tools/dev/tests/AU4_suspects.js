// Suspects Dream Harvest à Grime Gorger : modes déjà choisis, facultatifs, valeur de mana totale, copies par commandant.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`pick=null;toast='';S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.loop=null;S.active='p1';S.phase='main1';S.players.forEach(p=>{p.drewEmpty=false;p.lost=false;p.cmdCasts={};['hand','library','graveyard','exile'].forEach(z=>Z(p.id,z).length=0);});0`);
  const spell=async(n,extra='')=>h.jsa(`const c=clone(await dbCard(${JSON.stringify(n)}));S.stack.push({uid:'sx',kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',perm:null,src:{controller:'p1',colors:[],types:c.types},units:[{...unitOf(c.spell,''),targets:[]}],params:{},forced:false${extra}});topRun(()=>resolveTop({}));return 1`);
  const drive=v=>{let n=0;while(n++<6&&h.js(`!!(pick&&pick.qs)`)){const q=JSON.parse(h.js(`JSON.stringify(pick.qs[pick.i])`));h.js(`answer(${JSON.stringify(q.pickN?(v==='yes'?[(q.opts||q.a)[0][0]]:[]):v)})`);}};
  const names=(z,p='p1')=>h.js(`Z('${p}','${z}').map(e=>e.card.name).join()||'-'`);
  reset();for(const n of ['Forest','Serra Angel','Hill Giant','Grizzly Bears'].reverse())await h.add(n,'library','p2');
  h.js(`const L=Z('p2','library');const o=['Forest','Grizzly Bears','Hill Giant','Serra Angel'];L.sort((a,b)=>o.indexOf(a.card.name)-o.indexOf(b.card.name));0`);
  await spell('Dream Harvest');h.log('Dream Harvest exil p2 :',names('exile','p2'),'| biblio',names('library','p2'));
  for(const rep of ['yes','no']){reset();for(const n of ['Forest','Hill Giant'])await h.add(n,'hand','p1');await h.add('Island','library','p1');await h.add('Grizzly Bears','battlefield','p2');
    await h.jsa(`const c=clone(await dbCard('Fire Prophecy'));const t=S.perms[0].uid;S.stack.push({uid:'sx',kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',perm:null,src:{controller:'p1',colors:[],types:c.types},units:[{...unitOf(c.spell,''),targets:[t]}],params:{},forced:false});topRun(()=>resolveTop({}));return 1`);
    drive(rep);h.log('Fire Prophecy',rep,': main',names('hand'),'| biblio',names('library'));}
  for(const rep of ['yes','no']){reset();await h.add('Grizzly Bears','library','p1');h.js(`P_('p1').cmdCasts={A:2};0`);await spell('Genesis Storm');drive(rep);h.log('Genesis Storm',rep,': bf',h.js(`S.perms.map(p=>p.card.name).join()||'-'`),'| biblio',names('library'));}
  reset();h.js(`P_('p1').cmdCasts={A:2};0`);const gs=await h.add('Genesis Storm','hand','p1');
  h.js(`S.stack=[{uid:'sg',kind:'spell',name:'Genesis Storm',card:locate('${gs}').e.card,controller:'p1',owner:'p1',src:{controller:'p1',colors:[],types:['Sorcery']},units:[],params:{}}];const ab=S.stack[0].card.abilities[0];S.stack.push({uid:'t',kind:'trigger',name:'copie',controller:'p1',srcUid:null,src:{controller:'p1',colors:[],types:[],sub:[],kws:[]},params:{},ev:{stackUid:'sg'},units:[{...unitOf({actions:ab.do},''),targets:[]}]});resolveTop({});0`);
  h.log('copies pour 2 lancers :',h.js(`S.stack.length-1`));
  for(const ph of ['main1','combat']){reset();h.js(`S.phase='${ph}';0`);const c=await h.add('Emergency Powers','hand','p1');for(let i=0;i<8;i++){await h.add('Grizzly Bears','library','p1');await h.add('Forest','library','p2');}
    h.log('Addenda',ph,':',h.js(`cond(locate('${c}').e.card.spell.atCast,compute(S).X,{src:null,controller:'p1'})`));}
  for(const z of ['hand','graveyard']){reset();await h.add("Smuggler's Copter",'library','p1');await spell('From Father to Son',`,fromZone:'${z}'`);drive('yes');h.log('From Father to Son depuis',z,': bf',h.js(`S.perms.map(p=>p.card.name).join()||'-'`),'| main',names('hand'));}
  h.log('Eightfold Maze :',h.js(`0`),(await h.jsa(`const c=await dbCard('Eightfold Maze');return c.castPhases+' attaqué='+c.castIfAttacked`)));
  reset();const g=await h.add('Gandalf the Grey','battlefield','p1');
  const trig=()=>h.js(`toast='';emit({type:'cast',player:'p1',uid:'card',card:{name:'Opt',types:['Instant']},spell:{types:['Instant']},obj:{types:['Instant'],name:'Opt',controller:'p1'}});0`);
  const choisis=[];for(let i=0;i<5;i++){h.js(`S.pending=[];S.stack=[];const p=S.perms[0];S.pending.push({uid:'t${i}',srcUid:p.uid,srcName:p.card.name,controller:'p1',ab:p.card.abilities[0],ev:{},src:{controller:'p1',colors:[],types:[],sub:[],kws:[]}});pushPending();0`);choisis.push(h.js(`(S.perms[0].usedModes?.L||[]).join('')+'/'+S.stack.length`));}
  h.log('Gandalf modes (pris/pile) :',choisis.join(' '));
  reset();await h.add('Kargan Intimidator','battlefield','p1');
  h.log('Intimidator',h.js(`const p=S.perms[0];useModes(p.uid,[0]);const a=usedModes(p.uid).join();S.turn++;const b=usedModes(p.uid).join();S.turn--;'ce tour ['+a+'] tour suivant ['+b+']'`));
  reset();const gg=await h.add('Fall of Gil-galad','battlefield','p1');const mine=await h.add('Hill Giant','battlefield','p1');const foe=await h.add('Grizzly Bears','battlefield','p2');
  h.js(`const p=S.perms.find(x=>x.uid==='${gg}');S.stack=[];S.pending=[{uid:'f3',srcUid:p.uid,srcName:p.card.name,controller:'p1',ab:p.card.abilities[2],ev:{},src:{controller:'p1',colors:[],types:[],sub:[],kws:[]},sel:['${mine}'],sel2:['${foe}']}];pushPending();resolveTop({});0`);
  h.log('Gil-galad III : bf',h.js(`S.perms.filter(p=>p.card.types.includes('Creature')).map(p=>p.card.name+' '+(p.damage||0)).join()`));
  reset();const an=await h.add('Graceful Antelope','battlefield','p1');const f=await h.add('Forest','battlefield','p2');
  h.js(`const p=S.perms[0];S.stack=[];S.pending=[{uid:'a',srcUid:p.uid,srcName:p.card.name,controller:'p1',ab:p.card.abilities[1],ev:{},src:{controller:'p1',colors:[],types:[],sub:[],kws:[]},sel:['${f}']}];pushPending();resolveTop({may:'yes'});0`);
  const sub=()=>h.js(`compute(S).X.objs['${f}'].sub.join()`);h.log('Antelope :',sub());h.js(`removePerm('${an}','gy',compute(S).X);render();0`);h.log('  après départ :',sub());
  reset();const fly=await h.add('Ebony Fly','battlefield','p1');
  for(const rep of ['no','yes']){h.js(`S.perms[0].tapped=false;poolAdd('p1','C','',4);openCheck(S.perms[0].card,'p1','ability','${fly}',0);render();doStack();pick=null;topRun(()=>resolveTop({}));0`);drive(rep);h.log('Ebony Fly',rep,': créature',h.js(`compute(S).X.objs['${fly}'].types.includes('Creature')`));}
};
