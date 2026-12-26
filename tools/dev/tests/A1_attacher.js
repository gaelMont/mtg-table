// Hiveheart Shaman (recherche sans type de terrain partagé), Second Rite (10 PV exactement), Helm of Kaldra (attache), Heavenly Blademaster (attache en nombre libre)
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];for(const p of S.players){for(const z of Object.keys(p.zones))p.zones[z]=[];p.life=40;}S.active='p1';S.phase='main1';shuffleLib=function(){};0`);
  const drain=(first)=>h.js(`let g=0;const ans=()=>{let n=0;while(pick&&n++<9){const q=pick.qs[pick.i];answer(q.pickN?q.opts.slice(0,q.pickN).map(o=>o[0]):['${first||'0'}']);}};ans();pushPending();ans();while(S.stack.length&&g++<5){resolveTop();ans();pushPending();ans();}0`);
  const stack=(expr)=>h.js(`S.stack.push(${expr});resolveTop();0`);
  reset();
  const sh=await h.add('Hiveheart Shaman','battlefield','p1');await h.add('Forest','battlefield','p1');
  await h.add('Forest','library','p1');await h.add('Island','library','p1');
  h.js(`emit({type:'attacks',uid:'${sh}',player:'p2'},R.X);pushPending();0`);
  h.js(`let g=0;while(pick&&g++<5){const q=pick.qs[pick.i];answer(q.pickN?q.opts.slice(0,1).map(o=>o[0]):[q.opts[0][0]]);}0`);drain();
  h.log('shaman',h.js(`S.perms.map(p=>p.card.name).sort().join(',')`),'; biblio',h.js(`Z('p1','library').map(e=>e.card.name).join(',')`));
  for(const life of [10,11]){reset();await h.add("Hidetsugu's Second Rite",'hand','p1');h.js(`P_('p2').life=${life};0`);
    stack(`(()=>{const e=Z('p1','hand')[0];return {uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:['P:p2'],targets2:[]}],params:{},forced:false,thisAb:null}})()`);
    h.log('rite',life,'->',h.js(`P_('p2').life`));}
  const activate=(uid)=>h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${uid}');const a=p.card.activations.find(x=>x.label.startsWith('{1}'));S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:p.card.name,text:a.label,card:p.card,controller:'p1',src:p.card,srcUid:p.uid,perm:null,units:[{...unitOf(a,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();})();0`);
  const att=()=>h.js(`S.perms.filter(p=>(p.card.sub||[]).some(s=>s==='Equipment'||s==='Aura')).map(p=>p.card.name+'>'+(p.attachedTo?S.perms.find(q=>q.uid===p.attachedTo)?.card.name:'-')).join(' | ')`);
  for(const all of [false,true]){reset();const hm=await h.add('Helm of Kaldra','battlefield','p1');await h.add('Sword of Kaldra','battlefield','p1');if(all)await h.add('Shield of Kaldra','battlefield','p1');
    activate(hm);drain();h.log('kaldra',all?'complet':'incomplet',':',h.js(`S.perms.filter(p=>p.card.token).length`),'jeton ;',att());}
  reset();await h.add('Short Sword','battlefield','p1');const bear=await h.add('Grizzly Bears','battlefield','p1');const hs=await h.add('Holy Strength','battlefield','p1');h.js(`S.perms.find(p=>p.uid==='${hs}').attachedTo='${bear}';0`);await h.add('Short Sword','battlefield','p2');
  const bm=await h.add('Heavenly Blademaster','battlefield','p1');
  h.js(`emit({type:'etb',uid:'${bm}'},R.X);0`);drain();h.js(`render();0`);
  h.log('blademaster',att(),'; PT',h.js(`R.X.objs['${bm}'].p+'/'+R.X.objs['${bm}'].t`));
};
