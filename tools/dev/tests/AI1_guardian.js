// Guardian Beast : indestructible, pas d'Aura, pas de prise de contrôle des artefacts non-créature tant qu'elle est dégagée.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p2';S.phase='main1';0`);
  const gb=await h.add('Guardian Beast','battlefield','p1');
  const ms=await h.add('Mind Stone','battlefield','p1');
  const orn=await h.add('Ornithopter','battlefield','p1');
  const steal=(u)=>h.js(`(()=>{render();const m=[];const e={uid:'e'+(S.nextId++),name:'T',ts:S.nextTs++,parts:[{layer:'2',op:'setController',who:'p2'},{layer:'6',op:'addAbility',ability:{kind:'keyword',name:'Haste'}}],locked:['${u}'],controller:'p2',params:{},duration:'perm'};S.effects.push(...gainSplit(e,R.X,m));render();const o=R.X.objs['${u}'];return o.name+' '+o.controller+' haste='+o.abilities.some(a=>a.name==='Haste')+' '+m.join(' ')})()`);
  const st=u=>h.js(`render();(()=>{const o=R.X.objs['${u}'];return 'indestr='+hasKw(o,'Indestructible')+' aura:'+(attachBlock({name:'A',controller:'p2',types:['Enchantment'],sub:['Aura']},o,R.X)?'non':'oui')+' équip:'+(attachBlock({name:'E',controller:'p1',types:['Artifact'],sub:['Equipment']},o,R.X)?'non':'oui')})()`);
  h.log('dégagée artefact',st(ms));h.log('dégagée artefact-créature',st(orn));
  h.log(steal(ms));h.log(steal(orn));
  h.js(`S.effects=[];const b=S.perms.find(p=>p.uid==='${gb}');b.tapped=true;0`);
  h.log('engagée',st(ms));h.log(steal(ms));
  h.js(`S.perms.find(p=>p.uid==='${gb}').tapped=false;0`);
  h.log('redégagée, contrôle conservé',h.js(`render();R.X.objs['${ms}'].controller`));
  // Aura déjà attachée : reste
  h.js(`S.effects=[];0`);
  h.js(`S.perms.find(p=>p.uid==='${gb}').tapped=true;0`);
  await h.jsa(`const c=await dbCard('Animate Artifact');const a=addPerm(clone(c),'p2');a.attachedTo='${ms}';return 1`);
  h.js(`S.perms.find(p=>p.uid==='${gb}').tapped=false;render();0`);
  h.log('aura déjà attachée reste',h.js(`S.perms.some(p=>p.card.name==='Animate Artifact'&&p.attachedTo==='${ms}')`));
  // capacité réelle : Dack Fayden -2 (gagner le contrôle d'un artefact)
  h.js(`S.effects=[];S.stack=[];S.pending=[];S.perms=S.perms.filter(p=>p.card.name!=='Animate Artifact');S.active='p2';0`);
  const d=await h.add('Dack Fayden','battlefield','p2');
  h.js(`S.perms.find(p=>p.uid==='${d}').counters.loyalty=5;render();openCheck(null,null,'ability','${d}',1);pick.sel={'0':['${orn}']};0`);
  h.js(`pick.sel={'0':['${ms}']};render();doStack();resolveTop();0`);
  h.log('Dack -2 : contrôleur',h.js(`render();R.X.objs['${ms}'].controller`),'loyauté',h.js(`S.perms.find(p=>p.uid==='${d}').counters.loyalty`));
};
