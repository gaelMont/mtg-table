// Public Execution (les autres créatures de ce joueur) et Prototype Portal (X défini, copie de la carte exilée)
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.effects=[];pick=null;for(const p of S.players){p.life=20;for(const z in p.zones)p.zones[z]=[];}0`);
  const pt=u=>h.js(`(()=>{const o=compute(S).X.objs['${u}'];return o?o.p+'/'+o.t:'parti'})()`);
  const res=()=>{h.js(`resolveTop();0`);for(let i=0;i<4&&h.js(`!!(pick&&pick.mode==='choice')`);i++){const qs=JSON.parse(h.js(`JSON.stringify(pick.qs)`));const A={};for(const q of qs)A[q.key]=[(q.opts||[])[0]?.[0]];h.js(`const A0=${JSON.stringify(A)};pick=null;resolveTop(A0);0`);}};
  for(const cible of ['Grizzly Bears','Darksteel Myr']){
    reset();const t=await h.add(cible,'battlefield','p2');const o=await h.add('Serra Angel','battlefield','p2');const mine=await h.add('Serra Angel','battlefield','p1');
    await h.jsa(`const c=await dbCard('Public Execution');S.stack.push({uid:'s1',kind:'spell',name:c.name,card:clone(c),controller:'p1',src:srcOfCard(c,'p1'),units:[{...unitOf(c.spell,''),targets:['${t}'],targets2:[]}],params:{}});resolveTop();return 0;`);
    const n=await h.add('Serra Angel','battlefield','p2');
    h.log('Execution',cible,': cible',pt(t),'; autre',pt(o),'; la mienne',pt(mine),'; arrivée ensuite',pt(n));
  }
  reset();const P=await h.add('Prototype Portal','battlefield','p1');
  const act=()=>h.js(`openCheck(null,null,'ability','${P}',0);const x=(pick.x||0)+' '+(document.querySelector('[data-act=dostack]')?.disabled?'illégal':'légal');x`);
  h.js(`for(let i=0;i<6;i++)S.players[0].pool&&0;0`);
  for(let i=0;i<4;i++)await h.add('Island','battlefield','p1');
  h.log('sans carte exilée :',act());h.js(`pick=null;0`);
  await h.add('Solemn Simulacrum','hand','p1');
  h.js(`emit({type:'etb',uid:'${P}'});pushPending();0`);res();
  h.log('exil :',h.js(`Z('p1','exile').map(e=>e.card.name+(e.exiledWith==='${P}'?' (liée)':'')).join()`));
  h.log('activation : X =',act());
  h.js(`doStack();0`);h.log('engagé',h.js(`!!S.perms.find(p=>p.uid==='${P}').tapped`),'; terrains engagés',h.js(`S.perms.filter(p=>p.card.name==='Island'&&p.tapped).length`));
  h.js(`S.perms=S.perms.filter(p=>p.uid!=='${P}');0`);res();
  h.log('jeton (Portail parti) :',h.js(`S.perms.filter(p=>p.card.token).map(p=>p.card.name).join()`),'; exil',h.js(`Z('p1','exile').length`),'; déclencheurs en attente',h.js(`S.pending.length+S.stack.length`));
};
