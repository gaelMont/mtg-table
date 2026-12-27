// Intrude on the Mind : avec plusieurs adversaires, le lanceur dit lequel choisit la pile (608.2d) ; à deux joueurs, pas de question.
module.exports=async(W,h)=>{
  for(const n of [2,3]){
    h.js(`S.perms=[];S.stack=[];pick=null;S.active='p1';S.phase='main1';while(S.players.length<${n}){const q=clone(S.players[1]);q.id='p'+(S.players.length+1);q.name='Joueur '+(S.players.length+1);S.players.push(q);}S.players.forEach(p=>{for(const z of Object.keys(p.zones))p.zones[z]=[];});0`);
    for(const c of ['Grizzly Bears','Hill Giant','Sol Ring','Forest','Island'])await h.add(c,'library');
    await h.add('Intrude on the Mind','hand');
    h.js(`const e=takeCard(Z('p1','hand')[0].id).e;S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[]}],params:{}});resolveTop();0`);
    const got=[];
    for(let i=0;i<5&&h.js(`!!pick`);i++){const k=h.js(`pick.qs[pick.i||0].key.split(':')[0]`);got.push(k);
      if(k==='tpo')h.log(' adversaires proposés',h.js(`pick.qs[pick.i||0].a.map(x=>x[1]).join('/')`));
      h.js(`const q=pick.qs[pick.i||0];const v=q.key.startsWith('tpo')?'p3':q.key.startsWith('tp1')?q.opts.slice(0,2).map(o=>o[0]):'1';if(typeof pick.i==='number')answer(v);else{const d=pick.done,A=pick.A;pick=null;A[q.key]=v;d(A);}0`);}
    h.log(n,'joueurs :',got.join(' '),'| main',h.js(`Z('p1','hand').length`),'| cimetière',h.js(`Z('p1','graveyard').length`),'| Thopter',h.js(`const X=compute(S).X;S.perms.map(p=>X.objs[p.uid].p+'/'+X.objs[p.uid].t).join()`));
  }
};
