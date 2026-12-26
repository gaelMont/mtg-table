// Pariah's Shield, Osgir, Oscorp Industries, Orcish Farmer.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.effects=[];S.active='p1';S.phase='main1';S.turn=5;S.landsPlayed=0;S.ts={drawn:{},spells:{},lifeGained:{}};for(const p of S.players){p.life=40;for(const z in p.zones)p.zones[z]=[];}0`);
  const run=()=>h.js(`for(let i=0;i<5&&(S.stack.length||S.pending.length);i++){pushPending();if(S.stack.length)resolveTop();}render();0`);
  const life=()=>h.js(`P_('p1').life`);
  // Pariah's Shield
  reset();const sh=await h.add("Pariah's Shield"),bear=await h.add('Grizzly Bears');
  const hit=(n)=>h.js(`dealDmg({name:'Source',controller:'p2',colors:[],types:[],kws:[]},'P:p1',${n},false,compute(S).X)`);
  hit(1);h.log('bouclier libre : PV',life());
  h.js(`S.perms.find(p=>p.uid==='${sh}').attachedTo='${bear}';render();0`);
  hit(1);h.log('équipé : PV',life(),'blessures ours',h.js(`S.perms.find(p=>p.uid==='${bear}').damage||0`));
  // Osgir : X = 2
  reset();const os=await h.add('Osgir, the Reconstructor');h.js(`S.perms.find(p=>p.uid==='${os}').ts=0;S.perms.find(p=>p.uid==='${os}').entered=1;0`);
  const stone=await h.add('Mind Stone','graveyard');await h.add('Sol Ring','graveyard');await h.add('Plains');await h.add('Plains');
  h.js(`openCheck(null,null,'ability','${os}',1);pick.x=2;render();0`);
  h.js(`pick.xs={0:['${stone}']};render();doStack();0`);run();
  h.log('Osgir : jetons Mind Stone',h.js(`S.perms.filter(p=>p.card.name==='Mind Stone'&&p.card.token).length`),'exil',h.js(`Z('p1','exile').map(e=>e.card.name).join()`),'engagé',h.js(`!!S.perms.find(p=>p.uid==='${os}').tapped`));
  // Oscorp : depuis la main, pas de perte ; depuis le cimetière seulement si défaussé ce tour-ci
  reset();let c=await h.add('Oscorp Industries','hand');
  const play=(id)=>h.js(`openCheck(locate('${id}').e.card,'p1','land',null,null,'${id}');render();doStack();0`);
  play(c);run();h.log('Oscorp main : PV',life(),'engagé',h.js(`!!S.perms[0]?.tapped`));
  reset();c=await h.add('Oscorp Industries','graveyard');
  h.log('cimetière sans défausse :',h.js(`!!permission(locate('${c}').e.card,'${c}','graveyard','p1')`));
  h.js(`locate('${c}').e.discardedTurn=S.turn;0`);
  h.log('défaussé ce tour :',h.js(`!!permission(locate('${c}').e.card,'${c}','graveyard','p1')`));
  play(c);run();h.log('Oscorp cimetière : en jeu',h.js(`S.perms.length`),'PV',life(),'engagé',h.js(`!!S.perms[0]?.tapped`),'terrains joués',h.js(`S.landsPlayed`));
  // Orcish Farmer
  reset();const f=await h.add('Orcish Farmer'),tri=await h.add('Savai Triome','battlefield','p2');h.js(`S.perms.find(p=>p.uid==='${f}').entered=1;render();0`);
  h.js(`openCheck(null,null,'ability','${f}',0);pick.sel={'0':['${tri}']};render();doStack();0`);run();
  const st=()=>h.js(`{const o=compute(S).X.objs['${tri}'];o.sub.join()+' | '+o.abilities.filter(a=>a.kind==='mana').map(a=>a.text).join(' ')}`);
  h.log('fermier :',st());
  h.js(`S.turn=6;S.active='p1';S.phase='untap';enterStep('untap');0`);h.log('dégagement p1 :',st());
  h.js(`S.turn=7;S.active='p2';S.phase='untap';enterStep('untap');0`);h.log('dégagement p2 :',st());
};
