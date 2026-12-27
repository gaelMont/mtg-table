// Blessing of Frost (répartition selon {S}), Bleed Dry (exil au lieu de mourir), Bladecoil Serpent ({U}{U}, {B}{B}, {R}{R}).
const RAZ=`S.perms=[];S.stack=[];S.pending=[];S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};S.combat=null;for(const p of S.players){for(const z of ['hand','graveyard','exile','library'])Z(p.id,z).length=0;}`;
module.exports=async(W,h)=>{
  h.log(h.js(`[spentOf(['U','U','B','B','R','R','G'],'U','UBR'),spentOf(['WUBRG','WUBRG','R','G'],'U','UBR'),spentOf(['WUBRG','WUBRG','R','G'],'R','UBR'),spentOf(['U','BR','B'],'B','UBR'),spentOf(['GW','G'],'G')].join(',')`));
  await h.jsa(`for(const n of ['Blessing of Frost','Bleed Dry','Bladecoil Serpent','Grizzly Bears','Hill Giant'])await dbCard(n);return 1;`);
  h.log(h.js(`['Blessing of Frost','Bleed Dry','Bladecoil Serpent'].map(n=>n).join()`));
  // Blessing : X = 3 {S}, 2 sur la première créature, le reste sur la seconde, puis pioche
  h.js(RAZ);const a=await h.add('Hill Giant'),b=await h.add('Grizzly Bears');
  for(let i=0;i<5;i++)await h.add('Grizzly Bears','library');
  await h.jsa(`const c=await dbCard('Blessing of Frost');S.stack.push({uid:'s1',kind:'spell',name:c.name,controller:'p1',owner:'p1',card:clone(c),src:{...cardAsObj(c,'p1'),uid:'t1'},units:[{...unitOf(c.spell,''),targets:[]}],params:{},remembered:[],perm:null,snowSpentN:3});render();resolveTop();return 1;`);
  const clic=v=>h.js(`answer('${v}');0`);
  h.log('question',h.js(`!!pick&&pick.qs[0].q`));
  clic('2');
  h.log('marqueurs',h.js(`S.perms.map(p=>p.counters['+1/+1']||0).join()`),'main',h.js(`Z('p1','hand').length`));
  // Bleed Dry : indestructible non concerné, une créature 3/3 est exilée au lieu de mourir
  h.js(RAZ);const g=await h.add('Hill Giant','battlefield','p2');
  await h.jsa(`const c=await dbCard('Bleed Dry');S.stack.push({uid:'s2',kind:'spell',name:c.name,controller:'p1',owner:'p1',card:clone(c),src:{...cardAsObj(c,'p1'),uid:'t1'},units:[{...unitOf(c.spell,''),targets:['${g}']}],params:{},remembered:[],perm:null});render();resolveTop();R=compute(S);return 1;`);
  h.log('champ',h.js(`S.perms.length`),'exil',h.js(`Z('p2','exile').map(e=>e.card.name).join()`),'cimetière',h.js(`Z('p2','graveyard').length`));
  // Serpent : 2 {U}, 2 {B}, 2 {R} dépensés ; puis sans rouge
  for(const [units,lbl] of [["['U','U','B','B','R','R','G','G']",'UBR'],["['U','U','U','G','G','G']",'UUU']]){
    h.js(RAZ);for(let i=0;i<5;i++)await h.add('Grizzly Bears','library');for(let i=0;i<3;i++)await h.add('Grizzly Bears','hand','p2');
    await h.jsa(`const c=await dbCard('Bladecoil Serpent');const p=addPerm(clone(c),'p1',{colorsAllow:${units},castBy:'p1'});render();emit({type:'etb',uid:p.uid},compute(S).X);pushPending();let n=0;while((S.stack.length||pick)&&n++<12){if(pick){const q=pick.qs[pick.i];answer(q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):q.a[0][0]);}else resolveTop();}R=compute(S);return 1;`);
    h.log(lbl,'pioche',h.js(`Z('p1','hand').length`),'main adverse',h.js(`Z('p2','hand').length`),h.js(`(()=>{const o=Object.values(compute(S).X.objs).find(o=>o.name==='Bladecoil Serpent');return o.p+'/'+o.t+' '+['Haste','Trample'].map(k=>(o.abilities||[]).some(a=>a.kind==='keyword'&&a.name===k)).join()})()`),'pile',h.js(`S.stack.length+' '+(pick?pick.qs[0].q.slice(0,80):'')`));
    h.js(`pick=null;0`);
  }
  // auto-paiement : les terrains U/B/R sont engagés avant les Forêts
  h.js(RAZ);for(const l of ['Forest','Forest','Forest','Forest','Island','Island','Swamp','Swamp','Mountain','Mountain'])await h.add(l);
  await h.jsa(`window.__c=await dbCard('Bladecoil Serpent');return 1;`);
  h.log('paiement',h.js(`(()=>{const save=PAYCTX;PAYCTX={card:window.__c};const r=payable('p1','{6}',0,compute(S).X);PAYCTX=save;return r.colorsAllow.slice().sort().join('')})()`));
};
