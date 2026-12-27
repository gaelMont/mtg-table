// Hellkite Hatchling : vol et piétinement seulement si elle a dévoré (702.82b), même sans marqueurs.
module.exports=async(W,h)=>{
  for(const mange of [1,0]){
    h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';Z('p1','hand').length=0;0`);
    const g=await h.add('Grizzly Bears','battlefield','p1');
    const c=await h.add('Hellkite Hatchling','hand','p1');
    h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${c}').card,'p1','cast',null,null,'${c}');pick.autopay=false;render();doStack();resolveTop();render();0`);
    if(h.js(`!!pick?.qs`))h.js(`answer(${JSON.stringify(mange?[g]:[])})`);
    const e=()=>h.js(`render();{const p=S.perms.find(x=>x.card.name==='Hellkite Hatchling');const o=compute(S).X.objs[p.uid];const k=n=>o.abilities.some(a=>a.kind==='keyword'&&a.name===n);o.p+'/'+o.t+' vol='+k('Flying')+' piétinement='+k('Trample')}`);
    h.log('dévore',mange,':',e());
    h.js(`{const p=S.perms.find(x=>x.card.name==='Hellkite Hatchling');p.counters={};}0`);h.log('  sans marqueurs :',e());
  }
};
