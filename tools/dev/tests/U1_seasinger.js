// Seasinger : cible dont le contrôleur a une île ; contrôle tant que tu la contrôles et qu'elle reste engagée (611.2b).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const t=await h.add('Hill Giant','battlefield','p2'),s=await h.add('Seasinger','battlefield','p1');
  await h.add('Island','battlefield','p1');
  const F="{types:['Creature'],ctlHas:{subtypes:['Island']}}";
  const ok=()=>h.js(`legalAny('${t}',${F},{controller:'p1'},compute(S).X).ok`);
  h.log('sans île adverse, ciblable',ok());
  const isl=await h.add('Island','battlefield','p2');
  h.log('avec île adverse, ciblable',ok());
  const ctl=()=>h.js(`compute(S);compute(S).X.objs['${t}'].controller`);
  const put=()=>h.js(`{const p=S.perms.find(p=>p.uid==='${s}');p.tapped=true;const a=p.card.activations[0];S.stack=[{uid:'s'+(S.nextId++),kind:'ability',name:'Seasinger',srcUid:p.uid,controller:'p1',units:[{targets:['${t}'],actions:a.actions,parts:[],duration:'eot',tfilter:a.target,minT:1,maxT:1}],src:{name:'Seasinger',controller:'p1',colors:['U'],types:['Creature'],sub:[],super:[],kws:[]}}];compute(S);}0`);
  const res=()=>h.js(`for(let g=0;g<4&&S.stack.length;g++)resolveTop();0`);
  put();res();h.log('résolue : contrôleur',ctl());
  h.js(`S.perms.find(p=>p.uid==='${s}').tapped=false;0`);h.log('Seasinger dégagée : contrôleur',ctl());
  put();h.js(`{const p=S.perms.find(p=>p.uid==='${s}');p.tapped=false;compute(S);p.tapped=true;}0`);res();
  h.log('dégagée puis réengagée avant résolution : contrôleur',ctl());
  put();h.js(`S.perms=S.perms.filter(p=>p.uid!=='${isl}');0`);res();h.log('île perdue avant résolution : contrôleur',ctl());
};
