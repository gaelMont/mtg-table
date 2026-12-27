// Suspects d'oracle : Yavimaya Dryad, Deep Wood, Ancient Brass Dragon, Battle for Bretagard, Deadly Brew, Crawling Infestation, Ad Nauseam, Dragon's Approach.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.loop=null;S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.combat=null;S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};pick=null;S.phase='main1';S.active='p1';for(const p of ['p1','p2'])for(const z of ['hand','graveyard','exile','library'])Z(p,z).length=0;render();0`);
  let choix={};
  const drain=()=>{for(let n=0;n<20&&h.js(`!!(S.stack.length||S.pending.length||pick)`);n++){
    if(h.js(`!!pick`)){const m=h.js(`pick.mode`);if(m!=='choice'){h.js(`render();doStack();0`);if(h.js(`!!pick`)){h.log('bloqué',m);h.js(`pick=null;0`);}continue;}
      const q=JSON.parse(h.js(`JSON.stringify(pick.qs[pick.i])`));const o=q.opts||q.a||[];const c=choix[q.key.split(':')[0]];let v=c??(q.pickN>1?o.slice(0,q.pickN).map(x=>x[0]):(o[0]?.[0]??'yes'));h.log('  question',q.key.split(':')[0],o.length);h.js(`answer(${JSON.stringify(q.pickN&&!Array.isArray(v)?[v]:v)});0`);}
    else if(h.js(`!!S.pending.length`)){h.js(`pushPending();0`);if(h.js(`!!S.pending.length&&!pick`))break;}else h.js(`resolveTop();0`);}h.js(`render();0`);};
  const bf=p=>h.js(`S.perms.filter(x=>x.controller==='${p}').map(x=>x.card.name).join(',')`);
  const cast=async lands=>{for(const l of lands)await h.add(l);h.js(`const e=Z('p1','hand')[0];openCheck(e.card,'p1','cast',null,null,e.id);render();doStack();0`);if(h.js(`!!pick&&pick.mode!=='choice'`)){h.log('  lancement bloqué');h.js(`pick=null;0`);}};
  const etb=u=>h.js(`emit({type:'etb',uid:'${u}'},compute(S).X);0`);

  reset();await h.add('Forest','library');const y=await h.add('Yavimaya Dryad');etb(y);h.js(`S.pending[0].sel=['P:p2'];pushPending();0`);drain();h.log('Dryad chez p2 :',bf('p2'));
  reset();await h.add('Eager Cadet','library');const c=await h.add('Deep Wood','hand');
  const peut=()=>h.js(`(()=>{const e=Z('p1','hand')[0];render();openCheck(e.card,'p1','cast',null,null,e.id);const r=timing(e.card,'p1','cast').ok;pick=null;render();return r?'permis':'refusé'})()`);
  h.js(`S.phase='attack';S.active='p2';0`);h.log('Deep Wood sans attaque :',peut());const g=await h.add('Grizzly Bears','battlefield','p2');h.js(`S.combat={attackers:{'${g}':'p1'},blockers:{}};0`);h.log('Deep Wood attaqué :',peut());

  h.log('Brass tc',h.js(`['{W}',1].length&&[tcWhy({sumMvMax:3},['Z:'+putCard('p1','graveyard',{name:'A',mv:2,types:['Creature']}).id],[],[],R.X),tcWhy({sumMvMax:1},['Z:'+Z('p1','graveyard')[0].id],[],[],R.X)?'refusé':''].join('|')`));

  reset();const s=await h.add('Battle for Bretagard');for(const n of ['Grizzly Bears'])await h.add(n);
  h.js(`for(const i of [0,1])addPerm({name:'Treasure',types:['Artifact'],sub:['Treasure'],token:true,abilities:[]},'p1');S.pending=[];const p=S.perms.find(p=>p.uid==='${s}');p.counters.lore=2;poserMarqueurs(p,'lore',1,'p1');p._newLore='ra';sagaCheck();render();0`);drain();
  h.log('Bretagard III :',h.js(`S.perms.filter(x=>x.card.name==='Treasure').length`),'Trésors');

  reset();await h.add('Grizzly Bears','graveyard');await h.add('Hill Giant');choix={z:[]};
  await h.add('Deadly Brew','hand');await cast(['Swamp','Forest']);drain();
  h.log('Deadly Brew refus : main',h.js(`Z('p1','hand').length`),'| cimetière',h.js(`Z('p1','graveyard').map(x=>x.card.name).sort().join(',')`));choix={};

  reset();await h.add('Crawling Infestation');for(let i=0;i<3;i++)await h.add('Forest','library');choix={may:'no'};
  h.js(`emit({type:'step',step:'upkeep',player:'p1'},compute(S).X);0`);drain();h.log('Infestation refusée : cimetière',h.js(`Z('p1','graveyard').length`));choix={};

  reset();await h.add('Forest','library');
  h.js(`S.loop={kind:'adnauseam',pid:'p1',src:'Ad Nauseam',n:0};0`);h.js(`try{loopAct('loopstop',{})}catch(e){}0`);h.log('Ad Nauseam arrêt immédiat refusé :',h.js(`!!S.loop`));

  reset();for(let i=0;i<4;i++)await h.add("Dragon's Approach",'graveyard');await h.add('Shivan Dragon','library');
  await h.add("Dragon's Approach",'hand');await cast(['Mountain','Mountain','Mountain']);drain();
  h.log("Approach : champ",bf('p1'),'| exil',h.js(`Z('p1','exile').length`),'| cimetière',h.js(`Z('p1','graveyard').length`));
};
