// Coffin Queen : la créature rappelée est exilée au dégagement, à la perte de contrôle ou au départ de la reine
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.delayed=[];for(const p of S.players){for(const z of Object.keys(p.zones))p.zones[z]=[];}S.active='p1';S.phase='main1';0`);
  const run=async()=>{reset();const q=await h.add('Coffin Queen','battlefield','p1');await h.add('Grizzly Bears','graveyard','p2');
    h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${q}');const a=p.card.activations[0];p.tapped=true;S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:p.card.name,text:a.label,card:p.card,controller:'p1',src:p.card,srcUid:p.uid,perm:null,units:[{...unitOf(a,''),targets:['Z:'+Z('p2','graveyard')[0].id],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();})();0`);return q;};
  const flush=()=>h.js(`compute(S);pushPending();let g=0;while(S.stack.length&&g++<5)resolveTop();0`);
  const st=()=>h.js(`S.perms.map(p=>p.card.name).join(',')+' | exil '+Z('p2','exile').map(e=>e.card.name).join(',')+' | diff '+S.delayed.length`);
  let q=await run();flush();h.log('rappel',st());
  h.js(`runActions([{do:'untap',to:'self'}],{controller:'p1',srcUid:'${q}',params:{},remembered:[],name:'t'},compute(S).X,['${q}'],{},'t');0`);flush();h.log('degagee',st());
  q=await run();h.js(`S.effects.push({uid:'e1',name:'vol',label:'vol',ts:S.nextTs++,parts:[{layer:'2',op:'setController',who:'p2'}],locked:['${q}'],controller:'p2',params:{},duration:'perm'});0`);flush();h.log('volee',st());
  q=await run();h.js(`S.perms=S.perms.filter(p=>p.uid!=='${q}');0`);flush();h.log('partie',st());
};
