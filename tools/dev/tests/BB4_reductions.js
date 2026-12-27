// « Cette capacité coûte {N} de moins à activer » (601.2f, 602.2b) : activation complète, payée depuis la réserve avec le coût réduit exact.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.loop=null;S.ts={lifeGained:{},attackedBy:{}};pick=null;toast='';S.pool={};S.mpool={};S.active='p1';S.phase='main1';for(const p of ['p1','p2']){for(const z of ['hand','library','graveyard','exile','command'])Z(p,z).length=0}0`);
  const bf=(n,p='p1')=>h.add(n,'battlefield',p);
  const gy=n=>h.add(n,'graveyard','p1');
  const set=(u,code)=>h.js(`{const p=S.perms.find(x=>x.uid==='${u}');${code}}0`);
  // go : source, zone, index, coût attendu après réduction, préparation (rend les cibles)
  const go=async(n,cost,prep,o={})=>{await reset();const zone=o.zone||'battlefield';const id=await h.add(n,zone,'p1');const tg=prep?await prep(id):null;
    const pool={};for(const m of cost.matchAll(/\{([^}]+)\}/g)){if(/^\d+$/.test(m[1])){pool['C|']=(pool['C|']||0)+ +m[1];}else pool[m[1]+'|']=(pool[m[1]+'|']||0)+1;}
    h.js(`S.mpool={p1:${JSON.stringify(pool)}};render();0`);
    const r=h.js(`(()=>{const z='${zone}',i=${o.i||0};if(z==='battlefield')openCheck(null,null,'ability','${id}',i);else openCheck(locate('${id}').e.card,'p1','zact',null,i,'${id}');if(!pick)return 'pas de choix : '+toast;pick.sel=${JSON.stringify(tg||{})};render();const c=costOf(pick),v=!!pick.valid,w=pick.why||'';doStack();const so=S.stack[S.stack.length-1];const left=Object.values(S.mpool.p1||{}).reduce((a,b)=>a+b,0);return (c||'{0}')+(so?'':' non empilé '+toast)+(v&&so&&!so.forced?'':' FORCÉ '+w)+(left?' reste '+left:'')})()`);
    h.log(n,o.tag||'',':',r,r===cost?'':'(attendu '+cost+')');};
  const many=async(n,k,p)=>{const r=[];for(let i=0;i<k;i++)r.push(await bf(n,p));return r;};
  for(const n of ['Llanowar Greenwidow','A-Llanowar Greenwidow'])await go(n,n[0]==='A'?'{3}{G}':'{5}{G}',async()=>{await bf('Forest');await bf('Island');},{zone:'graveyard'});
  await go("Radha's Firebrand",'{3}{R}',async()=>{await bf('Forest');await bf('Island');});
  await go("A-Radha's Firebrand",'{3}{R}',async()=>{await bf('Forest');await bf('Island');});
  await go("Jodah's Codex",'{3}',async()=>{await bf('Forest');await bf('Island');});
  for(const n of ['Plate Armor','A-Plate Armor'])await go(n,'{2}',async()=>{await bf('Short Sword');return {'0':[await bf('Grizzly Bears')]};});
  for(const n of ['Sewer Crocodile','A-Sewer Crocodile']){await go(n,'{U}',async()=>{for(const c of ['Island','Opt','Grizzly Bears','Divination','Hill Giant'])await gy(c);},{tag:'5 valeurs'});await go(n,'{3}{U}',null,{tag:'cimetière vide'});}
  const lands=async()=>{await bf('Forest');await bf('Forest');await bf('Island');};
  await go('Astute Terraformer','{4}',lands);await go('Survey Mechan','{8}',async()=>{await lands();return {'0':[await bf('Grizzly Bears','p2')],'0b':['P:p2']};});
  await go('Suus Mahna Practitioner','{2}{U}',async()=>{await lands();return {'0':[await bf('Grizzly Bears','p2')]};});
  await go('Warp Speed','{5}{U}{U}',async()=>{await lands();return {'0':[await bf('Grizzly Bears')]};});
  await go('Balamb Garden, SeeD Academy','{4}{G}{U}',async u=>{set(u,'p.tapped=false');await bf('Balamb Garden, SeeD Academy');});
  await go('Baru, Wurmspeaker','{G}',async()=>{await h.js(`0`);const w=await bf('Craw Wurm');});
  await go('Battlefield Butcher','{3}',async()=>{await gy('Grizzly Bears');await gy('Hill Giant');});
  await go('Belt of Giant Strength','{7}',async()=>({'0':[await bf('Hill Giant')]}));
  await go('Deepwood Denizen','{3}{G}',async()=>{set(await bf('Grizzly Bears'),`p.counters={'+1/+1':2}`);});
  await go('Diary of Dreams','{3}',async u=>{set(u,`p.counters={page:2}`);});
  await go('Exploding Barrel','{6}',async u=>{set(u,`p.counters={pressure:2}`);return {'0':[await bf('Grizzly Bears','p2')]};});
  await go('Quest for the Necropolis','{2}{B}',async u=>{set(u,`p.counters={quest:3}`);await gy('Grizzly Bears');return {'0':[h.js(`'Z:'+Z('p1','graveyard')[0].id`)]};});
  await go('Vindictive Flamestoker','{4}{R}',async u=>{set(u,`p.counters={oil:2}`);});
  await go('Dragonfire Blade','{2}',async()=>({'0':[await bf('Boros Recruit')]}));
  await go('Esquire of the King','{2}{W}',async()=>{await bf('Isamaru, Hound of Konda');},{tag:'légende'});await go('Esquire of the King','{4}{W}',null,{tag:'sans'});
  for(const [n,c] of [['Etherium Pteramander','{5}{B}'],["Tamiyo's Logbook",'{4}{U}']])await go(n,c,async()=>{await bf('Sol Ring');});
  await go('Flying Drone','{0}',async()=>{const b=await bf('Storm Crow');h.js(`emit({type:'etb',uid:'${b}',player:'p1'},compute(S).X);S.pending=[];0`);},{tag:'oiseau arrivé'});
  await go('Flying Drone','{1}{U}',async u=>{h.js(`emit({type:'etb',uid:'${u}',player:'p1'},compute(S).X);S.pending=[];0`);},{tag:'lui seul'});
  await go('Grim Giganotosaurus','{8}{B}{G}',async()=>{await bf('Colossal Dreadmaw','p2');await bf('Colossal Dreadmaw','p2');await bf('Colossal Dreadmaw');});
  await go("Hylda's Crown of Winter",'{0}',async()=>({'0':[await bf('Grizzly Bears','p2')]}),{tag:'mon tour'});
  await go("Hylda's Crown of Winter",'{1}',async()=>{h.js(`S.active='p2';0`);return {'0':[await bf('Grizzly Bears','p2')]};},{tag:'tour adverse'});
  await go('Kami of Jealous Thirst','{0}',async()=>{h.js(`S.ts.drawn={p1:3};0`);},{tag:'3 pioches'});await go('Kami of Jealous Thirst','{4}{B}',null,{tag:'sans'});
  await go('Mirror of Galadriel','{4}',async()=>{await bf('Isamaru, Hound of Konda');});
  await go('Mobilized District','{3}',async()=>{await bf('Isamaru, Hound of Konda');});
  await go('Pteramander','{5}{U}',async()=>{await gy('Opt');await gy('Divination');await gy('Island');});
  await go('Qiqirn Merchant','{6}',async()=>{await bf('Balamb Garden, SeeD Academy');},{i:1});
  await go('Raft Security Officer','{1}',async()=>({'0':[await bf('Grizzly Bears','p2')]}),{tag:'force 2'});
  await go('Raft Security Officer','{2}',async()=>({'0':[await bf('Colossal Dreadmaw','p2')]}),{tag:'force 6'});
  await go('Razorlash Transmogrant','{B}{B}',async()=>{for(let i=0;i<4;i++)await bf('Reliquary Tower','p2');},{zone:'graveyard'});
  await go('Sanctum of Tranquil Light','{4}{W}',async()=>({'0':[await bf('Grizzly Bears','p2')]}));
  await go('Seafloor Stalker','{3}{U}',null,{tag:'Voleur (elle-même)'});
  await go('Starport Security','{1}{W}',async()=>{set(await bf('Grizzly Bears'),`p.counters={'+1/+1':1}`);return {'0':[await bf('Hill Giant','p2')]};});
  await go('Thaumaton Torpedo','{3}',async()=>{h.js(`S.ts.atkSubs={p1:{Spacecraft:1}};0`);return {'0':[await bf('Grizzly Bears','p2')]};},{tag:'Spacecraft a attaqué'});
  // vraie attaque : le sous-type de l'attaquant est retenu pour le tour
  await reset();{const a=await bf('Grizzly Bears');h.js(`S.turn=3;S.perms[0].card.sub=['Spacecraft'];S.perms[0].ctlSince={p1:0};S.perms[0].enteredTurn=0;S.phase='bcombat';render();atkSel={'${a}':'p2'};exSel={};declareAttackers();render();0`);h.log('attaque réelle : Spacecraft retenu',h.js(`String(!!S.ts.atkSubs?.p1?.Spacecraft)`));}
  await go('The Lonely Mountain','{3}{R}',async()=>{await bf('Short Sword');});
  await go('Towashi Guide-Bot','{3}',async()=>{set(await bf('Grizzly Bears'),`p.counters={'+1/+1':1}`);});
  await go('Voldaren Estate','{4}',async()=>{await bf('Vampire Nighthawk');});
  await go("Warrior's Blades",'{1}',async()=>{const b=await bf('Grizzly Bears');set(b,`p.counters={'+1/+1':2}`);return {'0':[b]};});
  await go('Waterbending Scroll','{4}',async()=>{await bf('Island');await bf('Island');});
  await go('Wayta, Trainer Prodigy','{G}',async u=>{set(u,`p.enteredTurn=-1`);return {'0':[await bf('Grizzly Bears')],'0b':[await bf('Hill Giant')]};},{tag:'deux à moi'});
  await go('Wayta, Trainer Prodigy','{2}{G}',async u=>{set(u,`p.enteredTurn=-1`);return {'0':[await bf('Grizzly Bears')],'0b':[await bf('Hill Giant','p2')]};},{tag:'une adverse'});
  await go('Whtz, the Bibliophile','{0}',async()=>{for(let i=0;i<200;i++)await gy('Island');},{tag:'200 cartes'});await go('Whtz, the Bibliophile','{3}',null,{tag:'deck court'});
};
