// Voice of Many : pioche une carte par adversaire qui contrôle moins de créatures que toi
module.exports=async(W,h)=>{
  const drain=(want)=>h.js(`(()=>{let g=0;const ans=()=>{let n=0;while(pick&&n++<9){const q=pick.qs[pick.i];if(!q.opts){return;}const o=q.opts.find(o=>o[0]==='${want||''}'||o[1]==='${want||''}')||q.opts[0];answer([o[0]]);}};ans();pushPending();ans();while(S.stack.length&&g++<8){resolveTop();ans();pushPending();ans();}return 0})()`);
  const put=(n,pid,o)=>h.jsa(`const c=clone(await dbCard(${JSON.stringify(n)}));const p=addPerm(c,'${pid}',${JSON.stringify(o||{})});return p.uid`);
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];pick=null;S.active='p1';S.phase='main1';0`);
  for(let i=0;i<6;i++)await h.add('Forest','library','p1');
  for(const [me,him] of [[0,0],[0,1],[1,1],[2,1]]){
    reset();for(let i=0;i<me;i++)await put('Grizzly Bears','p1');for(let i=0;i<him;i++)await put('Grizzly Bears','p2');
    const before=await h.js(`Z('p1','hand').length`);const v=await put('Voice of Many','p1');h.js(`emit({type:'etb',uid:'${v}'},compute(S).X);0`);await drain();
    h.log('autres créatures : moi',me,'adversaire',him,'; pioche',(await h.js(`Z('p1','hand').length`))-before);
  }
};
