// Spinal Embrace : prend le contrôle, dégage, célérité ; sacrifice à la prochaine étape de fin, puis gain de PV égal à l'endurance (seulement si sacrifié).
module.exports=async(W,h)=>{
  const life=()=>h.js(`P_('p1').life`);
  const where=n=>h.js(`(()=>{const q=S.perms.find(p=>p.card.name==='${n}');return q?('champ, contrôleur '+compute(S).X.objs[q.uid].controller+(q.tapped?' engagée':' dégagée')):'cimetière '+S.players.map(p=>Z(p.id,'graveyard').filter(e=>e.card.name==='${n}').length?p.id:'').join('')})()`);
  const resolveAll=()=>{let g=0;while(h.js(`S.stack.length`)&&g++<8){h.js(`resolveTop();0`);let k=0;while(h.js(`!!pick`)&&k++<6){const q=h.js(`pick.qs[pick.i].key`);h.js(q==='may'?`answer('yes')`:`answer([pick.qs[pick.i].opts[0][0]])`);}}};
  const cast=async(tgt)=>{await h.jsa(`const c=await dbCard('Spinal Embrace');const so={uid:'sp'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',src:{controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:['${tgt}'],targets2:[]}],params:{},forced:false,thisAb:null,isSpell:true};S.stack.push(so);return 1`);resolveAll();};
  const endStep=()=>{h.js(`S.active='p1';enterStep('end');pushPending();0`);resolveAll();};
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.effects=[];S.active='p1';S.phase='bcombat';P_('p1').life=20;0`);
  reset();
  const g=await h.add('Hill Giant','battlefield','p2');h.js(`S.perms.find(p=>p.uid==='${g}').tapped=true;0`);
  h.log('A avant :',await where('Hill Giant'),'PV',life());
  await cast(g);
  h.log('A après le sort :',await where('Hill Giant'),'PV',life());
  endStep();
  h.log('A étape de fin :',await where('Hill Giant'),'PV',life());
  reset();
  const g2=await h.add('Hill Giant','battlefield','p2'),p3=await h.add('Grizzly Bears','battlefield','p3');
  await cast(g2);
  h.js(`S.effects.push({uid:'e'+(S.nextId++),name:'Vol',label:'Vol',ts:S.nextTs++,parts:[{layer:'2',op:'setController',who:'p3'}],locked:['${g2}'],controller:'p3',params:{},src:null,duration:'perm'});0`);
  h.log('B contrôle volé par p3 :',await where('Hill Giant'));
  endStep();
  h.log('B étape de fin :',await where('Hill Giant'),'PV',life());
};
