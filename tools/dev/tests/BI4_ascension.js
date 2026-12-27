// Sorts à ascension : Golden Demise, Pride of Conquerors, Secrets of the Golden City, Expel from Orazca (702.131b)
module.exports=async(W,h)=>{
  for(const bless of [false,true]){
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';S.players.forEach(p=>{p.blessing=false;['hand','library','graveyard'].forEach(z=>Z(p.id,z).splice(0))});0`);
    const mine=await h.add('Hill Giant','battlefield','p1');const his=await h.add('Hill Giant','battlefield','p2');
    if(bless)for(let i=0;i<9;i++)await h.add('Forest','battlefield','p1');
    for(let i=0;i<8;i++)await h.add('Forest','library','p1');
    const cast=async(n,sel)=>{const id=await h.add(n,'hand','p1');h.js(`S.stack=[];const l=locate('${id}');openCheck(l.e.card,'p1','cast',null,null,'${id}');${sel||''}doStack();resolveTop({});let n=0;while(pick&&pick.done&&n++<5){const A=Object.assign({},pick.A);for(const q of pick.qs)A[q.key]=q.a?q.a[0][0]:(q.opts||[]).slice(0,q.pickN).map(x=>x[0]);const d=pick.done;pick=null;d(A);}render();0`);};
    const pt=()=>h.js(`(()=>{const X=compute(S).X;return ['${mine}','${his}'].map(u=>X.objs[u]?X.objs[u].p+'/'+X.objs[u].t:'parti').join(' ')})()`);
    await cast('Golden Demise');h.log('béni',bless,'Demise :',pt());
    h.js(`S.effects=[];0`);await cast('Pride of Conquerors');h.log('Pride :',pt());
    h.js(`S.effects=[];0`);await cast('Secrets of the Golden City');h.log('Secrets, cartes en main :',h.js(`Z('p1','hand').length`));
    await cast('Expel from Orazca',`pick.sel={'0':['${his}']};`);h.log('Expel : main adverse',h.js(`Z('p2','hand').length`),'dessus de bibliothèque',h.js(`Z('p2','library')[0]?.card.name||'rien'`));
  }
};
