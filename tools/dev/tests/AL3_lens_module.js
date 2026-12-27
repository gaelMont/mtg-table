// Fade from History, Fabrication Module, Extraplanar Lens
module.exports=async(W,h)=>{
  let tgt=null;
  const run=()=>{for(let i=0;i<12;i++){h.js(`if(S.pending.length&&!pick){for(const t of S.pending)if(t.ab?.target&&!(t.sel||[]).length)t.sel=['${tgt}'];pushPending();}0`);
    if(h.js(`!!pick`)){h.js(`const q=pick.qs[pick.i],L=q.a||q.opts;answer(q.a?L[0][0]:[L[0][0]])`);continue;}
    if(!h.js(`S.stack.length`))break;h.js(`resolveTop();0`);}};
  // Extraplanar Lens
  h.js(`S.perms.length=0;0`);const f1=await h.add('Forest'),f2=await h.add('Forest'),fo=await h.add('Forest','battlefield','p2'),m=await h.add('Mountain');
  const lens=await h.add('Extraplanar Lens');tgt=f1;h.js(`emit({type:'etb',uid:'${lens}'},compute(S).X);0`);run();
  const ex=h.js(`Z('p1','exile').map(e=>e.card.name+':'+(e.exiledWith==='${lens}')).join()`);h.log('exil',ex);
  const tap=(u,t,p='p1')=>h.log(t,h.js(`(()=>{for(const q of ['p1','p2'])for(const k of Object.keys(poolOf(q)))delete poolOf(q)[k];S.perms.find(x=>x.uid==='${u}').tapped=false;doManaAb('${u}',compute(S).X.objs['${u}'].abilities.findIndex(a=>a.kind==='mana'),null,{});return poolText('${p}')})()`));
  const other=h.js(`S.perms.find(p=>p.card.name==='Forest'&&p.controller==='p1').uid`);
  tap(other,'p1 forêt');tap(fo,'p2 forêt adverse','p2');tap(m,'p1 montagne');
  h.js(`removePerm('${lens}','hand',compute(S).X);render();0`);tap(other,'p1 sans Lentille');
  // Fabrication Module
  h.js(`S.perms.length=0;S.stack.length=0;S.pending.length=0;0`);const mod=await h.add('Fabrication Module');const b=await h.add('Grizzly Bears');tgt=b;
  const gain=(p,k,n)=>{h.js(`poserMarqueurs(P_('${p}'),'${k}',${n},'p1');0`);run();h.log('après',p,k,n,':',h.js(`S.perms.find(p=>p.uid==='${b}').counters['+1/+1']||0`));};
  gain('p1','energy',3);gain('p2','energy',2);gain('p1','experience',1);
  h.js(`runActions([{do:'proliferate'}],{controller:'p1',srcUid:null,name:'t',params:{}},compute(S).X,[],{},'x');0`);
  run();h.log('prolifération : énergie',h.js(`P_('p1').energy`),'marqueurs',h.js(`S.perms.find(p=>p.uid==='${b}').counters['+1/+1']||0`));
  // Fade from History : p2 contrôle un enchantement puis non
  for(const ench of [true,false]){h.js(`S.perms.length=0;S.stack.length=0;S.pending.length=0;0`);await h.add('Sol Ring');await h.add('Sol Ring');await h.add('Grizzly Bears','battlefield','p2');if(ench)await h.add('Glorious Anthem','battlefield','p2');await h.add('Forest','battlefield','p2');
  await h.jsa(`const c=clone(await dbCard('Fade from History'));S.stack.push({uid:'ff',kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',perm:null,units:[{...unitOf(c.spell,''),targets:[],targets2:[]}],params:{},forced:false});`);run();
  h.log(ench?'avec anthem':'sans anthem',h.js(`S.perms.map(p=>p.controller+' '+p.card.name).sort().join()`));}
};
