// Estrid's Invocation : copie avec exception (exil à l'entretien puis retour), Aura copiée attachée en arrivant (303.4f)
module.exports=async(W,h)=>{
  h.js(`for(const p of ['p1','p2'])Z(p,'library').splice(0);S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const b=await h.add('Grizzly Bears','battlefield','p1');const b2=await h.add('Runeclaw Bear','battlefield','p2');
  await h.jsa(`const c=await dbCard('Pacifism');const q=addPerm(clone(c),'p1');q.attachedTo='${b}';render();return 0`);
  await h.add('Glorious Anthem','battlefield','p1');
  for(let i=0;i<3;i++)await h.add('Island','battlefield','p1');
  const id=await h.add("Estrid's Invocation",'hand','p1');
  h.js(`const l=locate('${id}');openCheck(l.e.card,'p1','cast',null,0,'${id}');render();0`);
  h.js(`doStack();resolveTop();0`);
  const inv=`S.perms.find(p=>p.card.name==="Estrid's Invocation")`;
  const show=l=>h.log(l,h.js(`(()=>{const p=${inv};if(!p)return 'absente';const o=compute(S).X.objs[p.uid];return o.name+' | '+(o.abilities||[]).filter(a=>a.on).length+' déclenchée(s) | '+(p.attachedTo?compute(S).X.objs[p.attachedTo]?.name:'-')})()`));
  const answer=v=>h.js(`(()=>{const q=pick.qs[pick.i];const o=(q.opts||q.a).find(o=>o[1].includes(${JSON.stringify(v)}));pick.A[q.key]=[o[0]];const d=pick.done,A=pick.A;pick=null;d(A);render();return 0})()`);
  h.log('options',h.js(`pick.qs[0].opts.map(o=>o[1]).join('/')`));
  answer('Pacifism');
  if(h.js(`!!pick`)){h.log('hôtes',h.js(`pick.qs[0].opts.map(o=>o[1]).join('/')`));answer('Runeclaw');}
  show('copie Aura');
  h.js(`S.phase='upkeep';emit({type:'step',step:'upkeep',player:'p1'},compute(S).X);pushPending();resolveTop();0`);
  if(h.js(`!!pick`)){h.log('retour facultatif',h.js(`pick.qs[0].a.map(o=>o[1]).join('/')`));h.js(`resolveTop({may:['yes']});0`);}
  if(h.js(`!!pick`)){h.log('options retour',h.js(`pick.qs[0].opts.map(o=>o[1]).join('/')`));answer('Anthem');}
  show('retour');h.log('doublon carte',h.js(`S.perms.filter(p=>p.card.name==="Estrid's Invocation").length+' / exil '+Z('p1','exile').length`));
};
