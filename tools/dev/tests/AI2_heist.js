// Great Train Heist, mode 3 : Trésor engagé à chaque blessure de combat d'une de tes créatures à l'adversaire choisi (603.7, 510)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.delayed=[];S.active='p1';S.phase='main1';S.turn=3;S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library','exile'])Z(p,z).length=0});0`);
  const run=()=>h.js(`let g=0;while((S.pending.length||S.stack.length||pick)&&g++<20){if(pick&&pick.mode==='choice'){const A={};for(const q of pick.qs){const o=q.opts||q.a;A[q.key]=o?[o[0][0]]:['yes'];}const d=pick.done;pick=null;if(d)d(Object.fromEntries(Object.entries(A).map(([k,v])=>[k,v[0]])));else resolveTop(A);continue;}pick=null;if(S.pending.length){pushPending();continue;}if(S.stack.length)resolveTop();}g`);
  h.js(`S.phase='bcombat';0`);
  const b=await h.add('Grizzly Bears','battlefield','p1');
  const x=await h.add('Great Train Heist','hand','p1');
  h.js(`(()=>{const c=Z('p1','hand')[0].card;const e=c.spell.modes[2];S.stack.push({uid:'so1',kind:'cast',name:c.name,card:c,controller:'p1',src:{controller:'p1',name:c.name,colors:['R'],types:['Instant'],kws:[]},units:[{...unitOf(e,''),targets:['P:p2'],targets2:[]}],params:{},forced:false});})();0`);run();
  const hit=(to,combat)=>{h.js(`emit({type:'damage',uid:'${b}',src:compute(S).X.objs['${b}'],target:'P:${to}',toPlayer:'${to}',toCreature:false,combat:${combat},n:2},compute(S).X);0`);run();return h.js(`S.perms.filter(p=>p.card.token).map(p=>p.card.name+(p.tapped?' engagé':'')).join()||'rien'`);};
  h.log('effets',h.js(`S.emblems.length`));
  h.log('hors combat p2 :',hit('p2',false));h.log('combat p1 :',hit('p1',true));h.log('combat p2 :',hit('p2',true));h.log('encore :',hit('p2',true));
};
