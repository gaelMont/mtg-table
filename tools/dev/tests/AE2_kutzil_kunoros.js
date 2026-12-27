// Kutzil (force supérieure à la base, 208.4b) et Kunoros (cimetières : ni arrivée de créature, ni lancement).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.delayed=[];S.combat=null;pick=null;atkSel={};S.active='p1';S.phase='main1';S.players.forEach(p=>{p.life=40;for(const z of ['hand','graveyard','exile','library'])Z(p.id,z).length=0});render();0`);
  for(const ctr of [0,1]){
    reset();await h.add('Kutzil, Malamet Exemplar');const b=await h.add('Grizzly Bears');for(let i=0;i<3;i++)await h.add('Island','library','p1');
    h.js(`S.perms.forEach(p=>{p.enteredTurn=-1;p.sick=false});S.perms.find(p=>p.uid==='${b}').counters['+1/+1']=${ctr};render();0`);
    h.js(`S.phase='bcombat';S.combat={attackers:{'${b}':'p2'},blockers:{},blocked:{},assign:{}};S.phase='cdamage';render();dealDamage(true);pushPending();for(let k=0;k<5&&S.stack.length;k++)resolveTop();0`);
    h.log('marqueurs',ctr,': PV p2',h.js(`S.players.find(p=>p.id==='p2').life`),'main p1',h.js(`Z('p1','hand').length`));
  }
  reset();await h.add('Kunoros, Hound of Athreos');
  await h.add('Grizzly Bears','graveyard','p2');await h.add('Sol Ring','graveyard','p2');
  for(const i of [0,1])h.log('arrivée',h.js(`const e=Z('p2','graveyard').find(x=>x.card.name===['Grizzly Bears','Sol Ring'][${i}]);const m=moveEntry(takeCard(e.id),'battlefield','p2');render();m?.uid?'oui':'non'`));
  h.log('champ p2 :',h.js(`S.perms.filter(p=>p.controller==='p2').map(p=>p.card.name).join()`),'| cimetière p2 :',h.js(`Z('p2','graveyard').map(e=>e.card.name).join()`));
  const eid=await h.add('Think Twice','graveyard','p1');
  h.log(h.js(`const e=Z('p1','graveyard').find(x=>x.id==='${eid}');R=compute(S);pick={from:e.id,fromZone:'graveyard',card:e.card,kind:'cast'};const r=timing(e.card,'p1','cast');pick=null;JSON.stringify(r.L.filter(l=>l[0]==='no').map(l=>l[1]).filter(t=>/Kunoros/.test(t)))`));
};
