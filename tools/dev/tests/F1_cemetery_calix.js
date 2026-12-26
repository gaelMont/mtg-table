// Cemetery Protector / Illuminator (type partagé avec la carte exilée, 607.2a ; une fois par tour), Cartel Aristocrat, Calix (exil jusqu'au départ d'un autre permanent ciblé, 610.3)
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.loop=null;pick=null;S.active='p1';S.phase='main1';S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};for(const p of S.players)for(const z in p.zones)p.zones[z]=[];0`);
  const run=()=>h.js(`let g=0;while((S.pending.length||S.stack.length||pick)&&g++<20){if(pick){const q=pick.qs[pick.i];const o=(q.opts||q.a||[]).map(x=>x[0]);answer(q.pickN?[o[0]]:o[0]);}else if(S.pending.length)pushPending();else resolveTop();}0`);
  const etb=(u)=>h.js(`emit({type:'etb',uid:'${u}',player:'p1'});0`);
  reset();
  await h.add('Grizzly Bears','graveyard','p2');
  const cp=await h.add('Cemetery Protector','battlefield','p1');etb(cp);run();
  h.log('Protector : exil',h.js(`Z('p2','exile').map(e=>e.card.name+' lié='+(e.exiledWith==='${cp}')).join()`));
  const tok=()=>h.js(`S.perms.filter(p=>p.card.token).length`);
  for(const n of ['Forest','Dryad Arbor','Shock','Elvish Mystic']){
    const land=n==='Forest'||n==='Dryad Arbor';
    await h.jsa(`const c=clone(await dbCard('${n}'));emit({type:'${land?'landPlayed':'cast'}',card:c,player:'p1',n:1});return 0`);run();h.log(n,'jetons',tok());
  }
  reset();
  await h.add('Grizzly Bears','graveyard','p2');
  const ci=await h.add('Cemetery Illuminator','battlefield','p1');etb(ci);run();
  await h.add('Elvish Mystic','library','p1');await h.add('Grizzly Bears','library','p1');await h.add('Shock','library','p1');
  const top=()=>h.js(`(()=>{const e=Z('p1','library')[0];const r=permission(e.card,e.id,'library','p1');return e.card.name+' : '+(r?'oui':'non')})()`);
  const order=(n)=>h.js(`const L=Z('p1','library');L.sort((a,b)=>(b.card.name==='${n}')-(a.card.name==='${n}'));0`);
  order('Shock');h.log(top());order('Elvish Mystic');h.log(top());
  h.js(`R.X=compute(S).X;const e=Z('p1','library')[0];openCheck(e.card,'p1','cast',null,null,e.id);render();doStack();0`);run();
  order('Grizzly Bears');h.log('après un sort lancé,',top());
  h.js(`S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};0`);h.log('tour suivant,',top());
  reset();
  const ca=await h.add('Cartel Aristocrat','battlefield','p1');
  const act=(src,i,t1,t2)=>h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${src}');const e=p.card.activations[${i}];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:p.card.name,text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf(e,''),targets:${JSON.stringify(t1)},targets2:${JSON.stringify(t2)}}],params:{},forced:false,thisAb:e});resolveTop();})();0`);
  act(ca,0,[],[]);run();
  h.log('Aristocrat',h.js(`compute(S).X.objs['${ca}'].abilities.filter(a=>/^protection/i.test(a.name||'')).map(a=>a.name).join()`));
  for(const gone of [false,true]){
    reset();
    const k=await h.add("Calix, Destiny's Hand",'battlefield','p1');
    const bear=await h.add('Grizzly Bears','battlefield','p2');const anth=await h.add('Glorious Anthem','battlefield','p1');
    h.log('cibles légales',h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${k}');const e=p.card.activations[1];R.X=compute(S).X;const ok=(u,f)=>legalAny(u,f,{controller:'p1',types:[],colors:[],uid:'${k}'},R.X,null).ok;return [ok('${bear}',e.target),ok('${anth}',e.target),ok('${anth}',e.target2),ok('${bear}',e.target2)].join()})()`));
    if(gone)h.js(`removePerm('${anth}','gy',compute(S).X);0`);
    act(k,1,[bear],[anth]);run();
    const st=()=>h.js(`'champ='+S.perms.filter(p=>p.card.name==='Grizzly Bears').length+' exil='+Z('p2','exile').length`);
    h.log(gone?'enchantement parti avant résolution':'Calix -3',st());
    if(!gone){h.js(`removePerm('${k}','gy',compute(S).X);0`);run();h.log('Calix parti',st());h.js(`removePerm('${anth}','gy',compute(S).X);0`);run();h.log('enchantement parti',st());}
  }
};
