// Volatile Stormdrake (échange, énergie, défense talismanique contre les capacités), Vizier of the Anointed, Vizier of Deferment
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.delayed=[];S.ts=null;pick=null;for(const p of S.players){for(const z of Object.keys(p.zones))p.zones[z]=[];p.life=40;p.energy=0;}S.active='p1';S.phase='main1';shuffleLib=function(){};render();0`);
  const drain=(pay)=>h.js(`let g=0;const ans=()=>{let n=0;while(pick&&n++<9){const q=pick.qs[pick.i];if(String(q.key).startsWith('u:'))answer(['${pay||'paid'}']);else if(q.pickN)answer(q.opts.slice(0,q.pickN).map(o=>o[0]));else answer([q.a[0][0]]);}};ans();pushPending();ans();while(S.stack.length&&g++<6){resolveTop();ans();pushPending();ans();}render();0`);
  const etb=(u)=>h.js(`emit({type:'etb',uid:'${u}'},R.X);0`);
  const who=()=>h.js(`S.perms.map(p=>p.card.name+':'+R.X.objs[p.uid].controller).sort().join(', ')+' | énergie '+(P_('p1').energy||0)`);
  for(const [tgt,pay,e0] of [['Grizzly Bears','paid',0],['Grizzly Bears','notpaid',0],['Colossal Dreadmaw','paid',0],['Colossal Dreadmaw','paid',2]]){
    reset();h.js(`P_('p1').energy=${e0};0`);await h.add(tgt,'battlefield','p2');const d=await h.add('Volatile Stormdrake','battlefield','p1');etb(d);drain(pay);
    h.log('drake',tgt,pay,e0,'->',who());}
  reset();const d=await h.add('Volatile Stormdrake','battlefield','p1');etb(d);drain();h.log('sans cible ->',who());
  const lt=(src)=>h.js(`R.X=compute(S).X;legalAny('${d}',{types:['Creature']},${src},R.X).ok`);
  h.log('ciblage adverse: capacité',lt(`{controller:'p2',colors:[],types:['Creature'],uid:'x'}`),'; sort',lt(`{controller:'p2',colors:[],types:['Instant'],uid:null,isSpell:1}`),'; ta capacité',lt(`{controller:'p1',colors:[],types:['Creature'],uid:'x'}`));
  reset();const v=await h.add('Vizier of the Anointed','battlefield','p1');await h.add('Island','library','p1');await h.add('Anointer Priest','library','p1');
  etb(v);drain();h.log('vizir cimetière',h.js(`Z('p1','graveyard').map(e=>e.card.name).join(',')`),'main',h.js(`Z('p1','hand').length`));
  for(let i=0;i<4;i++)await h.add('Plains','battlefield','p1');
  h.js(`const e=Z('p1','graveyard')[0];openCheck(e.card,'p1','zact',null,0,e.id);render();doStack();0`);drain();
  h.log('embaumement -> main',h.js(`Z('p1','hand').map(e=>e.card.name).join(',')`),'; jeton',h.js(`S.perms.filter(p=>p.card.token).map(p=>p.card.name).join(',')`));
  for(const mode of ['attaque','bloque','rien']){reset();const b=await h.add('Grizzly Bears','battlefield','p2');
    h.js(`S.ts={lifeGained:{},attackers:0,drawn:{},spells:{},attackedU:${mode==='attaque'?`['${b}']`:'[]'},blk:${mode==='bloque'?`[['${b}','zz']]`:'[]'}};0`);
    const z=await h.add('Vizier of Deferment','battlefield','p1');etb(z);
    h.js(`pushPending();0`);h.js(`let n=0;while(pick&&n++<9){const q=pick.qs[pick.i];if(q.pickN)answer(q.opts.filter(o=>o[0]==='${b}').concat(q.opts).slice(0,1).map(o=>o[0]));else answer([q.a[0][0]]);}0`);drain();
    h.log('report',mode,'-> exil',h.js(`Z('p2','exile').map(e=>e.card.name).join(',')||'-'`),'; différées',h.js(`S.delayed.length`));
    h.js(`S.phase='end';fireDelayed('end');0`);drain();h.log('  fin ->',h.js(`S.perms.filter(p=>p.card.name==='Grizzly Bears').map(p=>R.X.objs[p.uid].controller).join(',')||'-'`),'exil',h.js(`Z('p2','exile').length`));}
};
