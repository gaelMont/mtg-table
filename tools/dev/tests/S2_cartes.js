// Sower of Discord, Sovereign Okinec Ahau, Soulless One, Soulfire Grand Master.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.delayed=[];S.combat=null;S.nextCast=[];pick=null;S.players.forEach(p=>{p.life=40;for(const z of ['hand','graveyard','library'])Z(p.id,z).length=0});S.active='p1';S.phase='main1';S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};0`);
  const flush=()=>h.js(`pushPending();let g=0;while(S.stack.length&&g++<10)resolveTop();0`);
  const life=()=>h.js(`S.players.map(p=>p.life).join('/')`);
  // Sower of Discord
  reset();
  const sw=await h.add('Sower of Discord','battlefield','p1');
  h.js(`S.perms.find(p=>p.uid==='${sw}').params={chosenPlayers:[S.players[0].id,S.players[1].id]};0`);
  h.js(`dmgBatch={};const X=compute(S).X;dealDmg(srcOfObj(X.objs['${sw}']),'P:p2',3,false,X);flushBatch(compute(S).X);0`);flush();
  h.log('Sower, 3 à p2 :',life());
  h.js(`dmgBatch={};const X=compute(S).X;const s=srcOfObj(X.objs['${sw}']);dealDmg(s,'P:p1',2,false,X);dealDmg(s,'P:p2',1,false,X);flushBatch(compute(S).X);0`);flush();
  h.log('Sower, 2 à p1 et 1 à p2 ensemble :',life());
  h.js(`S.perms=[];0`);
  h.log('choix à l\'arrivée :',await h.jsa(`const c=await dbCard('Sower of Discord');return c.etbChoose`));
  // Sovereign Okinec Ahau : base 2/2 sans marqueur (rien), avec un marqueur (+1), deux marqueurs (+2)
  reset();
  const ok=await h.add('Sovereign Okinec Ahau'),b=await h.add('Grizzly Bears'),c=await h.add('Grizzly Bears'),d=await h.add('Grizzly Bears');
  h.js(`S.perms.find(p=>p.uid==='${c}').counters={'+1/+1':1};S.perms.find(p=>p.uid==='${d}').counters={'+1/+1':2};S.perms.forEach(p=>p.sick=false);S.phase='attack';atkSel={'${ok}':'p2'};declareAttackers(true);0`);flush();
  const X=u=>h.js(`(()=>{const o=compute(S).X.objs['${u}'];return o.p+'/'+o.t+' base '+o.bp+'/'+o.bt})()`);
  h.log('Ahau :',X(ok),';',X(b),';',X(c),';',X(d));
  // Soulless One
  reset();
  const so=await h.add('Soulless One');
  await h.add('Diregraf Ghoul','battlefield','p2');await h.add('Grizzly Bears','battlefield','p2');await h.add('Diregraf Ghoul','graveyard','p2');await h.add('Grizzly Bears','graveyard','p1');await h.add('Woodland Changeling','graveyard','p1');
  h.log('Soulless One (lui, 1 goule, au cimetière 1 goule et 1 changelin ; les ours ne comptent pas) :',X(so));
  // Soulfire Grand Master : activation, puis Lightning Strike lancé de la main (lien de vie, retour en main)
  reset();
  await h.add('Soulfire Grand Master');
  h.js(`const s={uid:'s1',kind:'ability',name:'Soulfire Grand Master',text:'',card:S.perms[0].card,controller:'p1',src:{controller:'p1',colors:['W'],types:['Creature'],sub:[],name:'Soulfire Grand Master',kws:[]},srcUid:S.perms[0].uid,perm:null,units:[{...unitOf(S.perms[0].card.activations[0],''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null};S.stack.push(s);resolveTop();0`);
  for(const n of [1,2]){
    const id=n===1?await h.add('Lightning Strike','hand','p1'):h.js(`Z('p1','hand')[0].id`);
    h.js(`openCheck(Z('p1','hand')[0].card,'p1','cast',null,null,'${id}');pick.sel={'0':['P:p2']};render();doStack();resolveTop();0`);flush();
    h.log('Lightning Strike '+n+' :',life(),'main',h.js(`Z('p1','hand').length`),'cimetière',h.js(`Z('p1','graveyard').length`));
  }
};
