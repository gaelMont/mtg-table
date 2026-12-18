// Sudden Spoiling : les créatures du joueur ciblé perdent leurs capacités et ont une force/endurance de base de 0/2 jusqu'à la fin du tour (613.4b, 613.1f).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';0`);
  const a=await h.add('Serra Angel','battlefield','p2');const b=await h.add('Grizzly Bears','battlefield','p2');const c=await h.add('Serra Angel','battlefield','p1');
  await h.add('Sudden Spoiling','hand','p1');
  const st=u=>h.js(`(()=>{const o=compute(S).X.objs['${u}'];return o.p+'/'+o.t+' '+((o.abilities||[]).length+' capacité(s)')})()`);
  h.log('avant : ange p2',st(a),'; ours p2',st(b),'; ange p1',st(c));
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Sudden Spoiling');const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:['P:p2'],targets2:[]}],params:{},forced:false,thisAb:null});pushPending();resolveTop();0`);
  h.log('effets',h.js(`S.effects.length`),'pile',h.js(`S.stack.length`));h.log('après : ange p2',st(a),'; ours p2',st(b),'; ange p1',st(c));
  const d=await h.add('Hill Giant','battlefield','p2');
  h.log('créature arrivée après : ',st(d));
  
};
