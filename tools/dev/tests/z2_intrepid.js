// Intrepid Adversary : payer {1}{W} N fois en arrivant ; N marqueurs valeur ; les créatures de son contrôleur gagnent +1/+1 par marqueur
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';0`);
  for(let i=0;i<3;i++){await h.add('Plains','battlefield','p1');await h.add('Plains','battlefield','p1');}
  const bear=await h.add('Grizzly Bears','battlefield','p1');const ob=await h.add('Grizzly Bears','battlefield','p2');
  const ta=await h.add('Intrepid Adversary','battlefield','p1');
  const run=(n)=>{h.js(`S.perms.forEach(x=>x.tapped=false);0`);h.js(`const p=S.perms.find(x=>x.uid==='${ta}');p.counters={};const ab=p.card.abilities.find(a=>a.kind==='triggered');S.pending.push({uid:'t'+(S.nextId++),srcUid:p.uid,srcName:p.card.name,controller:'p1',ab:clone(ab),ev:{},src:srcOfObj(compute(S).X.objs[p.uid]),sel:[],remembered:[]});pushPending();0`);
    h.js(`resolveTop();0`);let q=0;while(h.js(`!!pick`)&&q++<5)h.js(`answer("${n}")`);let g=0;while((h.js(`S.pending.length`)||h.js(`S.stack.length`))&&g++<6){if(h.js(`S.pending.length`))h.js(`pushPending();0`);else h.js(`resolveTop();0`);}
    h.js(`render();0`);};
  const pt=u=>h.js(`(()=>{const o=R.X.objs['${u}'];return o.p+'/'+o.t})()`);
  const bilan=()=>`valeur ${h.js(`S.perms.find(x=>x.uid==='${ta}').counters.valor||0`)} ; Adversary ${pt(ta)} ; Ours allié ${pt(bear)} ; Ours adverse ${pt(ob)}`;
  run(0);h.log('0 fois :',bilan());
  run(2);h.log('2 fois :',bilan());
  run(3);h.log('3 fois :',bilan());
};
