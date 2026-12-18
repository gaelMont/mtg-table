// Crippling Fear : les créatures qui ne sont pas du type choisi reçoivent -3/-3 jusqu'à la fin du tour (205.3m, 611.2c)
module.exports=async(W,h)=>{
  const u={};
  for(const [k,n,p] of [['ours','Grizzly Bears','p1'],['elfe','Llanowar Elves','p1'],['geant','Hill Giant','p2'],['elfe2','Elvish Mystic','p2'],['change','Mirror Entity','p2'],['change2','Changeling Outcast','p2']])u[k]=await h.add(n,'battlefield',p);
  const pt=()=>h.js(`const X=compute(S).X;${JSON.stringify(Object.entries(u))}.map(([k,id])=>k+' '+(X.objs[id]?X.objs[id].p+'/'+X.objs[id].t:'mort')).join(' ; ')`);
  h.log('avant',pt());
  await h.add('Crippling Fear','hand','p1');
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Crippling Fear');takeCard(e.id);S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);
  h.log('question',h.js(`JSON.stringify((pick&&pick.qs||[]).map(q=>q.q+' '+q.key))`));
  h.js(`const kq=pick.qs[0].key;pick=null;resolveTop({[kq]:'elf'});0`);
  h.log('après (type elf, casse ignorée)',pt());
  const tard=await h.add('Hill Giant','battlefield','p2');
  h.log('arrivée après résolution : non affectée (611.2c)',h.js(`const o=compute(S).X.objs['${tard}'];o.p+'/'+o.t`));
};
