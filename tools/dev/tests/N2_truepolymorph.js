// True Polymorph : la première cible devient une copie permanente de la seconde (707.2) ; cibles différentes.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library'])Z(p,z).length=0});0`);
  const a=await h.add('Grizzly Bears','battlefield','p1'),b=await h.add('Sol Ring','battlefield','p2');
  const cast=async(t,t2)=>{await h.add('True Polymorph','hand','p1');h.js(`const e=Z('p1','hand')[0];takeCard(e.id);S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{...e,controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:['${t}'],targets2:['${t2}']}],params:{},forced:false,thisAb:null});resolveTop();0`);};
  const st=u=>h.js(`(()=>{const o=compute(S).X.objs['${u}'];return o.name+' '+o.types.join(',')})()`);
  h.log('même cible refusée :',h.js(`(()=>{const c=S.perms;return !!tcWhy({unique:1},['${a}'],['${a}'],[],compute(S).X)})()`));
  await cast(a,b);
  h.log('après résolution :',st(a),'| copiée :',st(b));
  h.js(`enterStep('cleanup');0`);
  h.log('après nettoyage :',st(a));
};
