// Suspects d'oracle : mana « de la couleur choisie » (Thriving, Desert Cenote), Doubling Chant, Eden, Double Negative, Etched Slith.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.loop=null;pick=null;S.mpool={};S.active='p1';S.phase='main1';for(const p of ['p1','p2']){for(const z of ['hand','library','graveyard','exile'])Z(p,z).length=0;P_(p).life=40;P_(p).poison=0}0`);
  const names=(z,p='p1')=>h.js(`Z('${p}','${z}').map(e=>e.card.name).sort().join(',')`);
  const perms=()=>h.js(`S.perms.map(p=>p.card.name).sort().join(',')`);
  const mana=u=>h.js(`(()=>{pick=null;render();return JSON.stringify(R.X.objs['${u}'].abilities.filter(a=>a.kind==='mana').map(a=>manaUnits(a,R.X,'p1','${u}')))})()`);
  // répond à chaque choix : tout prendre, ou refuser les « tu peux »
  const run=(code,yes=true)=>h.js(`${code};let g=0;while(pick&&pick.qs&&g++<9){const q=pick.qs[pick.i];const o=q.opts||q.a||[];window.__q=(window.__q||[]).concat(q.q.slice(0,60));answer(o.some(x=>x[0]==='yes')?'${yes}'==='true'?'yes':'no':(q.pickN>1?o.filter(x=>x[0]!=='__nosearch').slice(0,q.pickN).map(x=>x[0]):o[0]?.[0]))}render();0`);
  reset();const t=await h.add('Thriving Isle');h.js(`S.perms[0].params.chosenColor='R';0`);h.log('Thriving Isle R',mana(t));
  reset();await h.add('Serra Angel','hand');await h.add('Llanowar Elves','hand');const c=await h.add('Desert Cenote');
  h.js(`const p=S.perms[0];enterWithChoices(p,compute(S).X);0`);h.log('Cenote offert',h.js(`JSON.stringify(pick&&pick.qs[0].opts.map(o=>o[0]))`));
  h.js(`const d=pick.done;pick=null;d({c:['W','G']});0`);h.log('Cenote',mana(c));
  const cast=(n,tg)=>h.jsa(`const c=clone(await dbCard(${JSON.stringify(n)}));S.stack.push({uid:'s1',kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',perm:null,src:{controller:'p1',colors:c.colors||[],types:c.types,sub:[],name:c.name,isSpell:true,kws:[]},units:[{...unitOf(c.spell,''),targets:${tg}}],params:{},forced:false});0`);
  reset();for(const n of ['Grizzly Bears','Grizzly Bears','Hill Giant'])await h.add(n);for(const n of ['Grizzly Bears','Grizzly Bears','Grizzly Bears','Serra Angel','Hill Giant'])await h.add(n,'library');
  await cast('Doubling Chant','[]');run('resolveTop({})');h.log('Chant',perms(),'| bib',names('library'));
  for(const y of [true,false]){reset();const e=await h.add('Eden, Seat of the Sanctum');await h.add('Sol Ring','graveyard');for(const n of ['Opt','Opt'])await h.add(n,'library');
    h.js(`S.perms[0].enteredTurn=0;S.mpool={p1:{'C|':5}};render();openCheck(null,null,'ability','${e}',0);doStack();0`);run('resolveTop({})',y);run(`pushPending();if(S.stack.length){const u=S.stack[0].units[0];if(!u.targets.length)u.targets=['Z:'+Z('p1','graveyard').find(x=>x.card.name==='Sol Ring').id];resolveTop({})}`,y);
    h.log('Eden',y,'champ',perms(),'| main',names('hand'),'| cimetière',names('graveyard'));}
  reset();for(const u of ['a','b'])h.js(`S.stack.push({uid:'${u}',kind:'spell',name:'Opt',card:{name:'Opt',types:['Instant'],abilities:[]},controller:'p2',owner:'p2',units:[],params:{},src:{controller:'p2',colors:['U'],types:['Instant'],name:'Opt',isSpell:true,kws:[]}});0`);
  await cast('Double Negative',`['S:a','S:b']`);run('resolveTop({})');h.log('Double Negative pile',h.js(`S.stack.length`),'| cimetière p2',names('graveyard','p2'));
  for(const y of [true,false]){reset();await h.add('Etched Slith');h.js(`P_('p2').poison=2;0`);run(`render();dealDmg(R.X.objs[S.perms[0].uid],'P:p2',1,true,R.X);pushPending();resolveTop({})`,y);
    run(`pushPending();if(S.stack.length){S.stack[0].units[0].targets=['P:p2'];resolveTop({})}`,y);h.log('Slith',y,'marqueurs',h.js(`JSON.stringify(S.perms[0].counters)`),'poison',h.js(`P_('p2').poison`));}
};
