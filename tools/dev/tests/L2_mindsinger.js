// Vodalian Mindsinger : deux marqueurs +1/+1 par kick, contrôle d'une créature de force inférieure tant que tu le contrôles
module.exports=async(W,h)=>{
  const drain=(want)=>h.js(`(()=>{let g=0;const ans=()=>{let n=0;while(pick&&n++<9){const q=pick.qs[pick.i];if(!q.opts){return;}const o=q.opts.find(o=>o[0]==='${want||''}'||o[1]==='${want||''}')||q.opts[0];answer([o[0]]);}};ans();pushPending();ans();while(S.stack.length&&g++<8){resolveTop();ans();pushPending();ans();}return 0})()`);
  const put=(n,pid,o)=>h.jsa(`const c=clone(await dbCard(${JSON.stringify(n)}));const p=addPerm(c,'${pid}',${JSON.stringify(o||{})});return p.uid`);
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];pick=null;S.active='p1';S.phase='main1';0`);
  const ctl=u=>h.js(`compute(S).X.objs['${u}']?.controller`);
  for(const k of [0,1,2]){
    reset();const bears=await put('Grizzly Bears','p2'),angel=await put('Serra Angel','p2');
    const m=await put('Vodalian Mindsinger','p1',k?{kicked:true,kickN:k}:{});h.js(`emit({type:'etb',uid:'${m}'},compute(S).X);0`);h.js(`if(S.pending[0])S.pending[0].sel=['${k===2?angel:bears}'];0`);await drain();
    h.log('kicks',k,'force',await h.js(`compute(S).X.objs['${m}'].p`),'Bears',await ctl(bears),'Ange',await ctl(angel));
    if(k===2){h.js(`S.perms.find(p=>p.uid==='${m}').controller='p2';render();0`);h.log('Mindsinger volé : Ange',await ctl(angel));}
  }
};
