// Hooded Hydra : cinq marqueurs au moment d'être retournée face visible (614.1e), pas en arrivant face cachée.
module.exports=async(W,h)=>{
  const n=()=>h.js(`{const p=S.perms.find(x=>x.card.name==='Hooded Hydra');p?(p.faceDown?'cachée ':'visible ')+JSON.stringify(p.counters||{}):'absente'}`);
  const pose=async()=>{h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
    await h.jsa(`const c=clone(await dbCard('Hooded Hydra'));cardToBattlefield({id:'x'+(S.nextId++),card:c},'p1',manifestOpts(c));render();return 0`);};
  await pose();h.log('arrive :',n());
  h.js(`{const p=S.perms[0];openCheck(p.card,'p1','special',p.uid,-1,null);pick.autopay=false;render();doStack();render();}0`);
  h.log('action spéciale :',n());
  await pose();
  h.js(`runActions([{do:'turnFace',to:'self',up:true}],{srcUid:S.perms[0].uid,controller:'p1',name:'test',units:[]},compute(S).X,[],{},'k');0`);
  h.log('par un effet :',n());
};
